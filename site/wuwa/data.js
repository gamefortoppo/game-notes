// =============================================================
//  WUTHERING WAVES – chỉ cần sửa file này
// =============================================================
//  Thao tác gọi bằng chữ để chơi máy nào cũng hiểu:
//  "Đánh" "Giữ đánh" "Kỹ năng" "Nộ" "Echo" "Vào sân" "Rời sân" "Nhảy" "Né" (thêm " x2" để ghi số lần)
//  element: glacio / fusion / electro / aero / spectro / havoc
//  weapon:  broadblade / sword / pistols / gauntlets / rectifier
//  Ảnh: ASSETS (assets.js) tra theo tên tiếng Anh trong game.
//  Game không có tiếng Việt nên tên kỹ năng, vũ khí, Echo giữ nguyên tiếng Anh.
// =============================================================

const UI = { artifacts: "Echo", teamSize: 3 };

const ACTIONS = {
  "Đánh":     { label: "Đánh thường",                    type: "basic" },
  "Giữ đánh": { label: "Giữ nút đánh (trọng kích)",      type: "charged" },
  "Kỹ năng":  { label: "Resonance Skill",                type: "skill" },
  "Đánh trên không": { label: "Nhảy lên rồi đánh",   type: "basic" },
  "Giữ kỹ năng":     { label: "Giữ nút Resonance Skill", type: "skill" },
  "Giữ nộ":          { label: "Giữ nút Resonance Liberation", type: "burst" },
  "Forte":    { label: "Forte Circuit (thanh riêng)",    type: "charged" },
  "Nộ":       { label: "Resonance Liberation",           type: "burst" },
  "Echo":     { label: "Kỹ năng Echo",                   type: "skill" },
  "Vào sân":  { label: "Intro Skill, tự ra khi đổi vào", type: "move" },
  "Rời sân":  { label: "Outro Skill, đổi sang người sau", type: "move" },
  "Nhảy":     { label: "Nhảy",                           type: "move" },
  "Né":       { label: "Né / lướt",                      type: "move" },
};

const ELEMENTS = {
  glacio:  { name: "Glacio",  icon: ASSETS.element["1"] },
  fusion:  { name: "Fusion",  icon: ASSETS.element["2"] },
  electro: { name: "Electro", icon: ASSETS.element["3"] },
  aero:    { name: "Aero",    icon: ASSETS.element["4"] },
  spectro: { name: "Spectro", icon: ASSETS.element["5"] },
  havoc:   { name: "Havoc",   icon: ASSETS.element["6"] },
};

const WEAPONS = {
  broadblade: { name: "Broadblade" },
  sword:      { name: "Sword" },
  pistols:    { name: "Pistols" },
  gauntlets:  { name: "Gauntlets" },
  rectifier:  { name: "Rectifier" },
};

const GLOSSARY = {
  "Concerto Energy": "Thanh năng lượng tích khi đánh. Đầy thanh rồi đổi người thì người rời sân dùng Outro (để lại buff), người vào sân dùng Intro.",
  "Unison Response": "Vào sân bằng cách nhận Unison của người trước. Nhiều đòn Intro đặc biệt và buff của đội Unison bám vào lúc này.",
  "Unison Boon": "Tầng buff chung của đội Unison. Càng nhiều tầng thì các buff ăn theo nó càng mạnh.",
  "Unison": "Trạng thái cho phép đổi người có Outro mà không cần đầy Concerto Energy, vì Unison được tiêu thay.",
  "Electro Flare": "Trạng thái xấu hệ Lôi: quái bị sát thương theo nhịp, mỗi nhịp mất một nửa số tầng. Phải liên tục gắn thêm để giữ.",
  "Aero Erosion": "Trạng thái xấu hệ Aero: quái mất máu dần, càng nhiều tầng càng đau.",
  "Glacio Chafe": "Trạng thái xấu hệ Glacio: gây sát thương, làm quái chậm dần, đủ tầng thì đóng băng.",
  "Fusion Burst": "Trạng thái xấu hệ Fusion: cộng đủ 10 tầng thì nổ một đòn lớn.",
  "Havoc Bane": "Trạng thái xấu hệ Havoc: giảm phòng thủ của quái, nên cả đội đánh đau hơn.",
  "Off-Tune": "Thanh ẩn thứ hai của quái, đầy dần khi đội đánh trúng. Đầy thì quái vào Mistune.",
  "Mistune": "Lúc thanh Off-Tune của quái đã đầy, bấm được Tune Break.",
  "Tune Break": "Đòn đặc biệt bấm khi quái đang Mistune (PlayStation là nút O): thêm sát thương, với quái mạnh còn ngắt đòn của nó, dùng xong thanh Off-Tune về lại từ đầu. Đổi người thì nút vẫn còn, nên để dành tới lượt chủ lực. Quái thường thì không cần bấm.",
  "Tune Rupture": "Một loại Shifting. Quái mang nó mà ăn Tune Break sẽ thành Interfered, và nhân vật đáp lại được đánh thêm một đòn đặc biệt.",
  "Tune Strain": "Một loại Shifting. Quái mang nó mà ăn Tune Break sẽ thành Interfered, và nhân vật đáp lại gây thêm sát thương lên quái, càng đông càng mạnh.",
  "Shifting": "Dấu mà một số nhân vật gắn lên quái trong lúc tích Off-Tune, để chuẩn bị cho Tune Break. Mỗi quái chỉ mang một loại.",
  "Interfered": "Trạng thái của quái mang Shifting sau khi ăn Tune Break, lúc này đội gây thêm được sát thương.",
  "Hack - Shifting": "Loại Shifting riêng của Lucy và Rebecca, nhiều buff của hai người chỉ bật khi quái đang mang nó.",
  "Mechanism Dominion": "Trạng thái bùng nổ của Hsin ở dạng Illumining: dùng đòn đánh để xả thanh Forte rồi kết bằng trọng kích và nộ.",
  "Heart of Thunder": "Tầng cộng dồn riêng của Hsin ở chế độ Electro Flare, dùng kỹ năng sẽ đổi tầng này thành sát thương.",
  "Deep Mind": "Dạng mạnh của Suoming, vào dạng này mới dùng được nộ.",
  "Slumberland": "Trạng thái sau nộ của Lily: vẫn ở lại sân để hồi máu và gom quái kể cả khi đã đổi người.",
};

