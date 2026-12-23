#!/usr/bin/env python3
"""Lấy dữ liệu từ trang hướng dẫn chính thức của Kuro (công khai, không cần đăng nhập).

Ghi ra:
  site/wuwa/assets.js  tên + link ảnh
  site/wuwa/guides.js  trang hướng dẫn tự tạo cho các nhân vật trong NAMES

Chạy:  python tools/wuwa-assets.py            ghi lại 2 file
       python tools/wuwa-assets.py --dump     in thêm phần giới thiệu, bộ Echo để viết tiếng Việt

Thêm nhân vật: bổ sung tên vào NAMES, chạy lại, rồi viết SUMMARY trong site/wuwa/data.js.
Nhân vật đã viết tay trong data.js (có kỹ năng) được giữ nguyên.
Rotation KHÔNG lấy từ Kuro: viết tay trong TEAMS (data.js) theo hướng dẫn người chơi.
"""
import html
import json
import pathlib
import re
import sys
import time
import urllib.request

API = "https://guide-server.aki-game.net"
NAMES = [
    "Hsin", "Suoming", "Lily", "Mornye", "Aemeath", "Lucy", "Rebecca", "Cantarella", "Carlotta", "Verina",
    "Calcharo", "Lingyang", "Jianxin", "Cartethyia", "Phrolova", "Augusta", "Iuno", "Qiuyuan", "Lynae",
    "Luuk Herssen", "Hiyuki", "Rover: Electro", "Suisui",
]
OUT = pathlib.Path(__file__).resolve().parent.parent / "site" / "wuwa"
ELEMENT = {"1": "glacio", "2": "fusion", "3": "electro", "4": "aero", "5": "spectro", "6": "havoc"}
STAT_VI = {"Crit. Rate": "Tỷ lệ bạo kích", "Crit. DMG": "ST bạo kích", "ATK": "Tấn Công", "DEF": "Phòng Thủ"}
MAIN_VI = {
    "Crit. Rate": "Tỷ Lệ Bạo Kích", "Crit. DMG": "ST Bạo Kích", "Healing Bonus": "Tăng trị liệu",
    "ATK%": "% Tấn Công", "HP%": "% HP", "DEF%": "% Phòng Thủ", "Electro DMG Bonus": "Tăng ST Lôi",
}


def get(path):
    req = urllib.request.Request(API + path, headers={"x-language": "en", "User-Agent": "game-notes"})
    for attempt in range(3):
        with urllib.request.urlopen(req, timeout=30) as res:
            body = json.load(res)
        time.sleep(0.3)
        if body.get("data"):
            return body["data"]
        time.sleep(2)
    return None


def text(node):
    texts = (node or {}).get("texts") or []
    return next((t for t in texts if t.get("language") == "en"), texts[0] if texts else {})


def name_of(node):
    return text(node).get("name", "")


def plain(s):
    s = re.sub(r"</(p|div|li)>|<br\s*/?>", "\n", s or "")
    s = html.unescape(re.sub(r"<[^>]+>", "", s))
    return re.sub(r"\n\s*\n+", "\n", s).strip()


def slug(name):
    return re.sub(r"[^a-z0-9]+", "-", name.lower()).strip("-")


def walk(node):
    """Đi khắp cây JSON, trả về mọi object."""
    if isinstance(node, dict):
        yield node
        for v in node.values():
            yield from walk(v)
    elif isinstance(node, list):
        for v in node:
            yield from walk(v)


def echo_build(info):
    """Các bộ Echo đề nghị: [(bộ chính, số món, bộ phụ, echo ô chính, layout)]."""
    e = info.get("echo") or {}
    modes = e.get("modeEchoRecommends") or []
    cands = [e.get("main"), e.get("spare")] + [m.get(k) for m in modes for k in ("main", "spare")]
    out = []
    for c in cands:
        effects = sorted((c or {}).get("echoSetEffects") or [], key=lambda s: -s["echoSet"])
        if not effects:
            continue
        first = effects[0]
        second = next((s for s in effects[1:] if name_of(s) != name_of(first)), None)
        if any(name_of(first) == o["set"] for o in out):
            continue
        layout = [(a["cost"], name_of(a["attribute"])) for a in c.get("echoAttributes") or []]
        out.append({"set": name_of(first), "pieces": first["echoSet"],
                    "with": name_of(second) if second else "", "echo": name_of(c.get("echoProps")),
                    "layout": sorted(layout, key=lambda x: -x[0])})
    return out[:2]


