// ==========================================
// 1. 見分けがつく24色のカラーデータ（色相順に整理した24色）
// ==========================================
const colorResults = {
  // --- ピンク・ローズ系 ---
  babyPink: {
    key: "babyPink",
    name: "ベビーピンク",
    hex: "#F7C6D0",
    catchcopy: "可憐な優しさとピュアな感性で包む、愛されムード",
    personality: "素直で柔らかな雰囲気を持ち、小さな幸せを見つけるのが上手なタイプ。周りの人を自然と笑顔にする力があります。",
    strength: "純粋な感受性と、場の空気を和らげる優しさ。",
    keywords: ["可憐", "ピュア", "共感力"],
    partnerKey: "pistachio",
    partnerDesc: "春のように軽やかでフレッシュな空気を作れる心地よいペア。",
    luckyItem: "パールのヘアピン・ピーチ系のリップ"
  },
  rosePink: {
    key: "rosePink",
    name: "ローズピンク",
    hex: "#E5989B",
    catchcopy: "ほどよい甘さと芯のある上品さをあわせ持つ、愛され表現者",
    personality: "可愛らしさの中に大人っぽい落ち着きがあるタイプ。人とのつながりを大切にし、場の空気を温かく整える力を持っています。",
    strength: "周囲を明るくする親しみやすさと、センスの良さ。",
    keywords: ["上品な甘さ", "あたたかい", "表現力"],
    partnerKey: "sageGreen",
    partnerDesc: "お互いの心地よさを尊重し合い、穏やかに寄り添える関係。",
    luckyItem: "ローズ系のハンドクリーム・ミニミラー"
  },
  blush: {
    key: "blush",
    name: "ブラッシュ",
    hex: "#E8B4A2",
    catchcopy: "頬を染めたような血色感と温もりを持つ、気さくなおしゃれ派",
    personality: "人懐っこさとトレンドへの感度を兼ね備えたタイプ。気取りすぎない距離感で、誰とでも楽しく会話できます。",
    strength: "社交的な明るさと、自分らしいおしゃれを楽しむ力。",
    keywords: ["血色感", "気さく", "トレンド感"],
    partnerKey: "skyMist",
    partnerDesc: "温かみと開放感が合わさり、一緒にいると元気が出る関係。",
    luckyItem: "チークカラー・ゴールドの華奢なブレスレット"
  },
  mauveSoft: {
    key: "mauveSoft",
    name: "ソフトモーブ",
    hex: "#A88FA8",
    catchcopy: "気品と儚さのニュアンスをまとった、繊細な大人ムード",
    personality: "控えめでありながら印象に残る、落ち着いたニュアンスを持つタイプ。空気を読む力が高く、細やかな気配りができます。",
    strength: "細やかな気配りと、上品で落ち着いた存在感。",
    keywords: ["気品", "ニュアンス", "気配り"],
    partnerKey: "sandBeige",
    partnerDesc: "控えめで洗練された空気感が合う、穏やかなベストパートナー。",
    luckyItem: "くすみパープルのアイシャドウ・アンティーク調の小物"
  },

  // --- パープル・ラベンダー・イエロー系 ---
  lavender: {
    key: "lavender",
    name: "ラベンダー",
    hex: "#C8BFE7",
    catchcopy: "繊細なロマンと透明感をまとう、優しい夢想家",
    personality: "感受性が豊かで、美しいものや物語に心を動かされます。周囲を癒やす柔らかな空気感を持ち、自分だけの世界観を大切にしています。",
    strength: "相手の気持ちに寄り添う共感力と、細やかな美意識。",
    keywords: ["透明感", "感性豊か", "おだやか"],
    partnerKey: "butterYellow",
    partnerDesc: "お互いの優しさと明るさが響き合い、自然体でいられる相性。",
    luckyItem: "ガラスの香水瓶・シアーなハンカチ"
  },
  lilac: {
    key: "lilac",
    name: "ライラック",
    hex: "#B59AD9",
    catchcopy: "夕暮れのライラックのように幻想的で、独自の美意識を持つ人",
    personality: "繊細な感性と独創的な世界観を持ち、ふとした瞬間にハッとする言葉を紡ぐタイプ。静かな魅力があります。",
    strength: "独自の美意識と、心に残る繊細な表現力。",
    keywords: ["幻想的", "美意識", "独自の世界"],
    partnerKey: "cream",
    partnerDesc: "繊細な感性と柔らかな優しさが響き合う、心地よい関係。",
    luckyItem: "フローラルの香り・ライラック系の小物"
  },
  cream: {
    key: "cream",
    name: "クリーム",
    hex: "#FFF4CC",
    catchcopy: "光を含んだ生クリームのように、軽やかで柔らかな発想家",
    personality: "型にはまらない自由な発想を持ち、穏やかな笑顔で周囲を包むタイプ。気負わず自然体でいられる時間を大切にします。",
    strength: "柔軟な思考力と、肩の力を抜かせる穏やかさ。",
    keywords: ["やわらか", "自由な発想", "軽やか"],
    partnerKey: "lilac",
    partnerDesc: "優しい世界観と繊細な感性が重なり、心安らぐ関係。",
    luckyItem: "ホワイトティーの香り・白いマグカップ"
  },
  butterYellow: {
    key: "butterYellow",
    name: "バターイエロー",
    hex: "#F6E58D",
    catchcopy: "ひだまりのように明るく、軽やかな前向きさを運ぶ人",
    personality: "無邪気さと親しみやすさをあわせ持ち、周囲の気分をパッと明るくするムードメーカー。新しいことにも前向きに取り組めます。",
    strength: "ポジティブな発想力と、人と打ち解ける軽やかさ。",
    keywords: ["前向き", "ひだまり", "親しみやすい"],
    partnerKey: "lavender",
    partnerDesc: "明るいエネルギーと繊細な感性が支え合う、あたたかな関係。",
    luckyItem: "クリア素材のペンケース・シトラスの香り"
  },

  // --- コーラル・オレンジ系 ---
  coralSoft: {
    key: "coralSoft",
    name: "ソフトコーラル",
    hex: "#F28B72",
    catchcopy: "弾むような行動力と温かさで道をひらく、アクティブ派",
    personality: "好奇心が強く、やってみたいと思ったことへ軽やかに踏み出せるタイプ。行動力がありつつも、人への思いやりを忘れません。",
    strength: "思い切りのよい行動力と、周囲を元気づけるバイタリティ。",
    keywords: ["行動力", "あたたかい", "アクティブ"],
    partnerKey: "aquaMist",
    partnerDesc: "活発な動きと涼やかな冷静さがバランスよく噛み合う相性。",
    luckyItem: "スニーカー・オレンジのアロマ"
  },
  apricotSoft: {
    key: "apricotSoft",
    name: "アプリコット",
    hex: "#F5B887",
    catchcopy: "果実のようにみずみずしく、優しい距離感をつくる人",
    personality: "柔らかく親しみやすい雰囲気で、初対面でも緊張をほぐせるタイプ。相手の良さを自然と見つけて言葉にできます。",
    strength: "人柄の柔らかさと、場を和ませるコミュニケーション力。",
    keywords: ["みずみずしい", "やさしい", "親しみ"],
    partnerKey: "powderBlue",
    partnerDesc: "穏やかな安心感と爽やかさが響き合う、居心地のいい関係。",
    luckyItem: "焼き菓子のパッケージ・コットン素材の靴下"
  },
  terracottaSoft: {
    key: "terracottaSoft",
    name: "ソフトテラコッタ",
    hex: "#C97A5B",
    catchcopy: "素焼きの器のようなぬくもりと個性を放つ、表現力ある人",
    personality: "自分の好きやこだわりを大切にし、独自のセンスを形にできるタイプ。あたたかく芯のある存在感があります。",
    strength: "自分らしさを貫く芯の強さと、独創的なセンス。",
    keywords: ["ぬくもり", "個性", "芯がある"],
    partnerKey: "aquaMist",
    partnerDesc: "情熱的な温かさと涼やかな視点が刺激し合う相性。",
    luckyItem: "陶器の小皿・秋色ネイル"
  },
  caramelLatte: {
    key: "caramelLatte",
    name: "キャラメルラテ",
    hex: "#C69C72",
    catchcopy: "ほろ苦さと甘さのバランスが絶妙な、あたたかみある現実派",
    personality: "人懐っこさと現実的なしっかりさをあわせ持つタイプ。頼りになる一面と、お茶目な一面のギャップが魅力です。",
    strength: "現実を見る確かな目と、周囲をほっとさせる温かみ。",
    keywords: ["あたたかみ", "頼れる", "バランス"],
    partnerKey: "dustyBlue",
    partnerDesc: "温もりと静かな知性が調和し、長く信頼を築ける関係。",
    luckyItem: "カフェラテ・ブラウン系のスマホケース"
  },

  // --- ベージュ・ブラウン系 ---
  beige: {
    key: "beige",
    name: "ベージュ",
    hex: "#E6CCB2",
    catchcopy: "どんな空間にも自然に溶け込む、しなやかな安心感",
    personality: "飾らない自然体な魅力があり、一緒にいるとホッとできる存在です。極端な偏りを好まず、バランスの取れた判断ができます。",
    strength: "安定した安心感と、柔軟に対応できる適応力。",
    keywords: ["自然体", "安心感", "バランス感覚"],
    partnerKey: "dustyBlue",
    partnerDesc: "静かな落ち着きと客観性が噛み合い、無理なく心地よいペア。",
    luckyItem: "リネンのポーチ・木製トレイ"
  },
  sandBeige: {
    key: "sandBeige",
    name: "サンドベージュ",
    hex: "#D6C5A9",
    catchcopy: "砂浜の質感のように落ち着きと深みがある、大人ナチュラル派",
    personality: "派手さはないものの、確かな落ち着きと大人っぽさを漂わせるタイプ。自分の軸を持ちつつ、周りにも合わせられます。",
    strength: "落ち着いた佇まいと、物事を着実に進める堅実さ。",
    keywords: ["大人ナチュラル", "落ち着き", "堅実"],
    partnerKey: "mauveSoft",
    partnerDesc: "ニュアンスの感覚がぴったり合い、静かに語り合えるペア。",
    luckyItem: "キャンバス地のトートバッグ・無地のノート"
  },
  greige: {
    key: "greige",
    name: "グレージュ",
    hex: "#B8B2AA",
    catchcopy: "洗練された余白と冷静さを備えた、スマートな美学派",
    personality: "無駄をそぎ落としたシンプルさや、落ち着いた知性を好むタイプ。感情に流されにくく、物事を整理して進めるのが得意です。",
    strength: "冷静な判断力と、流行に左右されない審美眼。",
    keywords: ["洗練", "冷静", "ミニマル"],
    partnerKey: "apricotSoft",
    partnerDesc: "クールな知性に柔らかな温かみが加わり、ちょうどいいバランスに。",
    luckyItem: "シンプルなシルバーリング・レザーカードケース"
  },
  mocha: {
    key: "mocha",
    name: "モカ",
    hex: "#8D6E63",
    catchcopy: "深みのある落ち着きと大人びた魅力を秘めた、静かな実力者",
    personality: "言葉数は多くなくても、観察力と落ち着きで周囲を支えるタイプ。自分なりの基準をしっかり持っています。",
    strength: "深い観察力と、ぶれない自己管理力。",
    keywords: ["深み", "観察力", "大人っぽい"],
    partnerKey: "skyMist",
    partnerDesc: "落ち着いた深みと澄んだ軽やかさが心地よく釣り合う関係。",
    luckyItem: "ダークチョコレート・シックなポーチ"
  },

  // --- グリーン系 ---
  pistachio: {
    key: "pistachio",
    name: "ピスタチオ",
    hex: "#B5C99A",
    catchcopy: "爽やかな新芽のようにフレッシュで、軽やかに広がる感性",
    personality: "明るく爽やかな雰囲気を持ち、新しいアイデアや変化を前向きに楽しめるタイプ。重くなりすぎず軽快に動けます。",
    strength: "フレッシュな発想と、周囲を爽やかにする軽快さ。",
    keywords: ["フレッシュ", "軽快", "爽やか"],
    partnerKey: "babyPink",
    partnerDesc: "春らしい明るさと優しさが重なり、笑顔が増えるペア。",
    luckyItem: "ピスタチオスイーツ・グリーン系のアクセサリー"
  },
  mintDew: {
    key: "mintDew",
    name: "ミントデュー",
    hex: "#8FD3C8",
    catchcopy: "朝露のようにみずみずしく澄んだ、自由で軽やかな感性",
    personality: "風通しのよい性格で、自分のペースや心地よさを大切にできるタイプ。型にとらわれない爽やかさがあります。",
    strength: "風通しのよさと、気分をリフレッシュさせる爽快さ。",
    keywords: ["みずみずしい", "自由", "リフレッシュ"],
    partnerKey: "blush",
    partnerDesc: "爽やかな風と優しい温かさが溶け合う、心地よいバランス。",
    luckyItem: "ミントの香り・ガラスアクセサリー"
  },
  sageGreen: {
    key: "sageGreen",
    name: "セージグリーン",
    hex: "#9DB4A0",
    catchcopy: "丁寧な暮らしと心の余白を大切にする、穏やかな調和者",
    personality: "自分のペースや心地よいリズムを大切にするタイプ。自然体でありながら芯があり、周囲に安心感を与えます。",
    strength: "焦らず物事を見つめる落ち着きと、誠実な姿勢。",
    keywords: ["調和", "心地よさ", "丁寧な時間"],
    partnerKey: "rosePink",
    partnerDesc: "穏やかな空気感と華やかさが心地よく交わるベストパートナー。",
    luckyItem: "ハーブティー・観葉植物のミニ鉢"
  },
  oliveMist: {
    key: "oliveMist",
    name: "オリーブミスト",
    hex: "#7D8C6E",
    catchcopy: "霧に包まれたオリーブのように静かで深い、思慮深い人",
    personality: "じっくり考えてから動く慎重さと、落ち着いた品格を持つタイプ。急がず着実に信頼を積み重ねていきます。",
    strength: "思慮深さと、粘り強く物事に向き合う力。",
    keywords: ["思慮深い", "品格", "着実"],
    partnerKey: "lilac",
    partnerDesc: "静かな落ち着きと繊細な感性が響き合う、深い安心感ある関係。",
    luckyItem: "オリーブオイル・落ち着いたトーンの手帳"
  },

  // --- ブルー系 ---
  powderBlue: {
    key: "powderBlue",
    name: "パウダーブルー",
    hex: "#A9D0E5",
    catchcopy: "澄み切った空気のように涼やかで、誠実な知性派",
    personality: "清潔感と落ち着いた知性を感じさせるタイプ。約束やルールを大切にし、相手に対して誠実に向き合います。",
    strength: "誠実さと、物事を客観的に捉えるクリアな視点。",
    keywords: ["清潔感", "誠実", "クリア"],
    partnerKey: "apricotSoft",
    partnerDesc: "爽やかさと柔らかな温もりが調和し、お互いを高め合える相性。",
    luckyItem: "ガラスのタンブラー・青系のハンカチ"
  },
  skyMist: {
    key: "skyMist",
    name: "スカイミスト",
    hex: "#89C4E1",
    catchcopy: "薄曇りの空のように穏やかで広い、おおらかな見守り役",
    personality: "相手を急かさず受け止めるおおらかさを持つタイプ。広い視野で物事を見ることができ、周囲に安心感を与えます。",
    strength: "おおらかな包容力と、広い視野で全体を見る力。",
    keywords: ["おおらか", "包容力", "澄んだ空"],
    partnerKey: "blush",
    partnerDesc: "穏やかな広さと親しみやすい温かさが噛み合う相性。",
    luckyItem: "青空の写真・ライトブルーの小物"
  },
  aquaMist: {
    key: "aquaMist",
    name: "アクアミスト",
    hex: "#6EC6CA",
    catchcopy: "水面のきらめきのようにクリアで、直感と行動力が光る人",
    personality: "さっぱりとした潔さと、直感的に動くスピード感をあわせ持つタイプ。停滞した空気をスカッと変える力があります。",
    strength: "クリアな決断力と、停滞を動かす推進力。",
    keywords: ["クリア", "潔さ", "推進力"],
    partnerKey: "coralSoft",
    partnerDesc: "爽やかなスピード感と情熱的な温かさが刺激し合うペア。",
    luckyItem: "ミスト化粧水・クリアポーチ"
  },
  dustyBlue: {
    key: "dustyBlue",
    name: "ダスティブルー",
    hex: "#6F8FA8",
    catchcopy: "静かな海のように落ち着いた知性と深みを持つ、思索派",
    personality: "感情を丁寧に整えながら、自分の考えを深めていけるタイプ。落ち着きと知的な雰囲気が魅力です。",
    strength: "内省する力と、状況を冷静に見極める落ち着き。",
    keywords: ["思索的", "落ち着き", "知性"],
    partnerKey: "beige",
    partnerDesc: "静かな知性と自然体な優しさが寄り添う、心地よい関係。",
    luckyItem: "お気に入りの音楽・ブルー系のペン"
  }
};