const CHARACTERS = [
  {
    id: "hsin",
    name: "Hsin",
    title: "Moon Fox · Sentinel của Mengzhou",
    rarity: 5,
    element: "electro",
    weapon: "rectifier",
    role: "Main DPS",
    region: "Mengzhou",
    icon: ASSETS.char["Hsin"],

    summary:
      "Main DPS Electro, sát thương chính tính là Resonance Skill. Có hai chế độ chọn trước khi vào trận: Unison (đổi người qua lại, buff nhiều) và Electro Flare (đứng sân đánh một mạch như DPS thường).",

    skills: [
      { key: "Đánh", name: "Manifold Bloom", icon: ASSETS.skill.Hsin["Manifold Bloom"],
        desc: "Dạng đầu (Answering) đánh tối đa 4 nhát Lôi. Sang dạng Illumining thì đổi sang bộ đòn khác." },
      { key: "Kỹ năng", name: "Heartward by Moon", icon: ASSETS.skill.Hsin["Heartward by Moon"],
        desc: "Gây ST Lôi. Ở chế độ Electro Flare, kỹ năng còn đổi các tầng Heart of Thunder thành sát thương thêm." },
      { key: "Forte", name: "Forms Turn, Heart Abides", icon: ASSETS.skill.Hsin["Forms Turn, Heart Abides"],
        desc: "Đầy thanh thì mở trọng kích cường hóa. Dùng trọng kích này xong mới được bấm nộ để đổi dạng." },
      { key: "Nộ", name: "Nexus Alight", icon: ASSETS.skill.Hsin["Nexus Alight"],
        desc: "Lần đầu là đổi dạng sang Illumining (hồi 25s). Sau Mechanism Dominion là nộ kết Pillars Across Heaven, đánh vùng rất rộng." },
      { key: "Vào sân", name: "Glance on a Whim", icon: ASSETS.skill.Hsin["Glance on a Whim"],
        desc: "Vào sân, nạp nhiều Forte. Có bản riêng khi vào bằng Unison Response." },
      { key: "Rời sân", name: "Herself a Thousand Lanterns", icon: ASSETS.skill.Hsin["Herself a Thousand Lanterns"],
        desc: "Unison: đồng đội nhận được Unison sẽ tăng 20% sát thương trong 30s.\nElectro Flare: đồng đội tăng 20% ST Lôi trong 20s." },
    ],

    build: {
      stats: [
        { label: "Tỷ lệ bạo kích", target: "75%+", note: "Số của hướng dẫn Kuro. Prydwen ghi 65% khi chưa tính bộ Echo." },
        { label: "ST bạo kích", target: "265%+" },
        { label: "Energy Regen", target: "118%+", note: "Đủ mức này rồi mới dồn sang bạo kích." },
      ],
      artifacts: [
        { set: "Heart of Sworn Vigil", pieces: 5, icon: ASSETS.set["Heart of Sworn Vigil"],
          note: "2 món: +10% ST Lôi.\n5 món: gắn Electro Flare, nhận Unison hoặc Unison Response → +15% tỷ lệ bạo kích và +22.5% ST Lôi trong 30s.\nEcho ô chính: Reminiscence: Suhsin the Inevitable." },
        { set: "Void Thunder", pieces: 5, icon: ASSETS.set["Void Thunder"],
          note: "Bộ thay thế.\n5 món: dùng trọng kích hoặc kỹ năng → +15% ST Lôi, cộng 2 tầng, mỗi tầng 15s.\nEcho ô chính: Nightmare: Tempest Mephis." },
      ],
      mainStats: [
        { slot: "Cost 4", stat: "ST Bạo Kích", also: ["Tỷ Lệ Bạo Kích"] },
        { slot: "Cost 3", stat: "Tăng ST Lôi", also: ["% Tấn Công"], note: "Cả hai ô Cost 3." },
        { slot: "Cost 1", stat: "% Tấn Công", note: "Cả hai ô Cost 1." },
      ],
      weapons: [
        { tier: "Trấn", name: "Blooming Jadehaven", icon: ASSETS.weapon["Blooming Jadehaven"],
          note: "Tốt nhất, hơn hẳn các cây còn lại nhất là ở đội Unison." },
        { tier: "5★ thay thế", name: "Lethean Elegy", icon: ASSETS.weapon["Lethean Elegy"],
          note: "Nhớ dùng Echo để bật hiệu ứng, hợp đội Electro Flare hơn." },
        { tier: "5★ thay thế", name: "Stringmaster", icon: ASSETS.weapon["Stringmaster"],
          note: "Dễ dùng, nhiều Tấn Công và tỷ lệ bạo kích." },
      ],
    },

    notes: [
      "Chỉ số phụ: Energy Regen đủ 118% → bạo kích / ST bạo kích → Tấn Công → ST Resonance Skill.",
      "Nâng kỹ năng: nộ → Forte → đánh thường → kỹ năng → vào sân. Hai Inherent Skill nên mở trước.",
      "Chuỗi đáng dừng: S2 (vào trận là có ngay trọng kích cường hóa), S3 (nộ kết mạnh hơn nhiều), S6.",
    ],
  },

  {
    id: "suoming",
    name: "Suoming",
    title: "Người sáng lập Ten Seals Covenant",
    rarity: 5,
    element: "electro",
    weapon: "sword",
    role: "Sub DPS",
    region: "Mengzhou",
    icon: ASSETS.char["Suoming"],

    summary:
      "Sub DPS Electro cho đội Unison: đổi người nhanh, để lại buff ST Lôi rất lớn cho người sau và vẫn có đòn phối hợp khi đã ra ngoài. Sát thương chính tính là Basic Attack.",

    skills: [
      { key: "Đánh", name: "Furled Canopy", icon: ASSETS.skill.Suoming["Furled Canopy"],
        desc: "Dạng thường đánh tối đa 3 nhát. Ở Deep Mind thành 4 nhát và có đòn kết khi đầy Concerto Energy." },
      { key: "Kỹ năng", name: "Furled Canopy: Rift Cleaver", icon: ASSETS.skill.Suoming["Furled Canopy: Rift Cleaver"],
        desc: "Mở ô lướt tới, bị đánh đúng lúc thì đỡ được đòn và phản lại." },
      { key: "Forte", name: "Bound Obsession, Forged Mind", icon: ASSETS.skill.Suoming["Bound Obsession, Forged Mind"],
        desc: "Tích đủ 800 Delusion thì kỹ năng được cường hóa, bấm vào sẽ sang Deep Mind. Vào sân bằng Intro cũng sang Deep Mind luôn, nhanh hơn." },
      { key: "Nộ", name: "Umbral Canopy: Miasma Lock", icon: ASSETS.skill.Suoming["Umbral Canopy: Miasma Lock"],
        desc: "Chỉ dùng được ở Deep Mind. Bấm xong nhận Unison trong 5s." },
      { key: "Vào sân", name: "Furled Canopy: Flash Rift", icon: ASSETS.skill.Suoming["Furled Canopy: Flash Rift"],
        desc: "Vào sân và chuyển sang Deep Mind, bỏ qua được đoạn tích đầu." },
      { key: "Rời sân", name: "Canopy Rumble", icon: ASSETS.skill.Suoming["Canopy Rumble"],
        desc: "Người vào sân được +20% ST Lôi trong 8s, có Unison Boon thì thêm 25% ST Resonance Skill." },
    ],

    build: {
      stats: [
        { label: "Tỷ lệ bạo kích", target: "70%+" },
        { label: "ST bạo kích", target: "270%+" },
        { label: "Energy Regen", target: "118%+", note: "Thiếu thì khó có nộ, mà không có nộ là không có Unison." },
      ],
      artifacts: [
        { set: "Heart of Sworn Vigil", pieces: 5, icon: ASSETS.set["Heart of Sworn Vigil"],
          note: "2 món: +10% ST Lôi.\n5 món: nhận Unison hoặc Unison Response → +15% tỷ lệ bạo kích và +22.5% ST Lôi trong 30s.\nEcho ô chính: Reminiscence: Suhsin the Inevitable." },
        { set: "Moonlit Clouds", pieces: 5, icon: ASSETS.set["Moonlit Clouds"],
          note: "Bộ hỗ trợ.\n5 món: dùng Outro → người vào sân +22.5% Tấn Công trong 15s.\nEcho ô chính: Impermanence Heron." },
      ],
      mainStats: [
        { slot: "Cost 4", stat: "Tỷ Lệ Bạo Kích" },
        { slot: "Cost 3", stat: "Tăng ST Lôi", note: "Cả hai ô Cost 3." },
        { slot: "Cost 1", stat: "% Tấn Công", note: "Cả hai ô Cost 1." },
      ],
      weapons: [
        { tier: "Trấn", name: "Unspoken Rue", icon: ASSETS.weapon["Unspoken Rue"],
          note: "Tốt nhất, vừa mạnh cho Suoming vừa buff ST Lôi cho cả đội." },
        { tier: "5★ thay thế", name: "Red Spring", icon: ASSETS.weapon["Red Spring"],
          note: "Hợp vì tăng ST Basic Attack, nhưng không buff đội." },
        { tier: "5★ thay thế", name: "Emerald of Genesis", icon: ASSETS.weapon["Emerald of Genesis"],
          note: "Cây thường, dễ có, có thêm Energy Regen." },
      ],
    },

    notes: [
      "Chỉ số phụ: Energy Regen đủ 118% → bạo kích / ST bạo kích → Tấn Công → ST Basic Attack.",
      "Nâng kỹ năng: Forte → đánh thường → nộ → kỹ năng → vào sân.",
      "Chuỗi đáng dừng: S2 (thêm ST bạo kích cho cả Suoming và người sau), S3, S6.",
    ],
  },

  {
    id: "lily",
    name: "Lily",
    title: "Lily the Sleepy",
    rarity: 5,
    element: "spectro",
    weapon: "pistols",
    role: "Healer · Hỗ trợ",
    icon: ASSETS.char["Lily"],

    summary:
      "Healer kiêm buff cho đội Unison: hồi máu, gom quái, tăng Tấn Công và sát thương cả đội. Sau khi bấm nộ, Lily vẫn ở lại hồi máu dù đã đổi người.",

    skills: [
      { key: "Đánh", name: "Mend and Cleanse", icon: ASSETS.skill.Lily["Mend and Cleanse"],
        desc: "Bắn tối đa 4 phát ST Quang Phổ." },
      { key: "Kỹ năng", name: "Dream Blend", icon: ASSETS.skill.Lily["Dream Blend"],
        desc: "Gây ST quanh mình, nạp 130 Dream Perfume và đổi qua lại hai kiểu trọng kích cường hóa." },
      { key: "Forte", name: "Dreamland of Flowers", icon: ASSETS.skill.Lily["Dreamland of Flowers"],
        desc: "Đủ 300 Dream Perfume thì giữ nút đánh để tung trọng kích: gây sát thương liên tục, gom quái, hồi máu. Giữ tiếp đến đầy thanh sẽ ra đòn kết." },
      { key: "Nộ", name: "Into the Dream Cradle", icon: ASSETS.skill.Lily["Into the Dream Cradle"],
        desc: "Vào Slumberland 50s, hồi máu người đứng sân mỗi 3s. Mỗi lần đồng đội dùng Intro, đội nhận 1 tầng Dream Aroma (tối đa 4) tăng Tấn Công." },
      { key: "Vào sân", name: "Blooming Dream", icon: ASSETS.skill.Lily["Blooming Dream"],
        desc: "Gây ST khi vào sân. Sau khi đã bấm nộ thì Intro kế tiếp được cường hóa." },
      { key: "Rời sân", name: "Blooming Fragrance", icon: ASSETS.skill.Lily["Blooming Fragrance"],
        desc: "Cả đội tăng 25% sát thương trong 30s." },
    ],

    build: {
      stats: [
        { label: "Energy Regen", target: "260%+", note: "Buff của Lily mạnh theo chỉ số này, ưu tiên trước mọi thứ." },
      ],
      artifacts: [
        { set: "Flower of Tinged Yearning", pieces: 5, icon: ASSETS.set["Flower of Tinged Yearning"],
          note: "2 món: +10% trị liệu.\n5 món: hồi máu đồng đội → cả đội +10% Tấn Công trong 30s, ai có Unison thì thêm 15%.\nEcho ô chính: Formrender." },
        { set: "Rejuvenating Glow", pieces: 5, icon: ASSETS.set["Rejuvenating Glow"],
          note: "Bộ thay thế.\n2 món: +10% trị liệu.\n5 món: hồi máu → cả đội +15% Tấn Công trong 30s.\nEcho ô chính: Fallacy of No Return." },
      ],
      mainStats: [
        { slot: "Cost 4", stat: "Tăng trị liệu" },
        { slot: "Cost 3", stat: "Energy Regen", note: "Cả hai ô Cost 3." },
        { slot: "Cost 1", stat: "% HP", note: "Cả hai ô Cost 1." },
      ],
      weapons: [
        { tier: "Trấn", name: "Lullaby", icon: ASSETS.weapon["Lullaby"],
          note: "Tốt nhất, giúp đạt Energy Regen dễ và buff thêm cho đội." },
        { tier: "4★", name: "Cadenza", icon: ASSETS.weapon["Cadenza"],
          note: "Nhiều Energy Regen, hồi Concerto Energy nhanh." },
        { tier: "5★ thay thế", name: "Static Mist", icon: ASSETS.weapon["Static Mist"],
          note: "Có Energy Regen, dùng Outro thì người vào sân được tăng Tấn Công." },
      ],
    },

    notes: [
      "Nâng kỹ năng: Forte → nộ → vào sân → đánh thường.",
      "Chuỗi đáng dừng: S1 (đủ Dream Aroma sớm hơn), S2 (thêm bạo kích cho cả đội), S3.",
      "Luôn bấm nộ trước khi đổi người.",
    ],
  },

  // ---- Nhân vật phụ (mới có tên, chưa có ghi chú) ----
  { id: "rover-electro", name: "Rover: Electro", rarity: 5, element: "electro", icon: ASSETS.char["Rover: Electro"] },
  { id: "suisui", name: "Suisui", rarity: 5, element: "glacio", icon: ASSETS.char["Suisui"] },
  { id: "jinhsi", name: "Jinhsi", rarity: 5, element: "spectro", icon: ASSETS.char["Jinhsi"] },
  { id: "shorekeeper", name: "Shorekeeper", rarity: 5, element: "spectro", icon: ASSETS.char["Shorekeeper"] },
  { id: "chisa", name: "Chisa", rarity: 5, element: "havoc", icon: ASSETS.char["Chisa"] },
  { id: "buling", name: "Buling", rarity: 4, element: "electro", icon: ASSETS.char["Buling"] },
];

