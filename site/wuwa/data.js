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
  "Electro Flare": "Hiệu ứng Lôi cộng dồn nhiều tầng trên quái, tự gây thêm sát thương. Chỉ một số nhân vật gắn được.",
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
const s = (char, actions, why, warn) => ({ char, actions: actions.split(", "), why, ...(warn && { warn }) });

// Các lượt dùng lại ở nhiều đội
const MORNYE = s("mornye", "Vào sân, Đánh x3, Kỹ năng, Giữ đánh, Nộ, Echo, Rời sân",
  "Mornye buff trước: ba đòn đánh ở Wide Field, kỹ năng, trọng kích Inversion rồi bấm nộ. Echo bấm sau nộ và đổi người ngay.",
  "Lượt đầu trận chưa có Intro thì đánh ba đòn rồi giữ đánh một lần để vào Wide Field trước.");
const LYNAE = s("lynae", "Vào sân, Kỹ năng, Nộ, Giữ đánh, Nhảy x3, Đánh trên không, Rời sân",
  "Lynae bấm kỹ năng và nộ, giữ đánh cho Spark Collision tụ đầy, nhảy ba lần rồi đánh từ trên xuống để ra Visual Impact. Echo bấm lúc nào sau nộ cũng được.");
const VERINA = s("verina", "Vào sân, Kỹ năng, Nộ, Nhảy, Đánh trên không x2, Rời sân",
  "Verina hồi máu và buff rất nhanh: bấm kỹ năng, cắt ngay bằng nộ, nhảy đánh hai đòn trên không là đầy Concerto Energy.");

