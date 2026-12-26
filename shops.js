// ============================================================
// キャラメルマップのお店データ
// 新しいお店を追加するときは、下の { ... }, をコピーして
// 中身を書き換え、リストに貼り付けてください（並び順は自動で
// 「都道府県（北から）→ 地域名の五十音順 → 店名の五十音順」になるので、どこに貼っても大丈夫）。
// ============================================================
//
// 各項目の意味
//   id        : お店ごとに違う英数字（写真のファイル名などに使う）
//   name      : 店名
//   kana      : 店名のよみがな（ひらがな）。お店の一覧の五十音順に使う
//   area      : 地域（例：東京・新宿）
//   areaEn    : 地域の英語表記（例：SHINJUKU）
//   areaKana  : 地域名（「・」の後ろ）のよみがな（例：しんじゅく）。お店一覧で地域を五十音順に並べるのに使う
//   address   : 住所
//   lat, lng  : 緯度・経度（Googleマップでお店を長押しすると出る数字）
//   date      : 行った日（例：2026-11-23）
//   items     : 食べた・飲んだキャラメルのメニュー
//     type    : "drink"（●）か "sweets"（■）
//     name    : 商品名
//     kind    : 種類（チャートで絞り込むためのタグ）。例：ラテ／マキアート／
//               チーズケーキ／プリン／パンケーキ など。同じ種類は同じ書き方でそろえる
//     sweet   : 味わいチャートの横軸。真ん中が 0、甘いはプラス、ほろ苦いはマイナス（それぞれ最大5）
//               例：甘い3.0 → 3.0／ほろ苦い2.0 → -2.0／ちょうど真ん中 → 0（小数OK）
//     caramel : 味わいチャートの縦軸  0＝ほんのり 〜 10＝しっかり（小数OK）
//     instagram : （任意）この商品だけ別の投稿に飛ばしたい時のURL。なければお店の instagram が使われる
//     tag     : ポップアップの一番上に出す吹き出しのひとこと（なければ ""）
//   photo     : images フォルダに入れた店舗外観の写真のファイル名（縦長3:4がおすすめ、なければ ""）
//   instagram : インスタの投稿のURL（なければ ""）
//   comment   : ひとこと（なければ ""）
// ============================================================

