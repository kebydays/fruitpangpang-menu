/* =========================================================
   후르츠팡팡 QR 메뉴 데이터 — 메뉴·가격은 이 파일만 고치면 됩니다.
   ---------------------------------------------------------
   • price: 숫자(원). 예: 5000
   • soldOut: true → '품절' 표시 / hidden: true → 메뉴판에서 숨김
   • image: "images/파일명.webp" — 비워 두면 색상 라벨(color + label)로 표시
   • photos: 상세 화면에 추가로 보여줄 사진 목록(옆으로 넘겨 보기). 예: ["images/파일명.webp"]
   • group: 카테고리 안의 소분류(라인) id — 카테고리의 groups에 정의
   • filling: 모찌 속재료 태그 — redbean(팥앙금), yogurt(그릭요거트), choco(생초코)
   • allergens: sesame, almond, milk, soy, fish 중 해당 항목
   • detail: 제품 상세 설명(언어별). 비워 두면 표시되지 않음
   • 순서를 바꾸려면 { ... } 블록 순서를 바꾸면 됩니다.
   • 쉼표(,)와 따옴표(")를 지우지 않도록 주의하세요.
   ========================================================= */

window.MENU = {
  updated: "2026-12-15",

  // 매장 안내(결제수단·영업시간 등). 비워 두면 표시되지 않음
  notice: { ko: "", en: "", "zh-CN": "", "zh-TW": "", ja: "" },

  categories: [
    {
      id: "ksnack",
      name: { ko: "K-SNACK", en: "K-SNACK", "zh-CN": "K-SNACK", "zh-TW": "K-SNACK", ja: "K-SNACK" },
      sub: {
        ko: "한국 전통 과자",
        en: "Korean traditional snacks",
        "zh-CN": "韩国传统零食",
        "zh-TW": "韓國傳統零食",
        ja: "韓国の伝統菓子"
      }
    },
    {
      id: "yakgwa",
      name: { ko: "장인 약과", en: "Artisan Yakgwa", "zh-CN": "匠人药果", "zh-TW": "匠人藥果", ja: "職人ヤックァ" },
      sub: {
        ko: "꿀을 넣어 만든 한국 전통 과자",
        en: "Traditional Korean honey cookies",
        "zh-CN": "加入蜂蜜制作的韩国传统点心",
        "zh-TW": "加入蜂蜜製作的韓國傳統點心",
        ja: "はちみつを使った韓国の伝統菓子"
      }
    },
    {
      id: "gim",
      name: { ko: "김스낵", en: "Seaweed Snacks", "zh-CN": "海苔脆片", "zh-TW": "海苔脆片", ja: "のりスナック" },
      sub: {
        ko: "국산 김 두 장 사이에 재료를 넣어 튀기지 않고 구운 스낵",
        en: "Fillings sandwiched between two sheets of Korean seaweed, baked, not fried",
        "zh-CN": "两片韩国海苔夹入配料，非油炸烘烤而成",
        "zh-TW": "兩片韓國海苔夾入配料，非油炸烘烤而成",
        ja: "韓国産のり2枚で具材をはさみ、揚げずに焼き上げたスナック"
      },
      note: {
        ko: "모든 김스낵은 아몬드·참깨·우유·대두·어류를 취급하는 시설에서 제조됩니다.",
        en: "All seaweed snacks are made in a facility that handles almonds, sesame, milk, soy and fish.",
        "zh-CN": "所有海苔脆片均在处理杏仁、芝麻、牛奶、大豆、鱼类的工厂生产。",
        "zh-TW": "所有海苔脆片均在處理杏仁、芝麻、牛奶、大豆、魚類的工廠生產。",
        ja: "のりスナックはすべて、アーモンド・ごま・乳・大豆・魚を扱う工場で製造しています。"
      }
    },
    {
      id: "mochi",
      name: { ko: "생과일 모찌", en: "Fresh Fruit Mochi", "zh-CN": "鲜果麻糬", "zh-TW": "鮮果麻糬", ja: "生フルーツ大福" },
      sub: {
        ko: "쫀득한 모찌 속에 생과일을 넣고 팥앙금, 그릭요거트, 생초코로 맛을 더한 디저트",
        en: "Fresh fruit tucked into chewy mochi, paired with red bean paste, Greek yogurt or fresh chocolate",
        "zh-CN": "软糯麻糬包裹新鲜水果，搭配红豆沙、希腊酸奶或生巧克力",
        "zh-TW": "軟糯麻糬包裹新鮮水果，搭配紅豆沙、希臘優格或生巧克力",
        ja: "もちもちの皮で生フルーツを包み、あんこ・ギリシャヨーグルト・生チョコを合わせました"
      },
      groups: [
        { id: "fresh",
          name: { ko: "생과일", en: "Fresh Fruit", "zh-CN": "鲜果", "zh-TW": "鮮果", ja: "生フルーツ" },
          desc: { ko: "생과일을 팥앙금으로 감쌌어요", en: "Fresh fruit wrapped in sweet red bean paste", "zh-CN": "用红豆沙包裹新鲜水果", "zh-TW": "用紅豆沙包裹新鮮水果", ja: "生フルーツをあんこで包みました" } },
        { id: "yogurt",
          name: { ko: "요거트", en: "Yogurt", "zh-CN": "酸奶", "zh-TW": "優格", ja: "ヨーグルト" },
          desc: { ko: "무가당 그릭요거트가 들어갔어요", en: "Filled with unsweetened Greek yogurt", "zh-CN": "加入无糖希腊酸奶", "zh-TW": "加入無糖希臘優格", ja: "無糖ギリシャヨーグルト入り" } },
        { id: "choco",
          name: { ko: "생초코", en: "Fresh Chocolate", "zh-CN": "生巧克力", "zh-TW": "生巧克力", ja: "生チョコ" },
          desc: { ko: "저당 파베 생초코가 들어갔어요", en: "Filled with low-sugar pavé chocolate", "zh-CN": "加入低糖生巧克力（Pavé）", "zh-TW": "加入低糖生巧克力（Pavé）", ja: "低糖のパヴェ生チョコ入り" } }
      ]
    }
  ],

  items: [
    /* ───────── K-SNACK ───────── */
    {
      id: "injeolmi", category: "ksnack", price: 5000, base: "rice",
      image: "images/injeolmi_photo.webp", photos: ["images/injeolmi.webp"],
      name: { ko: "구운 인절미", en: "Baked Injeolmi", "zh-CN": "烤黄豆粉米饼", "zh-TW": "烤黃豆粉米餅", ja: "焼きインジョルミ" },
      desc: {
        ko: "콩고물, 한국 쌀과자",
        en: "Roasted Soybean Powder, Korean Rice",
        "zh-CN": "烤黄豆粉，韩国米饼",
        "zh-TW": "烤黃豆粉，韓國米餅",
        ja: "きな粉、韓国のお米のお菓子"
      }
    },
    {
      id: "onion", category: "ksnack", price: 5000, base: "potato",
      image: "images/onion_photo.webp", photos: ["images/onion.webp"],
      name: { ko: "양파", en: "Onion Snack", "zh-CN": "洋葱味零食", "zh-TW": "洋蔥味零食", ja: "オニオンスナック" },
      desc: {
        ko: "풍부한 한국 양파맛, 짭짤한",
        en: "Rich Korean Onion, Salty",
        "zh-CN": "浓郁韩国洋葱味，咸香",
        "zh-TW": "濃郁韓國洋蔥味，鹹香",
        ja: "濃厚な韓国オニオン味、塩味"
      }
    },
    {
      id: "popcorn", category: "ksnack", price: 5000, base: "corn",
      image: "images/popcorn_photo.webp", photos: ["images/popcorn.webp"],
      name: { ko: "팝콘 강냉이", en: "Korean Popped Corn", "zh-CN": "韩式爆米花", "zh-TW": "韓式爆米花", ja: "韓国式ポップコーン" },
      desc: {
        ko: "부드러운, 달콤한, 한국식 팝콘",
        en: "Soft, Sweet, Korean-Style Popcorn",
        "zh-CN": "松软香甜的韩式爆米花",
        "zh-TW": "鬆軟香甜的韓式爆米花",
        ja: "やわらかく甘い、韓国風ポップコーン"
      }
    },
    {
      id: "artichoke", category: "ksnack", price: 5000, base: "potato",
      image: "images/artichoke_photo.webp", photos: ["images/artichoke.webp"],
      name: { ko: "돼지감자 스틱", en: "Jerusalem Artichoke Snack", "zh-CN": "菊芋脆条", "zh-TW": "菊芋脆條", ja: "菊芋スティック" },
      desc: {
        ko: "고소한, 짭짤한, 바삭한 스틱",
        en: "Nutty, Salty, Crispy Sticks",
        "zh-CN": "香脆咸香的脆条",
        "zh-TW": "香脆鹹香的脆條",
        ja: "香ばしく塩味のサクサクスティック"
      }
    },
    {
      id: "cherry", category: "ksnack", price: 5000, base: "cornstarch",
      image: "images/cherry_photo.webp", photos: ["images/cherry.webp"],
      name: { ko: "앵두", en: "Nanking Cherry Snack", "zh-CN": "山樱桃味膨化零食", "zh-TW": "山櫻桃味膨化零食", ja: "ユスラウメスナック" },
      desc: {
        ko: "새콤달콤한, 바삭한, 푹신한",
        en: "Sweet & Tangy, Crispy, Airy",
        "zh-CN": "酸甜、酥脆、轻盈",
        "zh-TW": "酸甜、酥脆、輕盈",
        ja: "甘酸っぱく、サクッと軽い"
      }
    },
    {
      id: "forsythia", category: "ksnack", price: 5000, base: "cornstarch",
      image: "images/forsythia_photo.webp", photos: ["images/forsythia.webp"],
      name: { ko: "개나리", en: "Forsythia Corn Snack", "zh-CN": "连翘玉米脆", "zh-TW": "連翹玉米脆", ja: "レンギョウ コーンスナック" },
      desc: {
        ko: "푹신한, 부드러운, 담백한",
        en: "Airy, Soft, Mild",
        "zh-CN": "蓬松、柔软、清淡",
        "zh-TW": "蓬鬆、柔軟、清淡",
        ja: "ふんわり、やわらか、あっさり"
      }
    },
    {
      id: "chammatcorn", category: "ksnack", price: 5000, base: "cornstarch",
      image: "images/chammatcorn.webp",
      name: { ko: "참맛콘", en: "Choco Caramel Corn", "zh-CN": "巧克力焦糖玉米脆", "zh-TW": "巧克力焦糖玉米脆", ja: "チョコキャラメルコーン" },
      desc: {
        ko: "카라멜, 달콤한, 고소한",
        en: "Caramel, Sweet, Nutty",
        "zh-CN": "焦糖、香甜、浓香",
        "zh-TW": "焦糖、香甜、濃香",
        ja: "キャラメル、甘くて香ばしい"
      }
    },
    {
      id: "puffs", category: "ksnack", price: 5000, base: "rice",
      image: "images/puffs_photo.webp", photos: ["images/puffs.webp"],
      name: { ko: "자색고구마 뻥튀기", en: "Purple Sweet Potato Puffs", "zh-CN": "紫薯爆米饼", "zh-TW": "紫薯爆米餅", ja: "紫芋ポン菓子" },
      desc: {
        ko: "한국식, 바삭한 뻥튀기",
        en: "Korean-Style, Crispy Puffed Rice Snack",
        "zh-CN": "韩式酥脆膨化米饼",
        "zh-TW": "韓式酥脆膨化米餅",
        ja: "韓国式のサクサクお米ポン菓子"
      }
    },

    /* ───────── 장인 약과 ───────── */
    {
      id: "yakgwa-artisan", category: "yakgwa", price: 0, color: "#8A5426", label: "장인약과",
      image: "images/yakgwa_artisan_photo.webp",
      name: { ko: "장인약과", en: "Artisan Yakgwa", "zh-CN": "匠人药果", "zh-TW": "匠人藥果", ja: "職人ヤックァ" },
      desc: {
        ko: "꿀을 머금은 정통 약과",
        en: "Classic yakgwa soaked in honey syrup",
        "zh-CN": "浸满蜂蜜糖浆的经典药果",
        "zh-TW": "浸滿蜂蜜糖漿的經典藥果",
        ja: "はちみつシロップがしみた定番ヤックァ"
      }
    },
    {
      id: "yakgwa-triangle", category: "yakgwa", price: 0, color: "#A4652C", label: "세모약과",
      image: "images/yakgwa_triangle_photo.webp",
      name: { ko: "세모약과", en: "Triangle Yakgwa", "zh-CN": "三角药果", "zh-TW": "三角藥果", ja: "三角ヤックァ" },
      desc: {
        ko: "세모 모양 약과",
        en: "Triangle-shaped yakgwa",
        "zh-CN": "三角形的药果",
        "zh-TW": "三角形的藥果",
        ja: "三角形のヤックァ"
      }
    },
    {
      id: "yakgwa-pieces", category: "yakgwa", price: 0, color: "#6B3F1D", label: "파지약과",
      image: "images/yakgwa_pieces.webp",
      name: { ko: "파지약과", en: "Yakgwa Pieces", "zh-CN": "药果碎块", "zh-TW": "藥果碎塊", ja: "切れ端ヤックァ" },
      desc: {
        ko: "모양은 제각각, 맛은 그대로인 조각 약과",
        en: "Irregular pieces with the same yakgwa taste",
        "zh-CN": "形状不一，味道不变的药果碎块",
        "zh-TW": "形狀不一，味道不變的藥果碎塊",
        ja: "形は不ぞろい、味はそのままの切れ端"
      }
    },

    /* ───────── 김스낵 (MAROCHIP 제품기술서 기준, 1봉 20g) ───────── */
    {
      id: "gim-almond", category: "gim", price: 0, size: "20g",
      image: "images/gim_almond_detail.webp", photos: ["images/gim_almond.webp"], allergens: ["almond", "sesame"],
      name: { ko: "아몬드 김스낵", en: "Almond Seaweed Snack", "zh-CN": "杏仁海苔脆", "zh-TW": "杏仁海苔脆", ja: "アーモンドのりスナック" },
      desc: {
        ko: "고소한 아몬드가 가득, 은은하게 달콤한 맛",
        en: "Packed with nutty almonds, gently sweet",
        "zh-CN": "满满香脆杏仁，淡淡的甜味",
        "zh-TW": "滿滿香脆杏仁，淡淡的甜味",
        ja: "アーモンドたっぷり、ほんのり甘い"
      },
      detail: {
        ko: "속재료의 절반 가까이(약 48%)가 아몬드예요. 흑설탕과 참깨가 더해져 고소하면서 은은하게 달콤하고, 바삭한 김과 잘 어울려요.",
        en: "Almonds make up nearly half (about 48%) of the filling. Brown sugar and sesame add a nutty, gently sweet taste that goes well with the crispy seaweed.",
        "zh-CN": "杏仁约占内馅的一半（约48%）。加入黑糖和芝麻，香浓中带着淡淡甜味，与酥脆海苔非常搭配。",
        "zh-TW": "杏仁約佔內餡的一半（約48%）。加入黑糖和芝麻，香濃中帶著淡淡甜味，與酥脆海苔非常搭配。",
        ja: "具材の半分近く（約48%）がアーモンドです。黒糖とごまを合わせ、香ばしくほんのり甘い味わいが、パリッとしたのりによく合います。"
      }
    },
    {
      id: "gim-wasabi", category: "gim", price: 0, size: "20g",
      image: "images/gim_wasabi_detail.webp", photos: ["images/gim_wasabi.webp"], allergens: ["sesame"],
      name: { ko: "참깨 와사비 김스낵", en: "Sesame Wasabi Seaweed Snack", "zh-CN": "芝麻芥末海苔脆", "zh-TW": "芝麻芥末海苔脆", ja: "ごまわさびのりスナック" },
      desc: {
        ko: "고소한 참깨 뒤로 와사비가 톡 쏘는 맛",
        en: "Nutty sesame with a wasabi kick at the finish",
        "zh-CN": "芝麻香浓，尾韵带芥末的微呛",
        "zh-TW": "芝麻香濃，尾韻帶芥末的微嗆",
        ja: "香ばしいごまの後に、わさびがツンと"
      },
      detail: {
        ko: "참깨가 약 35% 들어가 고소하고, 와사비 시즈닝이 끝맛에 알싸한 포인트를 더해요.",
        en: "About 35% sesame gives a rich nutty flavor, and wasabi seasoning adds a sharp kick at the finish.",
        "zh-CN": "芝麻约占35%，口感香浓；芥末调味在尾韵增添一丝呛辣。",
        "zh-TW": "芝麻約佔35%，口感香濃；芥末調味在尾韻增添一絲嗆辣。",
        ja: "ごまが約35%入って香ばしく、わさびシーズニングが後味にピリッとしたアクセントを加えます。"
      }
    },
    {
      id: "gim-grain", category: "gim", price: 0, size: "20g",
      image: "images/gim_grain_detail.webp", photos: ["images/gim_grain.webp"], allergens: [],
      name: { ko: "통곡물 김스낵", en: "Whole Grain Seaweed Snack", "zh-CN": "全谷物海苔脆", "zh-TW": "全穀物海苔脆", ja: "雑穀のりスナック" },
      desc: {
        ko: "현미·수수·흑미의 구수하고 담백한 맛",
        en: "Toasty, mild flavor of brown rice, sorghum and black rice",
        "zh-CN": "糙米、高粱、黑米的醇香清淡",
        "zh-TW": "糙米、高粱、黑米的醇香清淡",
        ja: "玄米・もろこし・黒米の香ばしく素朴な味"
      },
      detail: {
        ko: "현미·수수·흑미 세 가지 곡물이 들어가 구수하고, 곡물이 섞여 식감도 다채로워요. 기름에 튀기지 않아 담백해요.",
        en: "Three grains (brown rice, sorghum and black rice) give a toasty flavor and a varied texture. Baked, not fried, so it tastes light.",
        "zh-CN": "加入糙米、高粱、黑米三种谷物，香气醇厚，口感丰富。非油炸，味道清爽。",
        "zh-TW": "加入糙米、高粱、黑米三種穀物，香氣醇厚，口感豐富。非油炸，味道清爽。",
        ja: "玄米・もろこし・黒米の3種の穀物で香ばしく、食感もさまざま。揚げていないので、あっさりしています。"
      }
    },
    {
      id: "gim-coconut", category: "gim", price: 0, size: "20g",
      image: "images/gim_coconut_detail.webp", photos: ["images/gim_coconut.webp"], allergens: [],
      name: { ko: "코코넛 김스낵", en: "Coconut Seaweed Snack", "zh-CN": "椰子海苔脆", "zh-TW": "椰子海苔脆", ja: "ココナッツのりスナック" },
      desc: {
        ko: "구운 코코넛의 달콤하고 고소한 맛",
        en: "Sweet and nutty toasted coconut",
        "zh-CN": "烤椰子的香甜浓郁",
        "zh-TW": "烤椰子的香甜濃郁",
        ja: "ローストココナッツの甘く香ばしい味"
      },
      detail: {
        ko: "구운 코코넛이 속재료의 절반 이상(약 52%)이라 달콤하고 고소한 코코넛 향이 진해요.",
        en: "Toasted coconut makes up over half (about 52%) of the filling, for a rich, sweet and nutty coconut flavor.",
        "zh-CN": "烤椰子占内馅一半以上（约52%），椰香香甜浓郁。",
        "zh-TW": "烤椰子佔內餡一半以上（約52%），椰香香甜濃郁。",
        ja: "ローストココナッツが具材の半分以上（約52%）。甘く香ばしいココナッツの香りがしっかり感じられます。"
      }
    },
    {
      id: "gim-cheese", category: "gim", price: 0, size: "20g",
      image: "images/gim_cheese_detail.webp", photos: ["images/gim_cheese.webp"], allergens: ["milk", "soy"],
      name: { ko: "치즈 김스낵", en: "Cheese Seaweed Snack", "zh-CN": "芝士海苔脆", "zh-TW": "起司海苔脆", ja: "チーズのりスナック" },
      desc: {
        ko: "진한 치즈 풍미와 김의 감칠맛",
        en: "Rich cheese flavor with savory seaweed",
        "zh-CN": "浓郁芝士与海苔的鲜味",
        "zh-TW": "濃郁起司與海苔的鮮味",
        ja: "濃厚なチーズとのりのうま味"
      },
      detail: {
        ko: "치즈 분말이 속재료의 절반 이상(약 52%)이라 치즈 맛이 진하고, 김의 감칠맛과 어우러져요.",
        en: "Cheese powder makes up over half (about 52%) of the filling, so the cheese flavor is rich and blends with the savory seaweed.",
        "zh-CN": "芝士粉占内馅一半以上（约52%），芝士味浓郁，与海苔的鲜味相得益彰。",
        "zh-TW": "起司粉佔內餡一半以上（約52%），起司味濃郁，與海苔的鮮味相得益彰。",
        ja: "チーズパウダーが具材の半分以上（約52%）。濃厚なチーズ味が、のりのうま味とよく合います。"
      }
    },
    {
      id: "gim-anchovy", category: "gim", price: 0, size: "20g",
      image: "images/gim_anchovy_detail.webp", photos: ["images/gim_anchovy.webp"], allergens: ["fish", "sesame"],
      name: { ko: "멸치 김스낵", en: "Anchovy Seaweed Snack", "zh-CN": "鳀鱼海苔脆", "zh-TW": "鯷魚海苔脆", ja: "いりこのりスナック" },
      desc: {
        ko: "멸치 감칠맛에 참깨가 고소한 짭조름한 맛",
        en: "Savory, salty anchovy with nutty sesame",
        "zh-CN": "鳀鱼鲜咸，芝麻香浓",
        "zh-TW": "鯷魚鮮鹹，芝麻香濃",
        ja: "いりこのうま味とごまの香ばしさ、塩気のある味"
      },
      detail: {
        ko: "멸치(약 30%)와 참깨(약 13%)가 들어가 감칠맛과 고소함이 함께 나요. 6종 중 가장 짭조름하고, 단백질도 가장 많아요(1봉 10g).",
        en: "Anchovy (about 30%) and sesame (about 13%) bring savory and nutty notes together. The saltiest of the six, with the most protein (10 g per bag).",
        "zh-CN": "加入鳀鱼（约30%）和芝麻（约13%），鲜味与香气兼具。六款中咸味最重，蛋白质也最多（每袋10克）。",
        "zh-TW": "加入鯷魚（約30%）和芝麻（約13%），鮮味與香氣兼具。六款中鹹味最重，蛋白質也最多（每袋10克）。",
        ja: "いりこ（約30%）とごま（約13%）で、うま味と香ばしさを一緒に楽しめます。6種の中でいちばん塩気があり、たんぱく質も最多（1袋10g）。"
      }
    },

    /* ───────── 생과일 모찌 · 생과일 ───────── */
    {
      id: "mochi-fresh-strawberry", category: "mochi", group: "fresh", filling: "redbean", price: 4500, color: "#D6455A", label: "딸기",
      image: "images/mochi_fresh_strawberry.webp",
      name: { ko: "생딸기 모찌", en: "Fresh Strawberry Mochi", "zh-CN": "鲜草莓麻糬", "zh-TW": "鮮草莓麻糬", ja: "生いちご大福" },
      desc: { ko: "생딸기를 팥앙금으로 감싼 모찌", en: "Fresh strawberry wrapped in red bean paste", "zh-CN": "红豆沙包裹新鲜草莓", "zh-TW": "紅豆沙包裹新鮮草莓", ja: "生いちごをあんこで包みました" }
    },
    {
      id: "mochi-fresh-tangerine", category: "mochi", group: "fresh", filling: "redbean", price: 4000, color: "#EE8420", label: "통귤",
      image: "images/mochi_fresh_tangerine.webp",
      name: { ko: "통귤 모찌", en: "Whole Tangerine Mochi", "zh-CN": "整颗橘子麻糬", "zh-TW": "整顆橘子麻糬", ja: "まるごとみかん大福" },
      desc: { ko: "귤 한 알을 통째로 팥앙금으로 감싼 모찌", en: "A whole tangerine wrapped in red bean paste", "zh-CN": "红豆沙包裹整颗橘子", "zh-TW": "紅豆沙包裹整顆橘子", ja: "みかんを丸ごとあんこで包みました" }
    },
    {
      id: "mochi-fresh-shine", category: "mochi", group: "fresh", filling: "redbean", price: 4500, color: "#7FA632", label: "샤인머스캣",
      image: "images/mochi_fresh_shine.webp",
      name: { ko: "샤인머스캣 모찌", en: "Shine Muscat Mochi", "zh-CN": "阳光玫瑰葡萄麻糬", "zh-TW": "陽光玫瑰葡萄麻糬", ja: "シャインマスカット大福" },
      desc: { ko: "샤인머스캣을 팥앙금으로 감싼 모찌", en: "Shine Muscat grapes wrapped in red bean paste", "zh-CN": "红豆沙包裹阳光玫瑰葡萄", "zh-TW": "紅豆沙包裹陽光玫瑰葡萄", ja: "シャインマスカットをあんこで包みました" }
    },

    /* ───────── 생과일 모찌 · 요거트 ───────── */
    {
      id: "mochi-yogurt-strawberry", category: "mochi", group: "yogurt", filling: "yogurt", price: 6000, color: "#E07A8B", label: "딸기",
      image: "images/mochi_yogurt_strawberry.webp",
      name: { ko: "생딸기 요거트 모찌", en: "Fresh Strawberry Yogurt Mochi", "zh-CN": "鲜草莓酸奶麻糬", "zh-TW": "鮮草莓優格麻糬", ja: "生いちごヨーグルト大福" },
      desc: { ko: "생딸기와 무가당 그릭요거트", en: "Fresh strawberry with unsweetened Greek yogurt", "zh-CN": "鲜草莓搭配无糖希腊酸奶", "zh-TW": "鮮草莓搭配無糖希臘優格", ja: "生いちごと無糖ギリシャヨーグルト" }
    },
    {
      id: "mochi-yogurt-shine", category: "mochi", group: "yogurt", filling: "yogurt", price: 6000, color: "#9BB956", label: "샤인",
      image: "images/mochi_yogurt_shine.webp",
      name: { ko: "샤인머스캣 요거트 모찌", en: "Shine Muscat Yogurt Mochi", "zh-CN": "阳光玫瑰葡萄酸奶麻糬", "zh-TW": "陽光玫瑰葡萄優格麻糬", ja: "シャインマスカットヨーグルト大福" },
      desc: { ko: "샤인머스캣과 무가당 그릭요거트", en: "Shine Muscat with unsweetened Greek yogurt", "zh-CN": "阳光玫瑰葡萄搭配无糖希腊酸奶", "zh-TW": "陽光玫瑰葡萄搭配無糖希臘優格", ja: "シャインマスカットと無糖ギリシャヨーグルト" }
    },
    {
      id: "mochi-yogurt-tangerine", category: "mochi", group: "yogurt", filling: "yogurt", price: 5500, color: "#F09A45", label: "귤",
      image: "images/mochi_yogurt_tangerine.webp",
      name: { ko: "귤 요거트 모찌", en: "Tangerine Yogurt Mochi", "zh-CN": "橘子酸奶麻糬", "zh-TW": "橘子優格麻糬", ja: "みかんヨーグルト大福" },
      desc: { ko: "귤과 무가당 그릭요거트", en: "Tangerine with unsweetened Greek yogurt", "zh-CN": "橘子搭配无糖希腊酸奶", "zh-TW": "橘子搭配無糖希臘優格", ja: "みかんと無糖ギリシャヨーグルト" }
    },
    {
      id: "mochi-yogurt-blueberry", category: "mochi", group: "yogurt", filling: "yogurt", price: 6000, color: "#4E5CA6", label: "블루베리",
      image: "images/mochi_yogurt_blueberry.webp",
      name: { ko: "블루베리 요거트 모찌", en: "Blueberry Yogurt Mochi", "zh-CN": "蓝莓酸奶麻糬", "zh-TW": "藍莓優格麻糬", ja: "ブルーベリーヨーグルト大福" },
      desc: { ko: "블루베리와 무가당 그릭요거트", en: "Blueberry with unsweetened Greek yogurt", "zh-CN": "蓝莓搭配无糖希腊酸奶", "zh-TW": "藍莓搭配無糖希臘優格", ja: "ブルーベリーと無糖ギリシャヨーグルト" }
    },

    /* ───────── 생과일 모찌 · 생초코 ───────── */
    {
      id: "mochi-choco-strawberry", category: "mochi", group: "choco", filling: "choco", price: 6000, color: "#7A3B2E", label: "딸기",
      image: "images/mochi_choco_strawberry.webp",
      name: { ko: "생초코 딸기 모찌", en: "Chocolate Strawberry Mochi", "zh-CN": "生巧克力草莓麻糬", "zh-TW": "生巧克力草莓麻糬", ja: "生チョコいちご大福" },
      desc: { ko: "딸기와 저당 파베 생초코", en: "Strawberry with low-sugar pavé chocolate", "zh-CN": "草莓搭配低糖生巧克力", "zh-TW": "草莓搭配低糖生巧克力", ja: "いちごと低糖パヴェ生チョコ" }
    },
    {
      id: "mochi-choco-tangerine", category: "mochi", group: "choco", filling: "choco", price: 5500, color: "#6E3A1E", label: "통귤",
      image: "images/mochi_choco_tangerine.webp",
      name: { ko: "생초코 통귤 모찌", en: "Chocolate Whole Tangerine Mochi", "zh-CN": "生巧克力整颗橘子麻糬", "zh-TW": "生巧克力整顆橘子麻糬", ja: "生チョコまるごとみかん大福" },
      desc: { ko: "통귤과 저당 파베 생초코", en: "Whole tangerine with low-sugar pavé chocolate", "zh-CN": "整颗橘子搭配低糖生巧克力", "zh-TW": "整顆橘子搭配低糖生巧克力", ja: "まるごとみかんと低糖パヴェ生チョコ" }
    },
    {
      id: "mochi-choco", category: "mochi", group: "choco", filling: "choco", price: 6000, color: "#4A2A1C", label: "생초코",
      image: "images/mochi_choco.webp",
      name: { ko: "생초코 모찌", en: "Fresh Chocolate Mochi", "zh-CN": "生巧克力麻糬", "zh-TW": "生巧克力麻糬", ja: "生チョコ大福" },
      desc: { ko: "저당 파베 생초코를 가득 채운 모찌", en: "Filled with low-sugar pavé chocolate", "zh-CN": "满满的低糖生巧克力", "zh-TW": "滿滿的低糖生巧克力", ja: "低糖パヴェ生チョコがたっぷり" }
    }
  ]
};