// Đội Wuthering có 3 người. members[0] là chủ lực.
// Rotation theo hướng dẫn người chơi (Prydwen), ghép lại theo thứ tự đứng sân: hỗ trợ → buff phụ → chủ lực.
// Đa số buff Outro chỉ cho người vào ngay sau và mất khi đổi người, nên thứ tự đứng sân rất quan trọng.
const s = (char, actions, why, warn) => ({ char, actions: actions.split(", "), why, ...(warn && { warn }) });

// Icon buff / ấn: icon trạng thái xấu và Tune lấy từ wiki, còn lại dùng icon kỹ năng và bộ Echo
const WIKI = "https://static.wikia.nocookie.net/wutheringwaves/images/";
const role = (path, color, term) => ({ kind: "status", icon: `${WIKI}${path}/revision/latest`, color, term });
const skillIcon = (who, name) => ASSETS.skill[who]?.[name];
const MARKS = {
  electro: role("2/29/Icon_Electro_Flare_%28Role%29.png", "#6b4aa0", "Electro Flare"),
  fusion: role("6/66/Icon_Fusion_Burst_%28Role%29.png", "#a04e2c", "Fusion Burst"),
  glacio: role("3/38/Icon_Glacio_Chafe_%28Role%29.png", "#2c6f9c", "Glacio Chafe"),
  aero: role("f/ff/Icon_Aero_Erosion_%28Role%29.png", "#2f8a6a", "Aero Erosion"),
  havoc: role("3/35/Icon_Havoc_Bane_%28Role%29.png", "#8a3a58", "Havoc Bane"),
  spectro: role("5/5f/Icon_Spectro_Frazzle_%28Role%29.png", "#8f7a2a", "Spectro Frazzle"),
  rupture: { ...role("3/3a/Icon_Tune_Rupture_Response.png", "#3d4a5c", "Tune Rupture"), name: "Tune Rupture - Shifting", kind: "status", time: "trên quái", desc: "Thấy dấu này rồi thì Tune Break mới có người đáp lại." },
  strain: role("f/f5/Icon_Tune_Strain_Response.png", "#3d4a5c", "Tune Strain"),
  mornyeOutro: { kind: "skill", icon: skillIcon("Mornye", "Recursion"), name: "Outro của Mornye", time: "30s", desc: "Cả đội +25% sát thương." },
  halo: { kind: "set", icon: ASSETS.set["Halo of Starry Radiance"], name: "Halo of Starry Radiance", time: "4s, hồi máu là làm mới", desc: "Cả đội tăng Tấn Công." },
  lynaeOutro: { kind: "skill", icon: skillIcon("Lynae", "Let's Hit the Road!"), name: "Outro của Lynae", time: "14s, đổi người là mất", desc: "Người vào sau +15% sát thương, +25% sát thương nộ." },
  pact: { kind: "set", icon: ASSETS.set["Pact of Neonlight Leap"], name: "Pact of Neonlight Leap", time: "15s, đổi người là mất", desc: "Người vào sau tăng Tấn Công." },
  trail: { kind: "set", icon: ASSETS.set["Trailblazing Star"], name: "Trailblazing Star", time: "8s", desc: "Aemeath +20% tỷ lệ bạo kích, +20% ST Fusion. Sắp bấm Finale thì buff này phải đang sáng." },
};