const TEAMS = [
  {
    name: "Unison · Hsin",
    members: ["hsin", "suoming", "lily"],
    note: "Đội mạnh nhất của Hsin. Chọn chế độ Unison cho Hsin trước khi vào trận. Thiếu Lily thì dùng Shorekeeper hoặc Verina. Jinhsi thay được Suoming nhưng yếu hơn hẳn.",
    rotation: [
      s("lily", "Vào sân, Đánh, Kỹ năng, Giữ đánh x2, Nộ, Rời sân",
        "Lily mở màn: đánh một đòn, kỹ năng, hai trọng kích Forte rồi bấm nộ để buff đủ và đầy Concerto Energy.",
        "Lượt đầu trận chưa có Intro thì đánh ba đòn trước khi bấm kỹ năng."),
      s("suoming", "Vào sân, Đánh x2, Kỹ năng, Nộ, Đánh, Rời sân",
        "Đánh hai đòn, bấm kỹ năng rồi cắt ngay bằng nộ, đánh thêm một đòn cho sinh Forte và đổi sang Hsin.",
        "Bấm nộ quá sớm thì hai đòn đầu chưa kịp cho đủ Forte, nên cắt bằng kỹ năng trước."),
      s("hsin", "Vào sân, Đánh x2, Giữ đánh, Nộ, Kỹ năng, Rời sân",
        "Đánh đầy Forte, trọng kích Realm Protector rồi bấm nộ đổi dạng. Bấm kỹ năng và đổi người luôn."),
      s("suoming", "Vào sân, Kỹ năng, Giữ kỹ năng, Rời sân",
        "Lượt thứ hai của Suoming rất ngắn: kỹ năng, giữ kỹ năng cho ra đòn Engraved Heart rồi trả sân."),
      s("hsin", "Vào sân, Đánh x5, Giữ đánh, Nộ, Kỹ năng, Rời sân",
        "Hsin vào thẳng Mechanism Dominion: đánh thường cho tới khi xả hết Forte, trọng kích Stilling All Horizons rồi bấm nộ. Bấm kỹ năng lúc đổi người."),
    ],
  },
  {
    name: "Electro Flare · Hsin",
    members: ["hsin", "rover-electro", "suisui"],
    note: "Đội dễ chơi và đỡ tốn hơn, xoay vòng 1-2-3. Chọn chế độ Electro Flare cho Hsin. Thiếu Suisui thì dùng Chisa hoặc Buling.",
    rotation: [
      s("suisui", "Vào sân, Kỹ năng, Đánh x4, Nộ, Rời sân",
        "Suisui buff trước: kỹ năng vào dạng Drizzle, đánh bốn đòn rồi bấm nộ. Echo bấm lúc nào trong lượt cũng được.",
        "Lượt đầu trận chưa có Intro thì đánh ba đòn, kỹ năng, một đòn nữa rồi mới tới bốn đòn Drizzle."),
      s("rover-electro", "Vào sân, Đánh x4, Kỹ năng, Đánh, Nộ, Kỹ năng, Rời sân",
        "Đánh cho đầy Electric Surge, bấm nộ rồi bấm kỹ năng Overshock để gắn Electro Flare và buff cho Hsin."),
      s("hsin", "Vào sân, Đánh x4, Giữ đánh, Nộ, Đánh, Kỹ năng x2",
        "Đánh đầy Forte, trọng kích Realm Protector, bấm nộ đổi dạng, đánh một đòn rồi kỹ năng hai lần để vào Mechanism Dominion."),
      s("hsin", "Đánh x5, Giữ đánh, Nộ, Rời sân",
        "Đánh thường xả hết Forte, trọng kích Stilling All Horizons, bấm nộ Pillars Across Heaven rồi đổi về Suisui."),
    ],
  },
  {
    name: "Đội · Augusta",
    members: ["augusta", "iuno", "verina"],
    note: "Thiếu Iuno thì dùng Mortefi hoặc Rebecca, thiếu Verina thì dùng Shorekeeper.",
    rotation: [
      VERINA,
      s("iuno", "Vào sân, Kỹ năng, Nộ, Nhảy, Né, Đánh, Kỹ năng, Đánh x3, Kỹ năng, Giữ đánh, Rời sân",
        "Sau nộ thì nhảy rồi né ngay để cắt hoạt ảnh, xen đánh thường với kỹ năng, kết bằng trọng kích Absolute Fullness và đổi sang Augusta."),
      s("augusta", "Vào sân, Giữ đánh, Đánh, Kỹ năng, Giữ đánh, Đánh, Giữ đánh, Nộ, Giữ đánh",
        "Lượt tích lực: trọng kích rồi bấm đánh để nối đòn chém xoáy, xen một kỹ năng, bấm nộ để cắt hoạt ảnh rồi giữ đánh thêm lần nữa."),
      s("augusta", "Kỹ năng x3, Giữ nộ, Đánh x9, Nộ, Nhảy, Rời sân",
        "Bấm kỹ năng ba lần, giữ nộ để gọi Sublime is the Sun, đánh đủ chín đòn rồi bấm nộ kết. Nhảy để ra đòn hất lên và đổi người ở nhát cuối.",
        "Đổi người ngay ở nhát cuối của cú hất lên thì buff của đồng đội mới còn đủ."),
    ],
  },
  {
    name: "Đội · Lucy",
    members: ["lucy", "rebecca", "mornye"],
    note: "Thiếu Mornye thì dùng Shorekeeper hoặc Verina. Đầu trận cho Lucy bấm nộ trước (chọn 5 chương trình đầu) rồi đổi ra, sau đó mới chạy vòng dưới.",
    rotation: [
      MORNYE,
      s("rebecca", "Vào sân, Nhảy, Đánh trên không, Kỹ năng, Né, Đánh, Giữ đánh x2, Nộ, Rời sân",
        "Đánh từ trên xuống, bấm kỹ năng đổi dạng, né rồi đánh tiếp, hai trọng kích và bấm nộ. Đổi người khi đòn pháo hoa tự nổ.",
        "Lượt đầu trận thì đánh một đòn, né, đánh hai đòn, ba trọng kích rồi mới bấm nộ."),
      s("lucy", "Vào sân, Kỹ năng x2, Đánh x3, Kỹ năng, Đánh x4, Giữ đánh x2, Nộ, Rời sân",
        "Hai kỹ năng, ba đòn đánh, kỹ năng Deadlock, bốn đòn Thread rồi hai trọng kích. Kết bằng nộ, chọn 5 chương trình từ trên xuống."),
    ],
  },
  {
    name: "Đội · Aemeath",
    members: ["aemeath", "lynae", "mornye"],
    note: "Đội Tune Rupture. Cho Lynae chạy chế độ Rupture.",
    rotation: [
      MORNYE, LYNAE,
      s("aemeath", "Vào sân, Đánh x2, Nộ, Đánh x3, Kỹ năng, Đánh x3, Kỹ năng, Giữ đánh, Nộ, Rời sân",
        "Đây là bản dễ chơi: đánh hai đòn, bấm nộ sang dạng Mech, đánh ba đòn rồi kỹ năng, thêm ba đòn và kỹ năng, giữ đánh rồi bấm nộ Finale.",
        "Đừng bấm Finale khi buff của hai người kia đã hết, phần lớn sát thương nằm ở đó."),
    ],
  },
  {
    name: "Đội · Phrolova",
    members: ["phrolova", "cantarella", "qiuyuan"],
    note: "Thiếu Qiuyuan thì dùng Shorekeeper hoặc Roccia.",
    rotation: [
      s("qiuyuan", "Vào sân, Đánh x2, Nộ, Giữ đánh x3, Rời sân",
        "Hai đòn Inkwash, bấm nộ rồi ba trọng kích liên tiếp để buff ST bạo kích."),
      s("cantarella", "Vào sân, Kỹ năng, Nộ, Giữ đánh, Kỹ năng, Đánh x3, Kỹ năng, Echo, Rời sân",
        "Kỹ năng cắt bằng nộ, giữ đánh để lặn xuống, kỹ năng, ba đòn Phantom Sting, kỹ năng lần nữa rồi bấm Echo và đổi."),
      s("phrolova", "Vào sân, Đánh x3, Né, Đánh, Kỹ năng, Đánh, Echo",
        "Đánh ba đòn, né ngay ở đòn thứ ba rồi bấm đánh để ra đòn Forte, xen kỹ năng và Echo để gom Volatile Note."),
      s("phrolova", "Đánh x3, Né, Đánh, Giữ đánh, Nộ, Rời sân",
        "Đủ 6 Note thì giữ đánh cho ra Scarlet Coda, bấm nộ rồi rời sân."),
    ],
  },
  {
    name: "Đội · Carlotta",
    members: ["carlotta", "lynae", "mornye"],
    note: "Vào trận thì cho Carlotta dùng kỹ năng hai lần để tích Substance rồi đổi ra, chỉ cần làm một lần. Thiếu Lynae thì dùng Zhezhi hoặc Cantarella.",
    rotation: [
      MORNYE, LYNAE,
      s("carlotta", "Vào sân, Kỹ năng x2, Nhảy, Đánh trên không, Giữ đánh, Nộ x6, Kỹ năng x2, Rời sân",
        "Hai kỹ năng, nhảy đánh xuống, trọng kích Imminent Oblivion, rồi bấm nộ: một lần để đổi dạng, bốn phát bắn và một phát kết. Bấm lại hai kỹ năng trước khi rời sân."),
    ],
  },
  {
    name: "Đội · Calcharo",
    members: ["calcharo", "lynae", "mornye"],
    note: "Thiếu Lynae thì dùng Yinlin, thiếu Mornye thì dùng Shorekeeper hoặc Verina.",
    rotation: [
      MORNYE, LYNAE,
      s("calcharo", "Echo, Vào sân, Nộ, Giữ đánh, Đánh x5, Giữ đánh, Đánh x5, Giữ đánh, Rời sân",
        "Bấm nộ rồi giữ đánh ra Death Messenger, đánh năm đòn để tích lại, lặp đủ ba lần Death Messenger.",
        "Nếu quen tay thì né ngay sau đòn thứ hai rồi đánh lại từ đầu, tích sẽ nhanh hơn đánh đủ năm đòn."),
    ],
  },
  {
    name: "Đội · Lingyang",
    members: ["lingyang", "lynae", "mornye"],
    note: "Bản ít tốn hơn là Lingyang, Sanhua và Verina.",
    rotation: [
      MORNYE, LYNAE,
      s("lingyang", "Vào sân, Nộ, Giữ đánh, Đánh, Kỹ năng, Đánh, Kỹ năng, Đánh, Rời sân",
        "Bấm nộ, giữ đánh để bay lên, rồi cứ một đòn đánh một kỹ năng xen kẽ khoảng năm lần, kết bằng một đòn đánh và đổi người."),
    ],
  },
  {
    name: "Đội · Luuk Herssen",
    members: ["luuk-herssen", "lynae", "mornye"],
    note: "Cho Lynae chạy chế độ Tune Strain. Thiếu Lynae thì dùng Sanhua.",
    rotation: [
      MORNYE, LYNAE,
      s("luuk-herssen", "Vào sân, Đánh trên không x2, Kỹ năng, Đánh, Né",
        "Hai đòn trên không, kỹ năng, đánh ra Golden Impale rồi né ngay. Làm cụm này ba lần, từ lần hai thì đánh thêm một đòn trên không ở đầu."),
      s("luuk-herssen", "Đánh, Nộ, Kỹ năng, Rời sân",
        "Sau cụm thứ ba thì ra đòn Gavel of Earthshaker, bấm nộ rồi bấm kỹ năng lúc đổi người."),
    ],
  },
  {
    name: "Đội · Hiyuki",
    members: ["hiyuki", "lynae", "suisui"],
    note: "Thiếu Suisui thì dùng Chisa. Đứng ngoài giao chiến 4 giây trước khi vào để Hiyuki có thêm Snowforged Blade.",
    rotation: [
      s("suisui", "Vào sân, Kỹ năng, Đánh x4, Nộ, Rời sân", "Suisui vào dạng Drizzle, đánh bốn đòn rồi bấm nộ."),
      LYNAE,
      s("hiyuki", "Vào sân, Đánh, Giữ đánh, Nộ, Kỹ năng x2, Đánh x5",
        "Một đòn đánh, trọng kích Frost Splinter, bấm nộ, hai kỹ năng rồi đánh năm đòn."),
      s("hiyuki", "Né, Đánh x3, Giữ đánh, Giữ nộ, Rời sân",
        "Né để vào thế Iai, chém ba đòn, trọng kích Bitterfrost và giữ nộ cho ra đòn kết."),
    ],
  },
  {
    name: "Đội · Cartethyia",
    members: ["cartethyia", "rover-aero", "verina"],
    note: "Rover chuyển sang hệ Aero. Đội mạnh hơn là Cartethyia, Ciaccona và Chisa.",
    rotation: [
      VERINA,
      s("rover-aero", "Vào sân, Đánh x2, Nộ, Kỹ năng, Đánh x2, Đánh trên không, Kỹ năng, Rời sân",
        "Hai đòn, bấm nộ, kỹ năng rồi đánh tiếp và nhảy đánh xuống. Bấm kỹ năng Unbound Flow rồi đổi ngay, đòn thứ hai tự ra khi đã rời sân."),
      s("cartethyia", "Vào sân, Đánh x3, Kỹ năng, Đánh trên không, Nộ",
        "Gom ba Sword Shadow rồi đánh từ trên xuống để thu lại, sau đó bấm nộ biến thành Fleurdelys."),
      s("cartethyia", "Kỹ năng, Đánh trên không, Đánh x3, Kỹ năng, Đánh x3, Nộ, Rời sân",
        "Dạng Fleurdelys: kỹ năng, đánh trên không, ba đòn, kỹ năng, ba đòn nữa rồi bấm nộ kết."),
    ],
  },
];

// =============================================================
//  Trang tự tạo (guides.js) – phần chữ tiếng Việt viết ở đây
// =============================================================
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