// ==========================================
// 2. 10問の質問データ（24色に偏りなく振り分け）
// ==========================================
const questions = [
  {
    id: 1,
    text: "普段よく選ぶ服装の雰囲気に一番近いものは？",
    choices: [
      { key: "A", label: "やわらかいニットやシフォンなど、軽やかで優しい服", points: { lavender: 2, babyPink: 2, cream: 1 } },
      { key: "B", label: "シャツやスラックスなど、きれいめで整った服", points: { greige: 2, powderBlue: 2, dustyBlue: 1 } },
      { key: "C", label: "リラックスできるパーカーやオーバーサイズ服", points: { beige: 2, butterYellow: 2, mintDew: 1 } },
      { key: "D", label: "落ち着いた色味や素材感にこだわった大人っぽい服", points: { rosePink: 2, sageGreen: 2, mocha: 1 } }
    ]
  },
  {
    id: 2,
    text: "一年の中で、一番心がときめく季節はいつ？",
    choices: [
      { key: "A", label: "春 — 新しい始まりと花や芽吹きの季節", points: { babyPink: 2, pistachio: 2, blush: 1 } },
      { key: "B", label: "夏 — 太陽の光と風を感じる季節", points: { butterYellow: 2, aquaMist: 2, coralSoft: 1 } },
      { key: "C", label: "秋 — 空気や光が落ち着き、おしゃれが楽しくなる季節", points: { terracottaSoft: 2, caramelLatte: 2, sandBeige: 1 } },
      { key: "D", label: "冬 — 静けさや澄んだ空気、あたたかさが恋しい季節", points: { powderBlue: 2, lilac: 2, mauveSoft: 1 } }
    ]
  },
  {
    id: 3,
    text: "理想のお部屋の雰囲気はどんな空間？",
    choices: [
      { key: "A", label: "白やベージュを基調にした、日当たりのいいナチュラル空間", points: { beige: 2, cream: 2, apricotSoft: 1 } },
      { key: "B", label: "間接照明やキャンドルが映える、落ち着いたくつろぎ空間", points: { lavender: 2, mauveSoft: 2, mocha: 1 } },
      { key: "C", label: "観葉植物や木のぬくもりがある、穏やかなボタニカル空間", points: { sageGreen: 2, oliveMist: 2, pistachio: 1 } },
      { key: "D", label: "すっきり片付いていて、気分がスッと整うミニマル空間", points: { greige: 2, dustyBlue: 2, skyMist: 1 } }
    ]
  },
  {
    id: 4,
    text: "休日の理想の過ごし方は？",
    choices: [
      { key: "A", label: "お気に入りのカフェや雑貨屋さんをのんびり巡る", points: { rosePink: 2, caramelLatte: 2, blush: 1 } },
      { key: "B", label: "部屋で音楽を流したり、映画や本を見てゆっくり過ごす", points: { lilac: 2, dustyBlue: 2, sandBeige: 1 } },
      { key: "C", label: "公園や海沿いなど、外の空気を吸いに出かける", points: { skyMist: 2, mintDew: 2, butterYellow: 1 } },
      { key: "D", label: "気になっていた場所へ出かけたり、新しいことに挑戦する", points: { coralSoft: 2, apricotSoft: 2, aquaMist: 1 } }
    ]
  },
  {
    id: 5,
    text: "ファッションで特に意識しているポイントは？",
    choices: [
      { key: "A", label: "全体のトーンや色合わせの統一感", points: { greige: 2, sandBeige: 2, oliveMist: 1 } },
      { key: "B", label: "動くときのシルエットや軽やかさ", points: { powderBlue: 2, mintDew: 2, cream: 1 } },
      { key: "C", label: "甘すぎない、ほどよい可愛らしさや抜け感", points: { rosePink: 2, blush: 2, babyPink: 1 } },
      { key: "D", label: "自分らしさが伝わるさりげないアクセント", points: { apricotSoft: 2, terracottaSoft: 2, lilac: 1 } }
    ]
  },
  {
    id: 6,
    text: "周囲の人から、どんな印象を持たれたら嬉しい？",
    choices: [
      { key: "A", label: "一緒にいるとホッとする、優しくて穏やかな人", points: { cream: 2, sageGreen: 2, beige: 1 } },
      { key: "B", label: "センスがあって、自分らしい世界観を持っている人", points: { lavender: 2, lilac: 2, terracottaSoft: 1 } },
      { key: "C", label: "明るくて親しみやすく、場を和ませる人", points: { butterYellow: 2, coralSoft: 2, pistachio: 1 } },
      { key: "D", label: "落ち着いていて信頼できる、大人っぽい人", points: { dustyBlue: 2, mocha: 2, mauveSoft: 1 } }
    ]
  },
  {
    id: 7,
    text: "よく選ぶアクセサリーや小物の傾向は？",
    choices: [
      { key: "A", label: "パールや華奢なチェーンなど、上品で繊細なもの", points: { blush: 2, babyPink: 2, cream: 1 } },
      { key: "B", label: "シルバーやクリア素材など、涼しげで洗練されたもの", points: { aquaMist: 2, powderBlue: 2, greige: 1 } },
      { key: "C", label: "ゴールドや天然石・ウッドなど、温かみのあるもの", points: { caramelLatte: 2, terracottaSoft: 2, sandBeige: 1 } },
      { key: "D", label: "少し個性のある形や、ニュアンスカラーのもの", points: { lilac: 2, mauveSoft: 2, oliveMist: 1 } }
    ]
  },
  {
    id: 8,
    text: "一番心が落ち着く景色はどれ？",
    choices: [
      { key: "A", label: "夕暮れどきに、空がピンクや紫に染まるグラデーション", points: { mauveSoft: 2, rosePink: 2, lilac: 1 } },
      { key: "B", label: "朝の光が差し込む、静かで澄んだ風景", points: { skyMist: 2, cream: 2, mintDew: 1 } },
      { key: "C", label: "緑が豊かで、木漏れ日が揺れる風景", points: { pistachio: 2, oliveMist: 2, sageGreen: 1 } },
      { key: "D", label: "街の灯りがともり始めた、少し大人な夕景", points: { sandBeige: 2, mocha: 2, caramelLatte: 1 } }
    ]
  },
  {
    id: 9,
    text: "惹かれるカフェの雰囲気は？",
    choices: [
      { key: "A", label: "白や淡い木目中心の、韓国風でミニマルなカフェ", points: { beige: 2, greige: 2, powderBlue: 1 } },
      { key: "B", label: "焼き菓子やラテが似合う、あたたかみのあるカフェ", points: { caramelLatte: 2, apricotSoft: 2, blush: 1 } },
      { key: "C", label: "窓が大きくて開放感のある、明るいカフェ", points: { butterYellow: 2, mintDew: 2, skyMist: 1 } },
      { key: "D", label: "静かで少し隠れ家っぽい、落ち着けるカフェ", points: { oliveMist: 2, mocha: 2, lavender: 1 } }
    ]
  },
  {
    id: 10,
    text: "今、直感的に一番惹かれる色合いは？",
    choices: [
      { key: "A", label: "ふんわり優しい、ペール・パステル系", points: { babyPink: 2, powderBlue: 2, cream: 1 } },
      { key: "B", label: "おしゃれで落ち着きのある、くすみ・ニュアンス系", points: { sageGreen: 2, mauveSoft: 2, sandBeige: 1 } },
      { key: "C", label: "あたたかく親しみやすい、ベージュ・イエロー系", points: { beige: 2, butterYellow: 2, coralSoft: 1 } },
      { key: "D", label: "透明感や神秘さを感じる、ラベンダー・ブルー系", points: { lavender: 2, aquaMist: 2, dustyBlue: 1 } }
    ]
  }
];