// Các lượt dùng lại ở nhiều đội
const MORNYE = s("mornye", "Vào sân, Đánh x3, Kỹ năng, Giữ đánh, Nộ, Echo, Rời sân",
  "Mornye đi đầu để đặt nền: hồi máu, tăng tốc độ tích Off-Tune, và khi rời sân cho cả đội 25% sát thương trong 30s. Buff này dài nên bật sớm vẫn còn tới lượt chủ lực.",
  "Lượt đầu trận chưa có Intro thì đánh ba đòn rồi giữ đánh một lần để vào Wide Field trước.");
const LYNAE = s("lynae", "Vào sân, Kỹ năng, Nộ, Giữ đánh, Nhảy x3, Đánh trên không, Rời sân",
  "Lynae đứng ngay trước chủ lực, vì khi rời sân người vào sau được 15% mọi sát thương và thêm 25% sát thương nộ trong 14s. Lynae cũng là người gắn Shifting lên quái. Ở bước giữ đánh, giữ khoảng 1.6 giây cho đầy rồi mới thả.",
  "Buff này mất ngay khi chủ lực bị đổi ra, nên chủ lực vào là đánh cho hết lượt.");
const VERINA = s("verina", "Vào sân, Kỹ năng, Nộ, Nhảy, Đánh trên không x2, Rời sân",
  "Verina đi đầu để hồi máu và cho cả đội 15% sát thương trong 30s. Làm nhanh nhất có thể vì Verina không gây sát thương đáng kể.");