window.SHOPS = [
  {
    id: "caffice-shinjuku",
    name: "Caffice",
    kana: "かふぃす",
    area: "東京・新宿",
    areaEn: "SHINJUKU",
    areaKana: "しんじゅく",
    address: "東京都新宿区新宿4-2-23 新四curumuビル 2F",
    lat: 35.6884,
    lng: 139.7036,
    date: "2026-11-23",
    items: [
      { type: "drink", name: "キャラメルラテ（ICE）", kind: "ラテ", sweet: 1.0, caramel: 4.0, tag: "" }
    ],
    photo: "caffice-shinjuku.jpg",
    instagram: "https://www.instagram.com/p/DghglFrEsND/",
    comment: ""
  }
  ,
  {
    id: "factory45-shinokubo",
    name: "FACTORY45",
    kana: "ふぁくとりーよんじゅうご",
    area: "東京・新大久保",
    areaEn: "SHIN-OKUBO",
    areaKana: "しんおおくぼ",
    address: "東京都新宿区大久保1-16-27 2F",
    lat: 35.6996,          // おおよその位置
    lng: 139.7031,
    date: "2026-11-28",
    items: [
      { type: "drink",  name: "キャラメルマキアート（HOT）", kind: "マキアート", sweet: 2.0, caramel: 6.0, tag: "" },
      { type: "sweets", name: "キャラメルプリンケーキ",       kind: "プリン",       sweet: 3.0, caramel: 4.3, tag: "" }
    ],
    photo: "factory45-shinokubo.jpg",
    instagram: "https://www.instagram.com/p/DghgyEAEqdY/",
    comment: ""
  }
  ,
  {
    id: "aaliya-shinjuku3",
    name: "CAFE AALIYA",
    kana: "かふぇありや",
    area: "東京・新宿三丁目",
    areaEn: "SHINJUKU-SANCHOME",
    areaKana: "しんじゅくさんちょうめ",
    address: "東京都新宿区新宿3-1-17 ビル山本 B1F",
    lat: 35.6905,          // おおよその位置
    lng: 139.7079,
    date: "2026-11-30",
    items: [
      { type: "sweets", name: "フレンチトースト：キャラメルソース", kind: "フレンチトースト", sweet: 4.5, caramel: 1.2, tag: "塩味が効いたキャラメルがアクセント" }
    ],
    photo: "aaliya-shinjuku3.jpg",
    instagram: "https://www.instagram.com/p/Dghg-O2kkUB/",
    comment: ""
  }
  ,
  {
    id: "caramel-labo-minatomirai",
    name: "YOKOHAMA CARAMEL LABO",
    short: "CARAMEL LABO",          // チャート上に出す短い名前（長い店名の時だけ）
    kana: "よこはまきゃらめるらぼ",
    area: "神奈川・みなとみらい",
    areaEn: "MINATOMIRAI",
    areaKana: "みなとみらい",
    address: "神奈川県横浜市中区新港2-14-1 横浜ハンマーヘッド 2F",
    lat: 35.4570,          // 横浜ハンマーヘッドのおおよその位置
    lng: 139.6403,
    date: "2026-12-01",
    items: [
      { type: "sweets", name: "生キャラメルソフト", kind: "ソフトクリーム", sweet: 2.0, caramel: 8.5, tag: "" },
      { type: "drink", name: "キャラメルラテ（ICE）", kind: "ラテ", sweet: 0.0, caramel: 5.5, tag: "" },
      { type: "drink", name: "キャラメルミルク（ICE）", kind: "ミルク", sweet: -2.5, caramel: 5.5, tag: "" }
    ],
    photo: "caramel-labo-minatomirai.jpg",
    instagram: "https://www.instagram.com/p/DghhMwdEvPp/",
    comment: ""
  }
  ,
  {
    id: "roberts-azabujuban",
    name: "ROBERTS COFFEE",
    kana: "ろばーつこーひー",
    area: "東京・麻布十番",
    areaEn: "AZABU-JUBAN",
    areaKana: "あざぶじゅうばん",
    address: "東京都港区麻布十番2-2-5 フレンシア麻布十番サウス 1F",
    lat: 35.6555,          // おおよその位置
    lng: 139.7365,
    date: "2026-12-01",
    items: [
      { type: "drink", name: "キャラメルラテ（HOT）", kind: "ラテ", sweet: 0.2, caramel: 3.5, tag: "" }
    ],
    photo: "roberts-azabujuban.jpg",
    instagram: "https://www.instagram.com/p/DghhUIEkgHG/",
    comment: ""
  }
  ,
  {
    id: "mrhippo-itabashi",
    name: "MR.HIPPO COFFEE",
    kana: "みすたーひっぽこーひー",
    area: "東京・板橋",
    areaEn: "ITABASHI",
    areaKana: "いたばし",
    address: "東京都板橋区板橋1-47-9 グランメゾン新板橋",
    lat: 35.7478,          // おおよその位置
    lng: 139.7186,
    date: "2026-12-03",
    items: [
      { type: "drink", name: "キャラメルマキアート（HOT）", kind: "マキアート", sweet: 3.2, caramel: 7.2, tag: "" }
    ],
    photo: "mrhippo-itabashi.jpg",
    instagram: "https://www.instagram.com/p/DghhlCeEn0j/",
    comment: ""
  }
  ,
  {
    id: "breizh-shinjuku",
    name: "ブレッツカフェ クレープリー 新宿タカシマヤ店",
    short: "ブレッツカフェ",          // チャート上に出す短い名前
    kana: "ぶれっつかふぇくれーぷりーしんじゅくたかしまやてん",
    area: "東京・新宿",
    areaEn: "SHINJUKU",
    areaKana: "しんじゅく",
    address: "東京都渋谷区千駄ケ谷5-24-2 13F",
    lat: 35.6874,          // 新宿タカシマヤのおおよその位置
    lng: 139.7023,
    date: "2026-12-06",
    items: [
      { type: "sweets", name: "キャラメルブールサレ（オレンジ）", kind: "クレープ", sweet: -4.8, caramel: 8.8, tag: "" },
      { type: "sweets", name: "“食後酒”アイス", kind: "アイス", sweet: -0.2, caramel: 6.4, tag: "" },
      { type: "drink", name: "ゲランドの塩入りキャラメルリキュール（18%）", kind: "リキュール", sweet: 0.0, caramel: 0.4, tag: "フルーティーな味わい" }
    ],
    photo: "breizh-shinjuku.jpg",
    instagram: "https://www.instagram.com/p/Dgl21IGEoyF/",
    comment: ""
  }
  ,
  {
    id: "mimi-hachioji",
    name: "cafe MiMi",
    kana: "かふぇみみ",
    area: "東京・八王子",
    areaEn: "HACHIOJI",
    areaKana: "はちおうじ",
    address: "東京都八王子市新町1-1 ラグゼナ八王子新町 101",
    lat: 35.6603,          // おおよその位置
    lng: 139.3462,
    date: "2026-12-06",
    items: [
      { type: "drink", name: "キャラメルラテ（HOT）", kind: "ラテ", sweet: 1.1, caramel: 7.9, tag: "" }
    ],
    photo: "mimi-hachioji.jpg",
    instagram: "https://www.instagram.com/p/Dgo-XVskg_6/",
    comment: ""
  }
  ,
  {
    id: "newyorkers-ochanomizu",
    name: "NEW YORKER'S Cafe 駿河台4丁目店",
    short: "NEW YORKER'S Cafe",
    kana: "にゅーよーかーずかふぇ するがだいよんちょうめてん",
    area: "東京・御茶ノ水",
    areaEn: "OCHANOMIZU",
    areaKana: "おちゃのみず",
    address: "東京都千代田区神田駿河台4-1-1 ウエルトンビル",
    lat: 35.6993,          // おおよその位置
    lng: 139.7662,
    date: "2026-12-10",
    items: [
      { type: "drink", name: "キャラメルバニラカプチーノ（HOT）", kind: "カプチーノ", sweet: 0.6, caramel: 1.5, tag: "" }
    ],
    photo: "newyorkers-ochanomizu.jpg",
    instagram: "https://www.instagram.com/p/DgwrdlwCYB-/",
    comment: ""
  }
  ,
  {
    id: "atoz-omotesando",
    name: "A to Z cafe",
    short: "A to Z cafe",
    kana: "えーとぅぜっとかふぇ",
    area: "東京・表参道",
    areaEn: "OMOTESANDO",
    areaKana: "おもてさんどう",
    address: "東京都港区南青山5-8-3 equboビル 5F",
    lat: 35.6631,          // おおよその位置
    lng: 139.7129,
    date: "2026-12-11",
    items: [
      { type: "drink",  name: "キャラメルティー", kind: "ティー", sweet: 0, caramel: 2.0, tag: "ほんのり香るキャラメル" },
      { type: "sweets", name: "ベリーとチーズのキャラメルテリーヌ", kind: "テリーヌ", sweet: 0.3, caramel: 0.1, tag: "濃厚なめらか、ほろ苦キャラメルのコク" }
    ],
    photo: "atoz-omotesando.jpg",
    instagram: "https://www.instagram.com/p/Dg1t8_eEkHa/",
    comment: ""
  },
  {
    id: "gcha-shibuya",
    name: "G-CHA&Ba-CHA",
    short: "G-CHA&Ba-CHA",
    kana: "じーちゃばーちゃ",
    area: "東京・渋谷",
    areaEn: "SHIBUYA",
    areaKana: "しぶや",
    address: "東京都渋谷区渋谷1-12-24 707渋谷ビル 1F",
    lat: 35.6604,          // おおよその位置（宮益坂下・渋谷ボウルの隣）
    lng: 139.7037,
    date: "2026-12-11",
    items: [
      { type: "drink", name: "塩キャラメル抹茶ラテ(ICE)", kind: "ラテ", sweet: 1.2, caramel: 3.4, tag: "" },
      { type: "drink", name: "塩キャラメル抹茶ラテ(HOT)", kind: "ラテ", sweet: 2.1, caramel: 1.5, tag: "" }
    ],
    photo: "gcha-shibuya.jpg",
    instagram: "https://www.instagram.com/p/Dg69cjcEjmy/",
    comment: ""
  },
  {
    id: "madu-aoyama",
    name: "カフェ マディ 青山店",
    short: "カフェ マディ",
    kana: "かふぇ までぃ あおやまてん",
    area: "東京・表参道",
    areaEn: "OMOTESANDO",
    areaKana: "おもてさんどう",
    address: "東京都港区南青山5-8-1 1F",
    lat: 35.6628,          // おおよその位置（表参道駅B1出口から徒歩3分）
    lng: 139.7143,
    date: "2026-12-16",
    items: [
      { type: "sweets", name: "キャラメルサレ", kind: "クレープ", sweet: -1.8, caramel: 6.2, tag: "キャラメルソース・ナッツ・オレンジコンフィ" },
      { type: "drink", name: "キャラメルマキアート", kind: "マキアート", sweet: 3.8, caramel: 3.2, tag: "" }
    ],
    photo: "madu-aoyama.jpg",
    instagram: "https://www.instagram.com/p/DhAWPukkn3A/",
    comment: ""
  },
  {
    id: "csg-aoyama",
    name: "CSG BLUE CAFE AOYAMA",
    short: "CSG BLUE CAFE",
    kana: "しーえすじー ぶるー かふぇ あおやま",
    area: "東京・表参道",
    areaEn: "OMOTESANDO",
    areaKana: "おもてさんどう",
    address: "東京都港区南青山5-12-27 WISE512",
    lat: 35.6616,          // おおよその位置（表参道駅から約400m）
    lng: 139.7132,
    date: "2026-12-18",
    items: [
      { type: "sweets", name: "焦がしキャラメルのジェラート", kind: "アイス", sweet: -3.6, caramel: 8.8, tag: "甘さの中に、ほろ苦さも感じる奥深い１品" }
    ],
    photo: "csg-aoyama.jpg",
    instagram: "https://www.instagram.com/p/DhFSHWNEtke/",
    comment: ""
  },
  {
    id: "balloon-omotesando",
    name: "BALLOON Smile CREPE",
    short: "BALLOON Smile CREPE",
    kana: "ばるーんすまいるくれーぷ",
    area: "東京・表参道",
    areaEn: "OMOTESANDO",
    areaKana: "おもてさんどう",
    address: "東京都港区南青山5-8-3 equboビル 1F",
    lat: 35.6631,          // おおよその位置（カフェ マディ青山店の近く）
    lng: 139.7139,
    date: "2026-12-20",
    items: [
      { type: "sweets", name: "キャラメルバナナクリーム(クレープ)", kind: "クレープ", sweet: 4.0, caramel: 8.2, tag: "" },
      { type: "drink", name: "キャラメルクラウドラテ(HOT)", kind: "ラテ", sweet: 2.9, caramel: 7.7, tag: "" }
    ],
    photo: "balloon-omotesando.jpg",
    instagram: "https://www.instagram.com/p/DhKQkfyEj20/",
    comment: ""
  },
  {
    id: "crossing-shinjuku",
    name: "Shinjuku CROSSING cafe&dining",
    short: "Shinjuku CROSSING",
    kana: "しんじゅく くろっしんぐ かふぇあんどだいにんぐ",
    area: "東京・新宿",
    areaEn: "SHINJUKU",
    areaKana: "しんじゅく",
    address: "東京都渋谷区千駄ケ谷5-33-8 South Gate 新宿 1階",
    lat: 35.6862,          // おおよその位置（新宿駅南口の近く）
    lng: 139.7010,
    date: "2026-12-24",
    items: [
      { type: "drink", name: "キャラメルラテ(HOT･深煎り)", kind: "ラテ", sweet: -2.1, caramel: 1.2, tag: "" }
    ],
    photo: "crossing-shinjuku.jpg",
    instagram: "https://www.instagram.com/p/DhVA39XEqea/",
    comment: ""
  },
  {
    id: "cafe-caramel-kitakamakura",
    name: "かふぇ きゃらめる",
    short: "かふぇ きゃらめる",
    kana: "かふぇ きゃらめる",
    area: "神奈川・鎌倉",
    areaEn: "KAMAKURA",
    areaKana: "かまくら",
    address: "神奈川県鎌倉市山ノ内116 フォレスト北鎌倉 102",
    lat: 35.3372,          // おおよその位置（北鎌倉駅の近く）
    lng: 139.5466,
    date: "2026-12-26",
    items: [
      { type: "sweets", name: "プレーン [キャラメリゼ](ワッフル)", kind: "ワッフル", sweet: 0.9, caramel: 0.3, tag: "" },
      { type: "sweets", name: "生クリームキャラメルバナナ(ワッフル)", kind: "ワッフル", sweet: 1.1, caramel: 0.2, tag: "" }
    ],
    photo: "cafe-caramel-kitakamakura.jpg",
    instagram: "https://www.instagram.com/p/DhaMAevkhPR/",
    comment: ""
  }
];