// ==========================================
// 3. 状態管理・DOM要素
// ==========================================
let currentQuestionIndex = 0;
const userAnswers = new Array(questions.length).fill(null);
let latestResultKey = null;

const screens = {
  top: document.getElementById("top-screen"),
  question: document.getElementById("question-screen"),
  result: document.getElementById("result-screen"),
  game: document.getElementById("game-screen")
};

const startDiagBtn = document.getElementById("start-diag-btn");
const backBtn = document.getElementById("back-btn");
const nextBtn = document.getElementById("next-btn");
const tryAgainBtn = document.getElementById("try-again-btn");
const goGameBtn = document.getElementById("go-game-btn");
const backToTopBtn = document.getElementById("back-to-top-btn");

const questionCounterEl = document.getElementById("question-counter");
const progressPercentEl = document.getElementById("progress-percent");
const progressFillEl = document.getElementById("progress-fill");
const questionTextEl = document.getElementById("question-text");
const choicesListEl = document.getElementById("choices-list");

const resultSwatchBanner = document.getElementById("result-swatch-banner");
const resultColorName = document.getElementById("result-color-name");
const resultColorCode = document.getElementById("result-color-code");
const resultCatchcopy = document.getElementById("result-catchcopy");
const resultPersonality = document.getElementById("result-personality");
const resultStrength = document.getElementById("result-strength");
const resultKeywords = document.getElementById("result-keywords");
const resultPartnerDot = document.getElementById("result-partner-dot");
const resultPartnerName = document.getElementById("result-partner-name");
const resultPartnerDesc = document.getElementById("result-partner-desc");
const resultLuckyItem = document.getElementById("result-lucky-item");
const gameTeaserDesc = document.getElementById("game-teaser-desc");