const TEAMS = [
  {
    name: "Unison · Hsin",
    members: ["hsin", "suoming", "lily"],
    note: "Đội xoay quanh Unison. Bình thường phải đánh đầy Concerto Energy mới đổi người có Outro, còn Unison cho đổi luôn, nên buff ra liên tục và Hsin vào được trạng thái mạnh mà không phải đứng tích.\n\nThứ tự là Lily → Suoming → Hsin → Suoming → Hsin. Chọn chế độ Unison cho Hsin trước khi vào trận.\n\nThiếu Lily thì dùng Shorekeeper hoặc Verina. Jinhsi thay được Suoming nhưng yếu hơn hẳn.",
    rotation: [
      s("lily", "Vào sân, Đánh, Kỹ năng, Giữ đánh x2, Nộ, Rời sân",
        "Lily đi đầu vì buff 25% sát thương cho cả đội kéo dài 30s. Hai trọng kích và nộ còn hồi máu, gom quái cho hai người sau.",
        "Lượt đầu trận chưa có Intro thì đánh ba đòn trước khi bấm kỹ năng."),
      s("suoming", "Vào sân, Đánh x2, Kỹ năng, Nộ, Đánh, Rời sân",
        "Lượt này để lấy Unison rồi đưa cho Hsin. Khi Suoming rời sân, người vào sau được 20% sát thương Lôi. Thấy chuỗi này khó thì vào sân bấm nộ luôn rồi đổi, vẫn đủ để lấy Unison.",
        "Buff Lôi chỉ có 8s, nên Hsin vào là bấm ngay."),
      s("hsin", "Vào sân, Đánh x2, Giữ đánh, Nộ, Kỹ năng, Rời sân",
        "Hsin chưa đánh chính ở lượt này. Mục đích là đầy Forte, bấm nộ đổi dạng rồi rút ra, để lần sau vào là đánh mạnh luôn."),
      s("suoming", "Vào sân, Kỹ năng, Giữ kỹ năng, Rời sân",
        "Suoming quay lại chỉ để làm mới buff Lôi ngay trước lượt chính của Hsin."),
      s("hsin", "Vào sân, Đánh x5, Giữ đánh, Nộ, Kỹ năng, Rời sân",
        "Đây là lượt gây sát thương chính. Hsin vào thẳng Mechanism Dominion với đủ buff của cả hai: đánh cho hết Forte, trọng kích kết rồi nộ."),
    ],
  },
  {
    name: "Electro Flare · Hsin",
    members: ["hsin", "rover-electro", "suisui"],
    note: "Đội xoay quanh Electro Flare, một trạng thái xấu làm quái mất máu dần. Gắn được nó thì buff của Rover mới bật và bộ Echo Heart of Sworn Vigil của Hsin cũng kích hoạt.\n\nThứ tự là Suisui → Rover → Hsin, dễ chơi hơn đội Unison. Chọn chế độ Electro Flare cho Hsin.\n\nThiếu Suisui thì dùng Chisa hoặc Buling.",
    rotation: [
      s("suisui", "Vào sân, Kỹ năng, Đánh x4, Nộ, Rời sân",
        "Suisui đi đầu vì khi rời sân cho cả đội 25% sát thương trong 30s. Echo bấm lúc nào trong lượt cũng được.",
        "Lượt đầu trận chưa có Intro thì đánh ba đòn, kỹ năng, một đòn nữa rồi mới tới bốn đòn Drizzle."),
      s("rover-electro", "Vào sân, Đánh x4, Kỹ năng, Đánh, Nộ, Kỹ năng, Rời sân",
        "Rover bấm Overshock, nhớ bấm một cái chứ đừng giữ, để gắn Electro Flare. Khi Rover rời sân, Hsin nhận Electro Core: chỉ cần Hsin gắn trạng thái xấu là được thêm 25% sát thương."),
      s("hsin", "Vào sân, Đánh x2, Giữ đánh, Nộ, Kỹ năng, Đánh x2, Kỹ năng",
        "Phần đầu của lượt chính: đầy Forte, bấm nộ đổi sang dạng vàng, kỹ năng, hai đòn đánh cho đầy thanh thứ hai rồi kỹ năng lần nữa để vào Mechanism Dominion."),
      s("hsin", "Đánh x5, Giữ đánh, Nộ, Rời sân",
        "Phần sát thương lớn: đánh cho hết Forte, trọng kích, nộ Pillars Across Heaven rồi đổi về Suisui.",
        "Đừng đổi người giữa chừng, buff Electro Core mất ngay."),
    ],
  },
  {
    name: "Đội · Augusta",
    members: ["augusta", "iuno", "verina"],
    note: "Đội đơn giản, không cần trạng thái xấu hay cơ chế riêng nào: hai người dồn buff cho trọng kích của Augusta.\n\nThiếu Iuno thì dùng Mortefi hoặc Rebecca, thiếu Verina thì dùng Shorekeeper.",
    rotation: [
      VERINA,
      s("iuno", "Vào sân, Kỹ năng, Nộ, Nhảy, Né, Đánh, Kỹ năng, Đánh x3, Kỹ năng, Giữ đánh, Rời sân",
        "Iuno là người buff chính: khi rời sân, Augusta được thêm 50% sát thương trọng kích trong 14s, mà sát thương của Augusta gần như toàn tính là trọng kích. Né sau khi nhảy chỉ để cắt hoạt ảnh cho nhanh."),
      s("augusta", "Vào sân, Giữ đánh, Đánh, Kỹ năng, Giữ đánh, Đánh, Giữ đánh, Nộ, Giữ đánh",
        "Phần tích lực: mỗi lần thanh Forte đầy thì giữ đánh để tiêu, bấm nộ để mở đòn lớn phía sau."),
      s("augusta", "Kỹ năng x3, Giữ nộ, Đánh x9, Nộ, Nhảy, Rời sân",
        "Phần sát thương lớn: giữ nộ gọi Sublime is the Sun, lúc này thời gian ngừng lại nên cứ bình tĩnh đánh đủ chín đòn rồi bấm nộ kết.",
        "Nhảy ra đòn hất lên và đổi người ở nhát cuối thì buff vẫn còn đủ."),
    ],
  },
  {
    name: "Đội · Lucy",
    members: ["lucy", "rebecca", "mornye"],
    note: "Đội xoay quanh Hack: Lucy và Rebecca gắn Hack - Shifting lên quái, rồi các buff của hai người ăn theo trạng thái đó. Không phải bấm thêm nút nào, đánh đúng chuỗi là tự gắn.\n\nĐầu trận cho Lucy bấm nộ trước (chọn 5 chương trình đầu) rồi đổi ra, để quái dính hiệu ứng yếu đi ngay từ đầu.\n\nThiếu Mornye thì dùng Shorekeeper hoặc Verina.",
    rotation: [
      MORNYE,
      s("rebecca", "Vào sân, Nhảy, Đánh trên không, Kỹ năng, Né, Đánh, Giữ đánh x2, Nộ, Rời sân",
        "Rebecca đứng ngay trước Lucy: khi rời sân để lại súng phụ tự bắn, Lucy được 15% sát thương và nhận tối đa luôn phần buff trọng kích 35%.",
        "Trong lúc đang nộ, cứ bấm đánh hoặc nộ tiếp để bắn mạnh và nhanh hơn. Lượt đầu trận thì đánh một đòn, né, đánh hai đòn, ba trọng kích rồi mới bấm nộ."),
      s("lucy", "Vào sân, Kỹ năng x2, Đánh x3, Kỹ năng, Đánh x4, Giữ đánh x2, Nộ, Rời sân",
        "Lucy gây sát thương chính. Hai thanh tích dần qua từng bước, đầy thì ra được trọng kích lớn, nộ để cuối vì lúc đó đủ lựa chọn nhất."),
    ],
  },
  {
    name: "Đội · Aemeath",
    members: ["aemeath", "lynae", "mornye"],
    note: "Đội xoay quanh Tune Rupture. Lynae và Aemeath chọn chế độ Rupture để gắn Tune Rupture - Shifting lên quái. Gắn được thì Echo và vũ khí của Aemeath mới bật buff.\n\nKhi quái vào Mistune thì game hiện nút Tune Break (PlayStation là nút O). Đừng bấm khi Lynae chưa đánh, vì quái chưa có Shifting. Đẹp nhất là để tới lượt Aemeath: bấm một cái, quái chuyển sang Interfered, và Mornye, Lynae, Aemeath mỗi người đánh thêm được đòn đặc biệt lên nó.",
    rotation: [
      MORNYE, { ...LYNAE, marks: ["rupture"] },
      { ...s("aemeath", "Vào sân, Đánh x2, Nộ, Đánh x3, Kỹ năng, Đánh x3, Kỹ năng, Giữ đánh, Nộ, Rời sân",
        "Nộ đầu đổi sang dạng Mech và mở đường tích Forte. Hai cụm đánh rồi kỹ năng là để đủ điều kiện cho nộ thứ hai, Finale, đòn mạnh nhất của cả đội.",
        "Đây là lúc bấm Tune Break đẹp nhất: bấm O ngay trước Finale, vì đòn đáp lại cộng thêm tầng làm Finale mạnh hơn. Bấm Đánh ngay sau O để ra luôn đòn thứ ba, rồi đánh tiếp chuỗi. Đòn đáp lại của cả ba người tự ra, không phải bấm gì thêm."), marks: ["trail"] },
    ],
  },
  {
    name: "Đội · Phrolova",
    members: ["phrolova", "cantarella", "qiuyuan"],
    note: "Đội xoay quanh sát thương Echo. Qiuyuan đứng ngay trước Phrolova để đưa buff Echo.\n\nCũng có cách xoay Phrolova → Qiuyuan → Cantarella, để Qiuyuan ăn buff trọng kích của Phrolova và Phrolova ăn buff Havoc của Cantarella. Thử cả hai, cách nào thuận tay thì dùng.\n\nThiếu Qiuyuan thì dùng Shorekeeper hoặc Roccia.",
    rotation: [
      s("cantarella", "Vào sân, Kỹ năng, Nộ, Giữ đánh, Kỹ năng, Đánh x3, Kỹ năng, Echo, Rời sân",
        "Cantarella đi đầu, lo hồi máu, làm chậm quái và đánh phụ. Echo để cuối rồi đổi người."),
      s("qiuyuan", "Vào sân, Đánh x2, Nộ, Giữ đánh x3, Rời sân",
        "Ba trọng kích buff ST bạo kích, và khi rời sân Phrolova được thêm 50% sát thương Echo trong 14s."),
      s("phrolova", "Vào sân, Đánh x3, Né, Đánh, Kỹ năng, Đánh, Echo",
        "Phrolova cần gom 6 Volatile Note. Né ở đòn thứ ba rồi bấm đánh là cách ra đòn Forte nhanh nhất."),
      s("phrolova", "Đánh x3, Né, Đánh, Giữ đánh, Nộ, Rời sân",
        "Đủ 6 Note thì giữ đánh ra Scarlet Coda, nhờ đó mới bấm được nộ. Sau khi rời sân, Hecate vẫn đánh tiếp."),
    ],
  },
  {
    name: "Đội · Carlotta",
    members: ["carlotta", "lynae", "mornye"],
    note: "Carlotta dồn sát thương vào nộ, hợp với buff nộ của Lynae. Lynae chọn chế độ nào cũng được, vì Mornye đáp lại cả Tune Rupture lẫn Tune Strain.\n\nVào trận cho Carlotta dùng kỹ năng hai lần để tích Substance rồi đổi ra, chỉ cần làm một lần.\n\nThiếu Lynae thì dùng Zhezhi hoặc Cantarella.",
    rotation: [
      MORNYE, LYNAE,
      s("carlotta", "Vào sân, Kỹ năng x2, Nhảy, Đánh trên không, Giữ đánh, Nộ x6, Kỹ năng x2, Rời sân",
        "Kỹ năng để đủ Substance, trọng kích tiêu Substance, rồi bấm nộ liên tiếp: một lần đổi dạng, bốn phát bắn, một phát kết. Phần lớn sát thương nằm ở chuỗi nộ này.",
        "Bấm nộ rồi thì bắn hết trong khoảng 10 giây."),
    ],
  },
  {
    name: "Đội · Calcharo",
    members: ["calcharo", "lynae", "mornye"],
    note: "Calcharo đánh bằng nộ nên ăn trọn buff nộ của Lynae. Lynae chọn chế độ nào cũng được.\n\nThiếu Lynae thì dùng Yinlin, thiếu Mornye thì dùng Shorekeeper hoặc Verina.",
    rotation: [
      MORNYE, LYNAE,
      s("calcharo", "Echo, Vào sân, Kỹ năng, Nộ, Giữ đánh, Đánh x5, Giữ đánh, Đánh x5, Giữ đánh, Rời sân",
        "Nộ biến Calcharo sang dạng mạnh. Cứ năm đòn đánh thì được một lần Death Messenger, lặp đủ ba lần trước khi hết dạng.",
        "Quen tay rồi thì né sau đòn thứ hai và đánh lại từ đầu, tích nhanh hơn đánh đủ năm đòn."),
    ],
  },
  {
    name: "Đội · Lingyang",
    members: ["lingyang", "lynae", "mornye"],
    note: "Lynae và Mornye là hai người buff chung, dùng được cho Lingyang dù phần buff nộ của Lynae không phát huy hết. Bản ít tốn hơn là Lingyang, Sanhua và Verina.",
    rotation: [
      MORNYE, LYNAE,
      s("lingyang", "Vào sân, Nộ, Giữ đánh, Đánh, Kỹ năng, Đánh, Kỹ năng, Đánh, Rời sân",
        "Nộ tăng sức mạnh, giữ đánh để bay lên, rồi xen một đòn đánh một kỹ năng khoảng năm lần để giữ Lingyang trên không, nơi gây sát thương mạnh nhất."),
    ],
  },
  {
    name: "Đội · Luuk Herssen",
    members: ["luuk-herssen", "lynae", "mornye"],
    note: "Đội xoay quanh Tune Strain. Lynae chọn chế độ Strain để gắn Tune Strain - Shifting. Khi quái vào Mistune thì bấm Tune Break, quái chuyển sang Interfered và Luuk, Lynae, Mornye đều gây thêm sát thương lên nó, càng đông người đáp lại càng mạnh.\n\nThiếu Lynae thì dùng Sanhua.",
    rotation: [
      MORNYE, LYNAE,
      s("luuk-herssen", "Vào sân, Đánh trên không x2, Kỹ năng, Đánh, Né",
        "Đánh trên không để mở kỹ năng, mỗi kỹ năng cho một nốt tích lực cho nộ. Làm cụm này ba lần, né ngay sau Golden Impale để kịp buff."),
      s("luuk-herssen", "Đánh, Nộ, Kỹ năng, Rời sân",
        "Đủ ba nốt thì ra Gavel of Earthshaker rồi bấm nộ, đòn mạnh nhất."),
    ],
  },
  {
    name: "Đội · Hiyuki",
    members: ["hiyuki", "lynae", "suisui"],
    note: "Đội xoay quanh Glacio Chafe, trạng thái làm quái chậm dần và đóng băng khi đủ tầng. Hiyuki gắn nó, và bộ Echo của Hiyuki lẫn Suisui đều bật khi quái dính.\n\nĐứng ngoài giao chiến 4 giây trước khi vào để Hiyuki có thêm Snowforged Blade.\n\nThiếu Suisui thì dùng Chisa.",
    rotation: [
      s("suisui", "Vào sân, Kỹ năng, Đánh x4, Nộ, Rời sân", "Suisui đi đầu, hồi máu và cho cả đội 25% sát thương trong 30s."),
      LYNAE,
      s("hiyuki", "Vào sân, Đánh, Giữ đánh, Nộ, Kỹ năng x2, Đánh x5",
        "Trọng kích và nộ để vào dạng mạnh, kỹ năng rồi đánh thường để tích cho thế Iai."),
      s("hiyuki", "Né, Đánh x3, Giữ đánh, Giữ nộ, Rời sân",
        "Né để vào thế Iai, chém ba đòn, trọng kích Bitterfrost rồi giữ nộ ra đòn kết, đây là phần sát thương lớn nhất."),
    ],
  },
  {
    name: "Đội · Cartethyia",
    members: ["cartethyia", "rover-aero", "verina"],
    note: "Đội xoay quanh Aero Erosion, trạng thái làm quái mất máu dần, càng nhiều tầng càng đau. Rover chuyển sang hệ Aero để gắn thêm và nâng số tầng tối đa, còn Cartethyia đánh mạnh hơn lên quái đang dính.\n\nĐội mạnh hơn là Cartethyia, Ciaccona và Chisa.",
    rotation: [
      VERINA,
      s("rover-aero", "Vào sân, Đánh x2, Nộ, Kỹ năng, Đánh x2, Đánh trên không, Kỹ năng, Rời sân",
        "Rover gắn Aero Erosion và nâng trần số tầng cho cả đội. Đổi ra ngay sau kỹ năng Unbound Flow, đòn thứ hai vẫn tự đánh khi đã rời sân."),
      s("cartethyia", "Vào sân, Đánh x3, Kỹ năng, Đánh trên không, Nộ",
        "Dạng thường chỉ để gom ba Sword Shadow rồi đánh từ trên xuống thu lại lấy buff, sau đó bấm nộ biến thành Fleurdelys."),
      s("cartethyia", "Kỹ năng, Đánh trên không, Đánh x3, Kỹ năng, Đánh x3, Nộ, Rời sân",
        "Fleurdelys là lúc gây sát thương chính, nộ cuối dùng hết Aero Erosion trên quái thành một đòn lớn."),
    ],
  },
];

