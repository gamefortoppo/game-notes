// Mục "Của mình": nhập chỉ số đang có, so với mốc đề nghị trong data.js.
// Số người xem tự nhập chỉ lưu trong trình duyệt (localStorage), không gửi đi đâu.
// mun.json là chỉ số của Mun (Dung đồng ý để công khai), chỉ nạp khi bấm nút.
(function () {
  const STORE = "memo-wuwa-my";
  const app = document.getElementById("app");
  const esc = s => String(s ?? "").replace(/[&<>"']/g, ch =>
    ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[ch]));

  const load = () => { try { return JSON.parse(localStorage.getItem(STORE)) || {}; } catch { return {}; } };
  const save = data => { try { localStorage.setItem(STORE, JSON.stringify(data)); } catch { /* chế độ ẩn danh */ } };

  const DMG = ["Tăng ST Lôi", "Tăng ST Glacio", "Tăng ST Fusion", "Tăng ST Aero", "Tăng ST Spectro", "Tăng ST Havoc"];
  const MAIN = {
    4: ["Tỷ Lệ Bạo Kích", "ST Bạo Kích", "Tăng trị liệu", "% Tấn Công", "% HP", "% Phòng Thủ"],
    3: [...DMG, "Energy Regen", "% Tấn Công", "% HP", "% Phòng Thủ"],
    1: ["% Tấn Công", "% HP", "% Phòng Thủ"],
  };
  const NONE = "Chưa lắp Echo";
  const num = s => parseFloat(String(s ?? "").replace(",", "."));
  const unit = s => String(s.target).includes("%") ? "%" : "";
  const option = (value, label, chosen) => `<option value="${esc(value)}"${value === chosen ? " selected" : ""}>${esc(label)}</option>`;

  // Giá trị đang lưu mà không nằm trong đề nghị vẫn phải hiện trong danh sách
  function options(list, value) {
    const all = value && !list.includes(value) ? [...list, value] : list;
    return option("", "—", value) + all.map(o => option(o, o, value)).join("");
  }
  const pieceOptions = value => option("", "—", value) + [4, 3, 1].map(cost =>
    `<optgroup label="Cost ${cost}">${MAIN[cost].map(m => option(`${cost}|${m}`, `${cost} · ${m}`, value)).join("")}</optgroup>`).join("");

  // 5 mảnh đề nghị: lấy sẵn từ layout, nếu không thì theo khuôn 4-3-3-1-1
  function wanted(build) {
    const list = build.layout?.length ? build.layout.map(([cost, stat]) => ({ cost, stat }))
      : [4, 3, 3, 1, 1].map(cost => ({ cost, stat: (build.mainStats || []).find(m => m.slot === `Cost ${cost}`)?.stat }));
    return list.filter(w => w.stat).map(w => ({ ...w, also: (build.mainStats || []).find(m => m.slot === `Cost ${w.cost}`)?.also || [] }));
  }

  function form(c, mine) {
    const b = c.build;
    const sets = [...(b.artifacts || []).map(a => a.set), NONE, "Bộ khác"];
    const weapons = [...(b.weapons || []).map(w => w.name), "Cây khác"];
    return `
      <div class="my-grid">
        ${(b.stats || []).map(s => `<label>${esc(s.label)}${unit(s) ? " (%)" : ""}
          <input inputmode="decimal" data-k="s:${esc(s.label)}" value="${esc(mine["s:" + s.label])}" placeholder="${esc(s.target)}"></label>`).join("")}
        <label class="wide">Vũ khí<select data-k="weapon">${options(weapons, mine.weapon)}</select></label>
        <label>Bộ Echo<select data-k="set">${options(sets, mine.set)}</select></label>
        <label>Số món đúng bộ<select data-k="pieces">${options(["0", "1", "2", "3", "4", "5"], mine.pieces)}</select></label>
        ${[0, 1, 2, 3, 4].map(i => `<label${i ? "" : ' class="wide"'}>Mảnh ${i + 1} – Cost và dòng chính
          <select data-k="echo${i}">${pieceOptions(mine["echo" + i])}</select></label>`).join("")}
      </div>`;
  }

  // Trả về danh sách [mức, lời nhắn] với mức: ok / soso / todo
  function compare(c, mine) {
    const b = c.build, out = [], short = new Set();
    (b.stats || []).forEach(s => {
      const have = num(mine["s:" + s.label]), want = num(s.target), u = unit(s);
      if (isNaN(have) || isNaN(want)) return;
      const diff = Math.round((want - have) * 10) / 10;
      if (diff > 0) short.add(s.label);
      out.push(diff > 0 ? ["todo", `${s.label}: đang ${have}${u}, cần thêm ${diff}${u} (mốc ${want}${u}).`]
        : ["ok", `${s.label}: ${have}${u}, đã đạt mốc ${want}${u}.`]);
    });

    const [best, ...others] = b.weapons || [];
    if (mine.weapon && best) {
      if (mine.weapon === best.name) out.push(["ok", `Vũ khí: đang dùng ${best.name}.`]);
      else if (others.some(w => w.name === mine.weapon)) out.push(["soso", `Vũ khí: ${mine.weapon} dùng được, tốt nhất là ${best.name}.`]);
      else out.push(["todo", `Vũ khí: ${mine.weapon} không nằm trong đề nghị, nên dùng ${[best, ...others].map(w => w.name).join(" hoặc ")}.`]);
    }

    const sets = b.artifacts || [];
    if (mine.set && sets.length) {
      const chosen = sets.find(a => a.set === mine.set);
      const have = Number(mine.pieces || 0);
      if (!chosen) out.push(["todo", `Echo: ${mine.set === NONE ? "chưa lắp" : "chưa đúng bộ"}, nên gom ${sets[0].set}.`]);
      else if (have < chosen.pieces) out.push(["todo", `Echo: ${chosen.set} mới ${have}/${chosen.pieces} món, thiếu ${chosen.pieces - have}.`]);
      else if (chosen !== sets[0]) out.push(["soso", `Echo: đủ bộ ${chosen.set}, bộ tốt nhất là ${sets[0].set}.`]);
      else out.push(["ok", `Echo: đủ ${chosen.pieces} món ${chosen.set}.`]);
    }

    // So 5 mảnh không phụ thuộc thứ tự: bỏ các cặp khớp trước, còn lại mới gợi ý đổi
    const want = wanted(b);
    const have = [0, 1, 2, 3, 4].map(i => mine["echo" + i]).filter(Boolean).map(v => {
      const [cost, stat] = v.split("|");
      return { cost: Number(cost), stat };
    });
    const take = test => { const i = want.findIndex(test); return i < 0 ? null : want.splice(i, 1)[0]; };
    const rest = have.filter(h => !take(w => w.cost === h.cost && w.stat === h.stat));
    const matched = have.length - rest.length;
    const other = rest.filter(h => {
      const w = take(x => x.cost === h.cost);
      if (!w) return true;
      // Đã đủ tỷ lệ bạo kích thì không cần bỏ mảnh ST bạo kích
      const critDone = w.stat === "Tỷ Lệ Bạo Kích" && h.stat === "ST Bạo Kích"
        && mine["s:Tỷ lệ bạo kích"] && !short.has("Tỷ lệ bạo kích");
      if (critDone) out.push(["ok", `Cost ${h.cost}: ST Bạo Kích ổn, vì tỷ lệ bạo kích đã đủ.`]);
      else out.push(w.also.includes(h.stat)
        ? ["soso", `Cost ${h.cost}: ${h.stat} tạm được, tốt hơn là ${w.stat}.`]
        : ["todo", `Cost ${h.cost}: đang ${h.stat}, nên đổi sang ${w.stat}.`]);
      return false;
    });
    other.forEach(h => {
      const w = take(() => true);
      if (w) out.push(["todo", `Mảnh Cost ${h.cost} (${h.stat}): nên thay bằng mảnh Cost ${w.cost} ${w.stat}.`]);
    });
    if (matched) out.push(["ok", `Dòng chính: ${matched}/5 mảnh đúng đề nghị.`]);

    if (short.has("Tỷ lệ bạo kích") && have.some(h => h.cost === 4 && h.stat === "ST Bạo Kích")
        && wanted(b).some(w => w.cost === 4 && w.stat === "ST Bạo Kích"))
      out.push(["soso", "Đang thiếu tỷ lệ bạo kích: có thể đổi mảnh Cost 4 sang Tỷ Lệ Bạo Kích."]);

    const order = { todo: 0, soso: 1, ok: 2 };
    return out.sort((a, b2) => order[a[0]] - order[b2[0]]);
  }

  function result(c, mine) {
    const list = compare(c, mine);
    if (!list.length) return { badge: "chưa nhập", html: '<p class="my-hint">Nhập số đang có để xem còn thiếu gì.</p>' };
    const todo = list.filter(x => x[0] === "todo").length;
    return {
      badge: todo ? `${todo} mục cần chỉnh` : "ổn rồi",
      html: `<ul class="my-result">${list.map(([lv, msg]) => `<li class="${lv}">${esc(msg)}</li>`).join("")}</ul>`,
    };
  }

  function mount() {
    const id = location.hash.split("/")[1];
    const c = CHARACTERS.find(x => x.id === id);
    if (!c?.build || app.querySelector("#mine")) return;
    const data = load(), mine = data[c.id] || {};
    const first = app.querySelector("section");
    if (!first) return;

    const box = document.createElement("section");
    box.id = "mine";
    box.innerHTML = `
      <details class="my">
        <summary><span>Của mình</span><span class="my-badge"></span></summary>
        <div class="my-out"></div>
        ${form(c, mine)}
        <p class="my-hint">Số bạn nhập chỉ lưu trên máy này, người khác vào trang không thấy.</p>
        <p class="my-mun"><button type="button" data-do="mun">Nạp chỉ số của Mun</button>
          <span class="my-msg" role="status"></span></p>
        <details class="my-move"><summary>Chuyển sang máy khác</summary>
          <textarea rows="4" placeholder="Dán mã vào đây"></textarea>
          <button type="button" data-do="copy">Lấy mã của máy này</button>
          <button type="button" data-do="paste">Nạp mã đã dán</button>
          <span class="my-msg" role="status"></span>
        </details>
      </details>`;
    first.before(box);

    const paint = m => {
      const r = result(c, m);
      box.querySelector(".my-out").innerHTML = r.html;
      box.querySelector(".my-badge").textContent = r.badge;
    };
    paint(mine);

    const update = e => {
      const k = e.target.dataset.k;
      if (!k) return;
      const all = load(), m = all[c.id] || (all[c.id] = {});
      m[k] = e.target.value.trim();
      save(all);
      paint(m);
    };
    box.addEventListener("input", update);
    box.addEventListener("change", update);

    const apply = incoming => {
      save({ ...load(), ...incoming });
      box.remove();
      mount();
      app.querySelector("#mine .my").open = true;
    };

    // Hỏi lại trước khi đè lên số người xem đã tự nhập
    async function loadMun(msg) {
      try {
        const res = await fetch("mun.json", { cache: "no-cache" });
        if (!res.ok) throw new Error();
        const incoming = await res.json(), now = load();
        const clash = Object.keys(incoming).some(k => now[k] && JSON.stringify(now[k]) !== JSON.stringify(incoming[k]));
        if (clash && !confirm("Số đang lưu trên máy này sẽ bị thay bằng chỉ số của Mun. Nạp chứ?")) return;
        apply(incoming);
      } catch {
        msg.textContent = "Chưa tải được, thử lại sau.";
      }
    }

    box.addEventListener("click", e => {
      const action = e.target.dataset.do;
      if (!action) return;
      if (action === "mun") return loadMun(box.querySelector(".my-mun .my-msg"));
      const area = box.querySelector("textarea"), msg = box.querySelector(".my-move .my-msg");
      if (action === "copy") {
        area.value = JSON.stringify(load());
        area.select();
        msg.textContent = "Chép đoạn trên rồi dán vào máy kia.";
        return;
      }
      try {
        const incoming = JSON.parse(area.value);
        if (!incoming || typeof incoming !== "object" || Array.isArray(incoming)) throw new Error();
        apply(incoming);
      } catch {
        msg.textContent = "Mã không đúng, thử chép lại cho đủ.";
      }
    });
  }

  // app.js vẽ lại trang trước (đăng ký hashchange sớm hơn), rồi mình chèn thêm
  addEventListener("hashchange", mount);
  mount();
})();