const openPaletteBtn = document.getElementById("open-palette-btn");
const closePaletteBtn = document.getElementById("close-palette-btn");
const paletteModal = document.getElementById("palette-modal");
const paletteGrid = document.getElementById("palette-grid");

const gameThemeBadge = document.getElementById("game-theme-badge");
const gameTimerEl = document.getElementById("game-timer");
const gameScoreEl = document.getElementById("game-score");
const gameTapBtn = document.getElementById("game-tap-btn");
const gameResultBox = document.getElementById("game-result-box");
const gameFinalScoreEl = document.getElementById("game-final-score");
const gameStartBtn = document.getElementById("game-start-btn");
const gameRetryBtn = document.getElementById("game-retry-btn");

const GAME_DURATION = 60;
let timeLeft = GAME_DURATION;
let clickScore = 0;
let timerId = null;
let isGameRunning = false;

// ==========================================
// 4. 画面切り替え・進捗・質問描画
// ==========================================
function showScreen(screenName) {
  if (screenName !== "game") {
    resetGame();
  }

  Object.values(screens).forEach((section) => {
    if (section) {
      section.classList.remove("is-active");
    }
  });

  if (screens[screenName]) {
    screens[screenName].classList.add("is-active");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }
}

function updateProgress() {
  const total = questions.length;
  const currentNum = currentQuestionIndex + 1;
  const percent = Math.round((currentNum / total) * 100);

  questionCounterEl.textContent = `Q.${String(currentNum).padStart(2, "0")} / ${total}`;
  progressPercentEl.textContent = `${percent}%`;
  progressFillEl.style.width = `${percent}%`;
}