// =============================================================
//  Trang tự tạo (guides.js) – phần chữ tiếng Việt viết ở đây
// =============================================================
// Buff của từng người: outro hiện ở bước rời sân, bộ Echo hiện ở lượt đầu của người đó trong đội
const outro = (who, skill, time, desc) => ({ kind: "skill", icon: skillIcon(who, skill), name: `Outro của ${who.replace(": Electro", "")}`, time, desc });
const echo = (set, time, desc) => ({ kind: "set", icon: ASSETS.set[set], name: set, time, desc });
const OUTRO = {
  mornye: "mornyeOutro", lynae: "lynaeOutro",
  verina: outro("Verina", "Blossom", "30s", "Cả đội +15% sát thương, người vào sau được hồi máu 6s."),
  lily: outro("Lily", "Blooming Fragrance", "30s", "Cả đội +25% sát thương."),
  suisui: outro("Suisui", "Rippling Waters", "30s", "Cả đội +25% sát thương."),
  suoming: outro("Suoming", "Canopy Rumble", "8s, đổi người là mất", "Người vào sau +20% sát thương Lôi."),
  "rover-electro": outro("Rover: Electro", "Rumbling Thunders", "20s chờ, 14s khi đã bật", "Người vào sau gắn trạng thái xấu thì được +25% sát thương."),
  "rover-aero": { ...role("f/ff/Icon_Aero_Erosion_%28Role%29.png", "#2f8a6a"), name: "Outro của Rover", time: "30s", desc: "Đội đánh trúng quái thì số tầng Aero Erosion tối đa +3 trong 10s." },
  iuno: outro("Iuno", "From Gloom to Gleam", "14s, đổi người là mất", "Người vào sau +50% sát thương trọng kích."),
  augusta: outro("Augusta", "Battlesong of the Unyielding", "14s, đổi người là mất", "Người vào sau +15% sát thương."),
  rebecca: outro("Rebecca", "Preem Choom", "14s", "Để lại ụ súng, người vào sau +15% sát thương."),
  lucy: outro("Lucy", "Countermeasure Program", "14s, đổi người là mất", "Người vào sau +25% sát thương đánh thường."),
  cantarella: outro("Cantarella", "Gentle Tentacles", "14s, đổi người là mất", "Người vào sau +20% sát thương Havoc, +25% sát thương kỹ năng."),
  qiuyuan: outro("Qiuyuan", "Strike Before Ready", "14s, đổi người là mất", "Người vào sau +50% sát thương Echo."),
  phrolova: outro("Phrolova", "Unfinished Piece", "14s, đổi người là mất", "Người vào sau +20% sát thương Havoc, +25% sát thương trọng kích."),
  hiyuki: outro("Hiyuki", "Snowlight Blessing", "", "Đồng đội +20% sát thương lên quái đang bị Glacio Chafe."),
  cartethyia: outro("Cartethyia", "Wind's Divine Blessing", "20s", "Đồng đội +17.5% sát thương lên quái đang dính trạng thái xấu."),
};
const ECHO = {
  mornye: "halo", lynae: "pact", aemeath: "trail",
  lily: echo("Flower of Tinged Yearning", "30s", "Cả đội +10% Tấn Công, ai có Unison thêm 15%."),
  hsin: echo("Heart of Sworn Vigil", "30s", "+15% tỷ lệ bạo kích, +22.5% sát thương Lôi."),
  suoming: echo("Heart of Sworn Vigil", "30s", "+15% tỷ lệ bạo kích, +22.5% sát thương Lôi."),
  "rover-electro": echo("Flash of Electric Reflection", "15s", "+10% sát thương Lôi; rời sân lúc này thì người vào sau +25% sát thương Lôi."),
  verina: echo("Rejuvenating Glow", "30s", "Cả đội +15% Tấn Công."),
  augusta: echo("Crown of Valor", "4s, tối đa 5 tầng", "Có khiên thì tăng Tấn Công và sát thương bạo kích."),
  iuno: echo("Crown of Valor", "4s, tối đa 5 tầng", "Có khiên thì tăng Tấn Công và sát thương bạo kích."),
  rebecca: echo("Reel of Spliced Memories", "30s", "Cả đội +20 Tune Break Boost."),
  cantarella: echo("Havoc Eclipse", "15s, tối đa 4 tầng", "Tăng sát thương Havoc."),
  qiuyuan: echo("Law of Harmony", "4s", "+30% sát thương trọng kích, cả đội tăng sát thương Echo."),
  carlotta: echo("Frosty Resolve", "15s", "+22.5% sát thương Glacio sau khi dùng kỹ năng."),
  calcharo: echo("Void Thunder", "15s mỗi tầng", "+15% sát thương Lôi."),
  lingyang: echo("Freezing Frost", "15s, tối đa 3 tầng", "Tăng sát thương Glacio."),
  cartethyia: echo("Windward Pilgrimage", "10s", "+10% tỷ lệ bạo kích, +30% sát thương Aero."),
};
for (const t of TEAMS) {
  const seen = new Set();
  t.rotation = t.rotation.map(r => {
    const add = [];
    if (!seen.has(r.char) && ECHO[r.char]) add.push(ECHO[r.char]);
    seen.add(r.char);
    if (r.actions.includes("Rời sân") && OUTRO[r.char]) add.push(OUTRO[r.char]);
    return { ...r, marks: [...new Set([...(r.marks || []).filter(m => m !== "trail"), ...add])] };
  });
}