def guide_for(role, names, dump):
    name, role_id = name_of(role), role["roleGbId"]
    listing = get(f"/introduction/list?roleGbId={role_id}") or []
    english = [g for g in listing if any(t.get("language") == "en" and (t.get("introductionName") or t.get("introductionSource"))
                                         for t in g.get("texts") or [])]
    info = None
    for g in sorted(english or listing, key=lambda g: -(g.get("likeCount") or 0)):
        info = get(f"/introduction/info?roleGbId={role_id}&id={g['id']}")
        if info:
            break
    if not info:
        sys.exit(f"Không lấy được hướng dẫn của {name}")

    stats = []
    for a in (info.get("roleAttribute") or {}).get("items") or []:
        amount = str(a.get("recommendAmount") or "").replace(".0%", "%")
        if amount:
            stats.append({"label": STAT_VI.get(name_of(a), name_of(a)), "target": amount + "+"})

    builds = echo_build(info)
    weapons, wtype = [], ""
    for i, w in enumerate((info.get("weapon") or {}).get("items") or []):
        wtype = wtype or name_of(w.get("weaponType")).lower()
        tier = "Tốt nhất" if i == 0 else f"{w.get('star')}★ thay thế"
        weapons.append({"tier": tier, "name": name_of(w)})

    mates = []
    for m in (info.get("teammate") or {}).get("items") or []:
        ids = [x["roleGbId"] for x in [m.get("main"), *(m.get("spares") or [])] if x]
        if ids:
            mates.append([names[i] for i in ids if i in names])

    res = sorted((info.get("roleResonance") or {}).get("items") or [], key=lambda r: r["resonanceSequence"])
    stop = [f"S{r['resonanceSequence']}" for r in res if r.get("status") == 1]

    guide = {
        "id": slug(name), "name": name, "rarity": role["star"], "element": ELEMENT[role["element"]["gbId"]],
        "weapon": {"broadblade": "broadblade", "sword": "sword", "pistols": "pistols", "pistol": "pistols",
                   "gauntlets": "gauntlets", "gauntlet": "gauntlets", "rectifier": "rectifier"}.get(wtype, ""),
        "stats": stats, "echo": builds, "weapons": weapons, "mates": mates[:2], "stop": stop,
    }
    if dump:
        base = text({"texts": info.get("baseTexts")})
        print(f"\n===== {name} ({guide['element']}, {guide['weapon']}) =====")
        print(plain(base.get("roleDescription"))[:200])
        print(plain(base.get("introductionDescription") or base.get("introductionSynopsis") or base.get("introductionDetail"))[:500])
        print("ECHO", [(b["set"], b["pieces"], b["with"]) for b in builds])
    return guide, info


def collect(assets, info, name):
    skills = assets["skill"].setdefault(name, {})
    for o in walk(info):
        gb, pic, label = o.get("gbId"), o.get("pictureUrl"), name_of(o)
        if not (gb and pic and label):
            continue
        if "weaponType" in o:
            assets["weapon"][label] = pic
        elif "monsterTypeGameBusinessId" in o:
            assets["echo"][label] = pic
        elif "echoSet" in o:
            assets["set"][label] = pic
            text_ = text(o).get("description")
            if text_:
                SETS.setdefault(label, {})[o["echoSet"]] = plain(text_).replace("\n", " ")
        elif "skillType" in o:
            skills[label] = pic


SETS = {}


def write(path, var_line):
    path.write_text("// Tự tạo bằng tools/wuwa-assets.py – đừng sửa tay.\n" + var_line, encoding="utf-8")


def main():
    dump = "--dump" in sys.argv
    assets = {"char": {}, "element": {}, "weapon": {}, "echo": {}, "set": {}, "skill": {}}
    roles = get("/role/avatar/list")
    names = {r["roleGbId"]: name_of(r) for r in roles}
    by_name = {name_of(r): r for r in roles}
    for r in roles:
        assets["char"][name_of(r)] = r["cardPictureUrl"]
        assets["element"][r["element"]["gbId"]] = r["element"]["pictureUrl"]

    guides, mates = [], {}
    for name in NAMES:
        guide, info = guide_for(by_name[name], names, dump)
        guides.append(guide)
        collect(assets, info, name)
    for g in guides:
        for group in g["mates"]:
            for n in group:
                r = by_name[n]
                mates[n] = {"id": slug(n), "name": n, "rarity": r["star"], "element": ELEMENT[r["element"]["gbId"]]}

    if dump:
        print("\n===== BỘ ECHO =====")
        for k, v in SETS.items():
            print(k, v)

    OUT.mkdir(parents=True, exist_ok=True)
    write(OUT / "assets.js", "const ASSETS = " + json.dumps(assets, ensure_ascii=False, indent=1) + ";\n")
    body = json.dumps({"guides": guides, "mates": list(mates.values()), "mainVi": MAIN_VI}, ensure_ascii=False, indent=1)
    write(OUT / "guides.js", "const GUIDES = " + body + ";\nmergeGuides(GUIDES);\n")
    print("\nĐã ghi assets.js và guides.js:", len(guides), "hướng dẫn")


if __name__ == "__main__":
    sys.stdout.reconfigure(encoding="utf-8")
    main()