function renderQuestion() {
  const currentQ = questions[currentQuestionIndex];
  const savedChoiceIndex = userAnswers[currentQuestionIndex];

  updateProgress();
  questionTextEl.textContent = currentQ.text;
  choicesListEl.innerHTML = "";

  currentQ.choices.forEach((choice, choiceIndex) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "choice-btn";

    if (savedChoiceIndex === choiceIndex) {
      btn.classList.add("is-selected");
    }

    btn.innerHTML = `
      <span class="choice-key">${choice.key}</span>
      <span class="choice-label">${choice.label}</span>
    `;

    btn.addEventListener("click", () => {
      handleSelectChoice(choiceIndex);
    });

    choicesListEl.appendChild(btn);
  });

  backBtn.disabled = currentQuestionIndex === 0;
  backBtn.style.opacity = currentQuestionIndex === 0 ? "0.45" : "1";
  nextBtn.textContent =
    currentQuestionIndex === questions.length - 1 ? "FINISH" : "NEXT";
}

function handleSelectChoice(choiceIndex) {
  userAnswers[currentQuestionIndex] = choiceIndex;

  const allChoiceBtns = choicesListEl.querySelectorAll(".choice-btn");
  allChoiceBtns.forEach((btn, idx) => {
    btn.classList.toggle("is-selected", idx === choiceIndex);
  });
}