CHARACTERS.push({ id: "rover-aero", name: "Rover: Aero", rarity: 5, element: "aero", weapon: "sword", role: "Hỗ trợ", icon: ASSETS.char["Rover: Aero"] });

const SUMMARY = {
  "Mornye": ["Healer · Hỗ trợ", "Hỗ trợ hồi máu và buff, lắp được vào hầu hết các đội. Chỉ số ăn theo Phòng Thủ nên để ý khi chọn Echo; Energy Regen đủ 260% thì buff đạt tối đa."],
  "Aemeath": ["Main DPS", "Main DPS Fusion đánh vùng rất mạnh, đổi qua lại hai dạng khi đánh. Gom đủ buff rồi mới tung đòn kết Finale, vì phần lớn sát thương nằm ở đó."],
  "Lucy": ["Main DPS", "Main DPS Spectro đánh bằng trọng kích, thuộc nhóm Hack của cơ chế Off-Tune. Cần tích hai thanh riêng trước khi tung nộ cường hóa."],
  "Rebecca": ["Sub DPS", "Sub DPS Electro, sát thương chính là đánh thường. Tích đầy Fervor, giữ nút đánh rồi bấm nộ và đứng sân tới khi pháo hoa tự nổ mới đổi người."],
  "Cantarella": ["Sub DPS · Healer", "Vừa đánh vừa hồi máu, sát thương chính là đánh thường. Có hiệu ứng làm chậm quái trên diện rộng."],
  "Carlotta": ["Main DPS", "Main DPS Glacio. Mục tiêu là tích đủ 120 Substance để tung trọng kích cường hóa rồi bấm nộ. Trước khi rời sân lúc mới vào trận nên dùng kỹ năng để tích trước."],
  "Verina": ["Healer", "Healer Spectro dễ chơi, đầy Concerto Energy rất nhanh, buff sát thương tốt và có khả năng cứu đồng đội."],
  "Calcharo": ["Main DPS", "Main DPS Electro, sát thương chính từ nộ. Đòi hỏi thao tác chính xác nhưng sát thương cao."],
  "Lingyang": ["Main DPS", "Main DPS Glacio đánh trên không, dễ làm quen, sát thương chính là đánh thường."],
  "Jianxin": ["Hỗ trợ", "Sub DPS và hỗ trợ Aero: gom quái, hồi máu, tạo khiên. Buff rời sân giúp nộ của đồng đội mạnh hơn."],
  "Cartethyia": ["Main DPS", "Main DPS Aero, chỉ số ăn theo HP. Gom đủ ba Sword Shadow rồi đánh từ trên xuống để nhận buff, sau đó bấm nộ để biến thành Fleurdelys."],
  "Phrolova": ["Main DPS", "DPS Havoc, sát thương từ kỹ năng và Echo. Gom đủ 6 Volatile Note thì mở trọng kích cường hóa và nộ."],
  "Augusta": ["Main DPS", "Main DPS Electro chém nhanh, lướt khắp sân. Đồng đội dùng Outro giúp Augusta mở nộ nhanh hơn."],
  "Iuno": ["Hỗ trợ · DPS", "Buff Aero bắn tên từ trên không, cần thì làm chủ lực cũng được."],
  "Qiuyuan": ["Sub DPS", "Kiếm khách Aero. Kỹ năng là đòn phản công: canh đúng lúc thì đỡ trọn đòn của quái rồi đánh trả."],
  "Lynae": ["Sub DPS", "Sub DPS Spectro, buff nhiều cho đội, hợp nhất với chủ lực đánh bằng nộ. Không cần đứng sân lâu, nhớ bật đủ các buff trước khi rời."],
  "Luuk Herssen": ["Main DPS", "DPS Spectro thuần sát thương. Dùng hết Forte và kỹ năng cường hóa rồi mới bấm nộ."],
  "Hiyuki": ["Main DPS", "DPS Glacio. Đứng ngoài giao chiến 4 giây là được thêm 1 tầng Snowforged Blade, nên đợi trước khi vào tháp."],
  "Rover: Electro": ["Hỗ trợ · DPS", "Chơi được hai kiểu: hỗ trợ (bấm kỹ năng Overshock để buff Tấn Công cho đội rồi rời sân) hoặc đánh chính (giữ kỹ năng để vào Apex Resonance)."],
  "Suisui": ["Healer · Hỗ trợ", "Hỗ trợ Glacio. Tích Cloud Breath để vào Drizzle Stance, tích đầy Floral Epistle rồi bấm nộ; cố đủ 600 Floral Epistle hãy rời sân."],
};