// ==========================================
// 5. ポイント集計・同点処理・結果＆ゲーム連動
// ==========================================
function isDarkHexColor(hex) {
  const clean = hex.replace("#", "");
  const r = parseInt(clean.substring(0, 2), 16);
  const g = parseInt(clean.substring(2, 4), 16);
  const b = parseInt(clean.substring(4, 6), 16);
  const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
  return luminance < 0.52;
}

function applyGameThemeColor(colorData) {
  if (!colorData) {
    gameThemeBadge.textContent = "THEME COLOR: DEFAULT PALETTE";
    gameTapBtn.style.background = "linear-gradient(145deg, var(--accent-rose), var(--accent-lavender))";
    gameTapBtn.style.color = "#24201E";
    return;
  }

  const textColor = isDarkHexColor(colorData.hex) ? "#FFFDF9" : "#24201E";
  gameThemeBadge.textContent = `THEME COLOR: ${colorData.name} (${colorData.hex})`;
  gameTapBtn.style.background = colorData.hex;
  gameTapBtn.style.color = textColor;
}

function calculateDiagnosisResult() {
  const scores = {};
  Object.keys(colorResults).forEach((colorKey) => {
    scores[colorKey] = 0;
  });

  userAnswers.forEach((choiceIndex, qIndex) => {
    if (choiceIndex === null) return;
    const selectedChoice = questions[qIndex].choices[choiceIndex];
    const pointsMap = selectedChoice.points;

    Object.entries(pointsMap).forEach(([colorKey, pts]) => {
      if (colorKey in scores) {
        scores[colorKey] += pts;
      }
    });
  });

  let maxScore = -Infinity;
  Object.values(scores).forEach((pts) => {
    if (pts > maxScore) {
      maxScore = pts;
    }
  });

  const topColorKeys = Object.keys(scores).filter(
    (colorKey) => scores[colorKey] === maxScore
  );

  const randomIndex = Math.floor(Math.random() * topColorKeys.length);
  const winningKey = topColorKeys[randomIndex];

  return colorResults[winningKey];
}

function renderResult(colorData) {
  const partnerData = colorResults[colorData.partnerKey];
  latestResultKey = colorData.key;

  resultSwatchBanner.style.backgroundColor = colorData.hex;
  resultSwatchBanner.style.color = isDarkHexColor(colorData.hex) ? "#FFFDF9" : "#24201E";
  resultColorName.textContent = colorData.name;
  resultColorCode.textContent = colorData.hex;
  resultCatchcopy.textContent = colorData.catchcopy;
  resultPersonality.textContent = colorData.personality;
  resultStrength.textContent = colorData.strength;

  resultKeywords.innerHTML = "";
  colorData.keywords.forEach((kw) => {
    const chip = document.createElement("span");
    chip.className = "keyword-chip";
    chip.textContent = `#${kw}`;
    resultKeywords.appendChild(chip);
  });

  if (partnerData) {
    resultPartnerDot.style.backgroundColor = partnerData.hex;
    resultPartnerName.textContent = partnerData.name;
  }
  resultPartnerDesc.textContent = colorData.partnerDesc;
  resultLuckyItem.textContent = colorData.luckyItem;

  // 診断結果の色をミニゲームにも反映
  applyGameThemeColor(colorData);
  gameTeaserDesc.textContent = `診断された「${colorData.name}」カラーのボタンで60秒クリックに挑戦できます！`;

  renderPaletteArchive();
}