const SET_VI = {
  "Heart of Sworn Vigil": "2 món: +10% ST Lôi.\n5 món: gắn Electro Flare, nhận Unison hoặc Unison Response → +15% tỷ lệ bạo kích, +22.5% ST Lôi trong 30s.",
  "Halo of Starry Radiance": "2 món: +10% trị liệu.\n5 món: hồi máu đồng đội → cả đội tăng Tấn Công theo Off-Tune Buildup Rate, tối đa 25%, trong 4s.",
  "Rejuvenating Glow": "2 món: +10% trị liệu.\n5 món: hồi máu → cả đội +15% Tấn Công trong 30s.",
  "Trailblazing Star": "2 món: +10% ST Fusion.\n5 món: gây Fusion Burst hoặc Tune Rupture - Shifting → +20% tỷ lệ bạo kích, +20% ST Fusion trong 8s.",
  "Flaming Clawprint": "2 món: +10% ST Fusion.\n5 món: bấm nộ → cả đội +15% ST Fusion, người bấm +20% ST nộ trong 35s.",
  "Rite of Gilded Revelation": "2 món: +10% ST Spectro.\n5 món: đánh thường tăng 10% ST Spectro (tối đa 3 tầng); đủ 3 tầng rồi bấm nộ → +40% ST đánh thường.",
  "Celestial Light": "2 món: +10% ST Spectro.\n5 món: sau khi vào sân +30% ST Spectro trong 15s.",
  "Pact of Neonlight Leap": "2 món: +10% ST Spectro.\n5 món: khi rời sân, người vào sau được tăng Tấn Công (15%, thêm tối đa 15% theo Tune Break Boost) trong 15s.",
  "Eternal Radiance": "2 món: +10% ST Spectro.",
  "Lingering Tunes": "2 món: +10% Tấn Công.",
  "Reel of Spliced Memories": "2 món: +10% Tấn Công.\n5 món: gây Tune Rupture hoặc Tune Strain - Shifting → cả đội +20 Tune Break Boost trong 30s.",
  "Void Thunder": "2 món: +10% ST Lôi.\n5 món: dùng trọng kích hoặc kỹ năng → +15% ST Lôi, cộng 2 tầng, mỗi tầng 15s.",
  "Havoc Eclipse": "5 món: đánh thường hoặc trọng kích → +7.5% ST Havoc, tối đa 4 tầng, mỗi tầng 15s.",
  "Midnight Veil": "2 món: +10% ST Havoc.\n5 món: khi rời sân gây thêm 480% ST Havoc quanh mình, người vào sau +15% ST Havoc trong 15s.",
  "Frosty Resolve": "2 món: +12% ST kỹ năng.\n5 món: dùng kỹ năng → +22.5% ST Glacio 15s; bấm nộ → +18% ST kỹ năng 5s, cộng 2 tầng.",
  "Freezing Frost": "2 món: +10% ST Glacio.\n5 món: đánh thường hoặc trọng kích → +10% ST Glacio, tối đa 3 tầng, mỗi tầng 15s.",
  "Moonlit Clouds": "2 món: +10% Energy Regen.\n5 món: khi rời sân, người vào sau +22.5% Tấn Công trong 15s.",
  "Windward Pilgrimage": "2 món: +10% ST Aero.\n5 món: đánh trúng quái đang bị Aero Erosion → +10% tỷ lệ bạo kích, +30% ST Aero trong 10s.",
  "Sierra Gale": "2 món: +10% ST Aero.\n5 món: sau khi vào sân +30% ST Aero trong 15s.",
  "Dream of the Lost": "3 món: khi Resonance Energy bằng 0 → +20% tỷ lệ bạo kích, +35% ST Echo.",
  "Crown of Valor": "3 món: nhận khiên → +6% Tấn Công, +4% ST bạo kích trong 4s, tối đa 5 tầng.",
  "Law of Harmony": "3 món: dùng Echo → +30% ST trọng kích 4s, cả đội +4% ST Echo trong 30s, tối đa 4 tầng.",
  "Wishes of Quiet Snowfall": "2 món: +10% ST Glacio.\n5 món: gây Glacio Chafe → +10% ST Glacio và nhận Snowfall; dùng nộ để đổi Snowfall thành +25% tỷ lệ bạo kích, hoặc rời sân để người sau +25% ST Glacio.",
  "Flash of Electric Reflection": "2 món: +10% ST Lôi.\n5 món: gây Electro Flare → +10% ST Lôi 15s; trong lúc đó rời sân thì người vào sau +25% ST Lôi 15s.",
  "Song of Feathered Trace": "2 món: +10% Energy Regen.\n5 món: gây Glacio Chafe → cả đội tăng Tấn Công theo Energy Regen, tối đa 25%; gây Havoc Bane → người mặc +20% tỷ lệ bạo kích, +35% ST trọng kích.",
};

// Ghép dữ liệu tự tạo vào sổ. Ai đã viết tay (có kỹ năng) thì giữ nguyên.
function mergeGuides({ guides, mates, mainVi }) {
  const vi = s => mainVi[s] || (s.endsWith(" DMG Bonus") ? "Tăng ST " + s.replace(" DMG Bonus", "") : s);
  const put = c => {
    const i = CHARACTERS.findIndex(x => x.id === c.id);
    if (i < 0) CHARACTERS.push(c); else CHARACTERS[i] = c;
  };

  mates.forEach(m => { if (!CHARACTERS.some(c => c.id === m.id)) CHARACTERS.push({ ...m, icon: ASSETS.char[m.name] }); });

  guides.forEach(g => {
    if (CHARACTERS.find(c => c.id === g.id)?.skills) return;
    const [role, summary] = SUMMARY[g.name] || ["", ""];
    const layout = (g.echo[0]?.layout || []).map(([cost, stat]) => [cost, vi(stat)]);

    put({
      id: g.id, name: g.name, rarity: g.rarity, element: g.element, weapon: g.weapon, role, summary,
      icon: ASSETS.char[g.name],
      build: {
        stats: g.stats,
        artifacts: g.echo.map((e, i) => ({
          set: e.set, pieces: e.pieces, icon: ASSETS.set[e.set],
          note: [i ? "Bộ thay thế." : "", SET_VI[e.set], e.with ? `Đi kèm 2 món ${e.with}.` : "",
                 e.echo ? `Echo ô chính: ${e.echo}.` : ""].filter(Boolean).join("\n"),
        })),
        layout,
        mainStats: [...new Set(layout.map(x => x[0]))].map(cost => {
          const list = layout.filter(x => x[0] === cost).map(x => x[1]);
          return { slot: `Cost ${cost}`, stat: [...new Set(list)].join(" + "), note: list.length > 1 ? `${list.length} mảnh.` : "" };
        }),
        weapons: g.weapons.map(w => ({ ...w, icon: ASSETS.weapon[w.name] })),
      },
    });
  });
}