// ==========================================
// 6. 24色カラー図鑑の自動生成
// ==========================================
function renderPaletteArchive() {
  paletteGrid.innerHTML = "";

  Object.values(colorResults).forEach((colorData, index) => {
    const isCurrent = colorData.key === latestResultKey;
    const card = document.createElement("article");
    card.className = isCurrent
      ? "palette-item-card is-current-result"
      : "palette-item-card";

    card.innerHTML = `
      ${isCurrent ? '<span class="palette-current-tag">YOUR COLOR</span>' : ""}
      <div class="palette-color-box" style="background-color: ${colorData.hex};"></div>
      <div class="palette-item-meta">
        <span class="palette-num">No.${String(index + 1).padStart(2, "0")}</span>
        <span class="palette-hex">${colorData.hex}</span>
      </div>
      <h3 class="palette-item-name">${colorData.name}</h3>
      <p class="palette-item-copy">${colorData.catchcopy}</p>
    `;

    card.addEventListener("click", () => {
      renderResult(colorData);
      paletteModal.hidden = true;
      showScreen("result");
    });

    paletteGrid.appendChild(card);
  });
}

// ==========================================
// 7. ミニゲーム「1 MINUTE CHALLENGE」
// ==========================================
function updateGameHud() {
  gameTimerEl.textContent = `${timeLeft}s`;
  gameScoreEl.textContent = String(clickScore);
}

function stopGameTimer() {
  if (timerId !== null) {
    clearInterval(timerId);
    timerId = null;
  }
}

function resetGame() {
  stopGameTimer();
  isGameRunning = false;
  timeLeft = GAME_DURATION;
  clickScore = 0;

  updateGameHud();
  gameTapBtn.disabled = true;
  gameStartBtn.disabled = false;
  gameResultBox.hidden = true;
  gameFinalScoreEl.textContent = "0 回";
}

function finishGame() {
  stopGameTimer();
  isGameRunning = false;
  gameTapBtn.disabled = true;
  gameStartBtn.disabled = false;

  gameFinalScoreEl.textContent = `${clickScore} 回`;
  gameResultBox.hidden = false;
}

function startGame() {
  resetGame();
  isGameRunning = true;
  gameTapBtn.disabled = false;
  gameStartBtn.disabled = true;

  timerId = setInterval(() => {
    timeLeft -= 1;
    updateGameHud();

    if (timeLeft <= 0) {
      timeLeft = 0;
      updateGameHud();
      finishGame();
    }
  }, 1000);
}

gameTapBtn.addEventListener("click", () => {
  if (!isGameRunning) return;
  clickScore += 1;
  gameScoreEl.textContent = String(clickScore);
});

gameStartBtn.addEventListener("click", startGame);

gameRetryBtn.addEventListener("click", () => {
  startGame();
});

// ==========================================
// 8. 診断・モーダルのイベント処理
// ==========================================
function startDiagnosis() {
  currentQuestionIndex = 0;
  userAnswers.fill(null);
  renderQuestion();
  showScreen("question");
}

startDiagBtn.addEventListener("click", startDiagnosis);

backBtn.addEventListener("click", () => {
  if (currentQuestionIndex > 0) {
    currentQuestionIndex -= 1;
    renderQuestion();
  }
});

nextBtn.addEventListener("click", () => {
  if (userAnswers[currentQuestionIndex] === null) {
    alert("選択肢を1つ選んでから進んでください。");
    return;
  }

  if (currentQuestionIndex < questions.length - 1) {
    currentQuestionIndex += 1;
    renderQuestion();
  } else {
    const finalColor = calculateDiagnosisResult();
    renderResult(finalColor);
    showScreen("result");
  }
});

tryAgainBtn.addEventListener("click", () => {
  startDiagnosis();
});

goGameBtn.addEventListener("click", () => {
  showScreen("game");
});

backToTopBtn.addEventListener("click", () => {
  showScreen("top");
});

openPaletteBtn.addEventListener("click", () => {
  renderPaletteArchive();
  paletteModal.hidden = false;
});

closePaletteBtn.addEventListener("click", () => {
  paletteModal.hidden = true;
});

paletteModal.addEventListener("click", (event) => {
  if (event.target === paletteModal) {
    paletteModal.hidden = true;
  }
});

// 初期描画
renderPaletteArchive();
applyGameThemeColor(null);
resetGame();
showScreen("top");