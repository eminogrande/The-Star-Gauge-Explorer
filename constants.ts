// The full text block provided, converted into a single string for parsing
const RAW_TEXT = `
琴清流楚激弦商秦曲发声悲摧藏音和咏思惟空堂心忧增慕怀惨伤仁
芳廊东步阶西游王姿淑窈窕伯邵南周风兴自后妃荒经离所怀叹嗟智
兰休桃林阴翳桑怀归思广河女卫郑楚樊厉节中闱淫遐旷路伤中情怀
润翔飞燕巢双鸠土迤逶路遐志咏歌长叹不能奋飞妄清帏房君无家德
茂流泉情水激扬眷颀其人硕兴齐商双发歌我衮衣想华饰容朗镜明圣
熙长君思悲好仇旧蕤葳桀翠荣曜流华观冶容为谁感英曜珠光纷葩虞
阳愁叹发容摧伤乡悲情我感伤情征宫羽同声相追所多思感谁为荣唐
春方殊离仁君荣身苦惟艰生患多殷忧缠情将如何钦苍穹誓终笃志贞
墙禽心滨均深身加怀忧是婴藻文繁虎龙宁自感思岑形荧城荣明庭妙
面伯改汉物日我兼思何漫漫荣曜华雕旗孜孜伤情幽未犹倾苟难闱显
殊在者之品润乎愁苦艰是丁丽壮观饰容侧君在时岩在炎在不受乱华
意诚惑步育浸集悴我生何冤充颜曜绣衣梦想劳形峻慎盛戒义消作重
感故昵飘施愆殃少章时桑诗端无终始诗仁颜贞寒嵯深兴后姬源人荣
故遗亲飘生思愆精徽盛翳风比平始璇情贤丧物岁峨虑渐孽班祸谗章
新旧闻离天罪辜神恨昭感兴作苏心玑明别改知识深微至嬖女因奸臣
霜废远微地积何遐微业孟鹿丽氏诗图显行华终凋渊察大赵婕所佞贤
冰故离隔德怨因幽元倾宣鸣辞理兴义怨士容始松重远伐氏妤恃凶惟
齐君殊乔贵其备旷悼思伤怀日往感年衰念是旧愆涯祸用飞辞恣害圣
洁子我木平根尝远叹永感悲思忧远劳情谁为独居经在昭燕辇极我配
志惟同谁均难苦离戚戚情哀慕岁殊叹时贱女怀叹网防青实汉骄忠英
清新衾阴匀寻辛凤知我者谁世异浮奇倾鄙贱何如罗萌青生成盈贞皇
纯贞志一专所当麟沙流颓逝异浮沉华英翳曜潜阳林西昭景薄榆桑伦
望微精感通明神龙驰若然倏逝惟时年殊白日西移光滋愚谗漫顽凶匹
谁云浮寄身轻飞昭亏不盈无倏必盛有衰无日不陂流蒙谦退休孝慈离
思辉光饬粲殊文德离忠体一违心意志殊愤激何施电疑危远家和雍飘
想群离散妾孤遗怀仪容仰俯荣华丽饰身将与谁为逝容节敦贞淑思浮
怀悲哀声殊乖分圣赀何情忧感惟哀志节上通神祗推持所贞记自恭江
所春伤应翔雁归皇辞成者作体下遗葑菲采者无差生从是敬孝为基湘
亲刚柔有女为贱人房幽处己悯微身长路悲旷感生民梁山殊塞隔河津
`.replace(/\n/g, '').trim();

// Convert into 29x29 matrix
export const GRID_SIZE = 29;
export const CHAR_GRID: string[][] = [];

for (let i = 0; i < GRID_SIZE; i++) {
  const row = RAW_TEXT.slice(i * GRID_SIZE, (i + 1) * GRID_SIZE).split('');
  CHAR_GRID.push(row);
}

// Helper to determine color zones based on historical Five Elements layout
// Colors updated to be warmer, matching the antique silk aesthetic
export const getCellColor = (row: number, col: number): string => {
  const center = 14;
  
  // Center Heart (Yellow/Earth)
  if (row === center && col === center) return 'text-[#7a2e2e] font-bold bg-[#decb9a]'; 
  if (row >= center - 3 && row <= center + 3 && col >= center - 3 && col <= center + 3) {
      if ((row === center - 3 || row === center + 3) || (col === center - 3 || col === center + 3)) {
          // Inner border of the center block
          return 'text-[#5c4033] bg-[#d1c09b]';
      }
  }

  // Outer Ring (Red/Fire)
  if (row === 0 || row === GRID_SIZE - 1 || col === 0 || col === GRID_SIZE - 1) {
    return 'text-[#9c3a3a] bg-[#e6d8bc]'; // Warm Cinnabar red text
  }

  // Top Right (Purple/Wood)
  if (row < 13 && col > 15) return 'text-[#6d504b] bg-[#d9d0be]'; 

  // Top Left (Blue/Green/Water)
  if (row < 13 && col < 13) return 'text-[#4a6b70] bg-[#ced6cf]'; 

  // Bottom Left
  if (row > 15 && col < 13) return 'text-[#5a5078] bg-[#d1d1d9]'; 
  
  // Bottom Right
  if (row > 15 && col > 15) return 'text-[#8f5a3c] bg-[#decab2]'; 

  return 'text-[#45423b]'; // Dark brownish charcoal
};

export type LangKey = "English" | "Spanish" | "French" | "Japanese" | "German" | "Korean" | "Modern Chinese" | "Swahili";

export const UI_TRANSLATIONS: Record<LangKey, any> = {
  "English": {
    title: "Explore the Star Gauge Palindrome by Su Hui",
    exploreHeader: "璇璣圖 (Xuanji Tu)",
    subtitle: "The Star Gauge Explorer",
    readingPath: "Reading Path",
    scholarNote: "Scholar's Note",
    loading: "Consulting the AI scholar...",
    scroll: "Scroll for more",
    randomBtn: "✨ Random Surprise Discovery ✨",
    buttons: {
      h_lr: "Horiz (L→R)", h_rl: "Horiz (R←L)",
      v_tb: "Vert (T↓B)", v_bt: "Vert (B↑T)",
      d_main: "Diag (↘)", d_rev: "Diag (↖)",
      ad_main: "Anti-D (↙)", ad_rev: "Anti-D (↗)",
      ring_cw: "Ring (CW)", ring_ccw: "Ring (CCW)",
      spiral_out: "Spiral (Out)", spiral_in: "Spiral (In)"
    },
    showcase: {
      title: "Infinite Possibilities",
      desc: "The Star Gauge is not just one poem. It is thousands. Every direction yields a coherent rhyme.",
      btn: "Generate New Batch",
      load: "Load & Translate",
      quote: "Read it forward. Read it backward. Read it horizontally, vertically, diagonally..."
    },
    emptyState: "Select a reading method above to extract a poem."
  },
  "Spanish": {
    title: "Explora el Palíndromo del Mapa Estelar de Su Hui",
    exploreHeader: "璇璣圖 (Xuanji Tu)",
    subtitle: "Explorador del Mapa Estelar",
    readingPath: "Ruta de Lectura",
    scholarNote: "Nota del Erudito",
    loading: "Consultando al erudito de IA...",
    scroll: "Desplazar para más",
    randomBtn: "✨ Descubrimiento Sorpresa ✨",
    buttons: {
      h_lr: "Horiz (I→D)", h_rl: "Horiz (D←I)",
      v_tb: "Vert (A↓B)", v_bt: "Vert (B↑A)",
      d_main: "Diag (↘)", d_rev: "Diag (↖)",
      ad_main: "Anti-D (↙)", ad_rev: "Anti-D (↗)",
      ring_cw: "Anillo (Hor)", ring_ccw: "Anillo (Anti)",
      spiral_out: "Espiral (Sal)", spiral_in: "Espiral (Ent)"
    },
    showcase: {
      title: "Posibilidades Infinitas",
      desc: "El Mapa Estelar no es solo un poema. Son miles. Cada dirección produce una rima coherente.",
      btn: "Generar Nuevo Lote",
      load: "Cargar y Traducir",
      quote: "Léelo hacia adelante. Léelo hacia atrás. Léelo horizontalmente, verticalmente..."
    },
    emptyState: "Seleccione un método de lectura arriba para extraer un poema."
  },
  "French": {
    title: "Explorez le Palindrome de la Jauge Stellaire de Su Hui",
    exploreHeader: "璇璣圖 (Xuanji Tu)",
    subtitle: "L'Explorateur de la Jauge Stellaire",
    readingPath: "Chemin de Lecture",
    scholarNote: "Note de l'Érudit",
    loading: "Consultation de l'IA...",
    scroll: "Faire défiler",
    randomBtn: "✨ Découverte Surprise ✨",
    buttons: {
      h_lr: "Horiz (G→D)", h_rl: "Horiz (D←G)",
      v_tb: "Vert (H↓B)", v_bt: "Vert (B↑H)",
      d_main: "Diag (↘)", d_rev: "Diag (↖)",
      ad_main: "Anti-D (↙)", ad_rev: "Anti-D (↗)",
      ring_cw: "Anneau (Hor)", ring_ccw: "Anneau (Anti)",
      spiral_out: "Spirale (Sort)", spiral_in: "Spirale (Ent)"
    },
    showcase: {
      title: "Possibilités Infinies",
      desc: "La Jauge Stellaire n'est pas qu'un seul poème. C'est des milliers. Chaque direction est cohérente.",
      btn: "Générer Nouveau Lot",
      load: "Charger et Traduire",
      quote: "Lisez-le à l'endroit. Lisez-le à l'envers. Horizontalement, verticalement..."
    },
    emptyState: "Sélectionnez une méthode de lecture ci-dessus pour extraire un poème."
  },
  "Japanese": {
    title: "蘇蕙の璇璣図（スターゲージ）回文を探索する",
    exploreHeader: "璇璣圖 (Xuanji Tu)",
    subtitle: "璇璣図エクスプローラー",
    readingPath: "読み方",
    scholarNote: "学者の注釈",
    loading: "AI学者が解釈中...",
    scroll: "スクロールして詳細を見る",
    randomBtn: "✨ ランダム発見 ✨",
    buttons: {
      h_lr: "横 (左→右)", h_rl: "横 (右←左)",
      v_tb: "縦 (上↓下)", v_bt: "縦 (下↑上)",
      d_main: "対角 (↘)", d_rev: "対角 (↖)",
      ad_main: "逆対角 (↙)", ad_rev: "逆対角 (↗)",
      ring_cw: "円環 (時計)", ring_ccw: "円環 (反時計)",
      spiral_out: "螺旋 (外へ)", spiral_in: "螺旋 (内へ)"
    },
    showcase: {
      title: "無限の可能性",
      desc: "璇璣図は一つの詩ではありません。数千の詩です。あらゆる方向で韻を踏んでいます。",
      btn: "新しいバッチを生成",
      load: "読み込みと翻訳",
      quote: "順方向に読む。逆方向に読む。横に、縦に、斜めに..."
    },
    emptyState: "上の読み方を選択して詩を抽出してください。"
  },
  "German": {
    title: "Entdecken Sie das Sternenkarte-Palindrom von Su Hui",
    exploreHeader: "璇璣圖 (Xuanji Tu)",
    subtitle: "Der Sternenkarte-Entdecker",
    readingPath: "Leseweg",
    scholarNote: "Anmerkung des Gelehrten",
    loading: "Konsultiere die KI...",
    scroll: "Scrollen für mehr",
    randomBtn: "✨ Zufällige Entdeckung ✨",
    buttons: {
      h_lr: "Horiz (L→R)", h_rl: "Horiz (R←L)",
      v_tb: "Vert (O↓U)", v_bt: "Vert (U↑O)",
      d_main: "Diag (↘)", d_rev: "Diag (↖)",
      ad_main: "Anti-D (↙)", ad_rev: "Anti-D (↗)",
      ring_cw: "Ring (Uhr)", ring_ccw: "Ring (Gegen)",
      spiral_out: "Spirale (Aus)", spiral_in: "Spirale (Ein)"
    },
    showcase: {
      title: "Unendliche Möglichkeiten",
      desc: "Die Sternenkarte ist nicht nur ein Gedicht. Es sind Tausende.",
      btn: "Neue Charge",
      load: "Laden & Übersetzen",
      quote: "Lies es vorwärts. Lies es rückwärts. Horizontal, vertikal..."
    },
    emptyState: "Wählen Sie oben eine Lesemethode aus."
  },
  "Korean": {
    title: "소혜의 선기도(Star Gauge) 회문 탐험",
    exploreHeader: "璇璣圖 (Xuanji Tu)",
    subtitle: "선기도 탐험기",
    readingPath: "읽기 경로",
    scholarNote: "학자의 주석",
    loading: "AI 학자가 분석 중...",
    scroll: "더 보기 위해 스크롤",
    randomBtn: "✨ 무작위 발견 ✨",
    buttons: {
      h_lr: "수평 (좌→우)", h_rl: "수평 (우←좌)",
      v_tb: "수직 (상↓하)", v_bt: "수직 (하↑상)",
      d_main: "대각 (↘)", d_rev: "대각 (↖)",
      ad_main: "역대각 (↙)", ad_rev: "역대각 (↗)",
      ring_cw: "원형 (시계)", ring_ccw: "원형 (반시계)",
      spiral_out: "나선 (밖으로)", spiral_in: "나선 (안으로)"
    },
    showcase: {
      title: "무한한 가능성",
      desc: "선기도는 단순한 시가 아닙니다. 수천 개의 시가 담겨 있습니다.",
      btn: "새로운 배치 생성",
      load: "로드 및 번역",
      quote: "정방향으로 읽기. 역방향으로 읽기. 가로로, 세로로..."
    },
    emptyState: "위에서 읽기 방식을 선택하여 시를 추출하세요."
  },
  "Modern Chinese": {
    title: "探索苏蕙的璇玑图（回文诗）",
    exploreHeader: "璇璣圖 (Xuanji Tu)",
    subtitle: "璇玑图探索器",
    readingPath: "阅读路径",
    scholarNote: "学者注疏",
    loading: "AI 正在解读...",
    scroll: "滑动查看更多",
    randomBtn: "✨ 随机探索 ✨",
    buttons: {
      h_lr: "横读 (左→右)", h_rl: "横读 (右←左)",
      v_tb: "纵读 (上↓下)", v_bt: "纵读 (下↑上)",
      d_main: "斜读 (↘)", d_rev: "斜读 (↖)",
      ad_main: "反斜 (↙)", ad_rev: "反斜 (↗)",
      ring_cw: "环读 (顺时针)", ring_ccw: "环读 (逆时针)",
      spiral_out: "由中向外", spiral_in: "由外向中"
    },
    showcase: {
      title: "无穷无尽",
      desc: "璇玑图不止一首诗，而是成千上万首。四面八方皆成文章。",
      btn: "换一批",
      load: "加载并翻译",
      quote: "顺读、逆读、横读、纵读、斜读……"
    },
    emptyState: "请在上放选择一种阅读方式以提取诗句。"
  },
  "Swahili": {
    title: "Gundua Kipimo cha Nyota na Palindrome ya Su Hui",
    exploreHeader: "璇璣圖 (Xuanji Tu)",
    subtitle: "Mvumbuzi wa Kipimo cha Nyota",
    readingPath: "Njia ya Kusoma",
    scholarNote: "Maelezo ya Msomi",
    loading: "Inashauriana na AI...",
    scroll: "Sogeza kwa zaidi",
    randomBtn: "✨ Ugunduzi wa Kushangaza ✨",
    buttons: {
      h_lr: "Mlalo (Kush→Kul)", h_rl: "Mlalo (Kul→Kush)",
      v_tb: "Wima (Juu↓Chini)", v_bt: "Wima (Chini↑Juu)",
      d_main: "Pau (↘)", d_rev: "Pau (↖)",
      ad_main: "Pau-Kinyume (↙)", ad_rev: "Pau-Kinyume (↗)",
      ring_cw: "Duara (Saa)", ring_ccw: "Duara (Kinyume)",
      spiral_out: "Hozini (Nje)", spiral_in: "Hozini (Ndani)"
    },
    showcase: {
      title: "Uwezekano Usio na Mwisho",
      desc: "Kipimo cha Nyota sio shairi moja tu. Ni maelfu. Kila mwelekeo unatoa wimbo unaoeleweka.",
      btn: "Tengeneza Kundi Mpya",
      load: "Pakia na Tafsiri",
      quote: "Isome mbele. Isome nyuma. Isome kwa mlalo, wima..."
    },
    emptyState: "Chagua njia ya kusoma hapo juu ili kutoa shairi."
  }
};

export const STORY_TRANSLATIONS: Record<LangKey, any> = {
  // ... (previous story translations remain, no changes needed to the story text itself)
  "English": {
    source: "This app was inspired by the post from Arnaud Bertrand on X",
    intro: "This strange square 👇 is undoubtedly the most extraordinary work of literature in human history. Yet, unfortunately, barely anyone in the West has ever heard of it.",
    suhui: "There was this woman poet in 4th century China called **Su Hui (蘇蕙)**, a child genius who had reportedly mastered Chinese characters by age 3.",
    heartbreak: "At 21 years old, heartbroken by her husband who left her for another woman, she decided to encode her feelings in a structure so intricate, so beautiful, so intellectually staggering that it still baffles scholars to this day.",
    xuanji: "Came to be known as the **Xuanji Tu (璇璣圖)** - the \"Star Gauge\" or \"Map of the Armillary Sphere\" - it's a 29 by 29 grid of 841 characters that can produce over 4,000 different poems.",
    directions: "Read it forward. Read it backward. Read it horizontally, vertically, diagonally. Read it spiraling outward from the center. Read it in circles around the outer edge. Each path through the grid produces a different poem - all of them coherent, all of them beautiful, all of them rhyming, all of them expressing variations on the same themes of longing, betrayal, regret, and undying love.",
    stats: "The outer ring of 112 characters forms a single circular poem - believed to be both the first and longest of its kind ever written. The interior grid produces 2,848 different four-line poems of seven characters each. In addition, there are hundreds of other smaller and longer poems, depending on the reading method.",
    heart: "At the center a single character she left implied but unwritten: **心** (xin) - \"heart.\" Later copyists would add it explicitly, but in Su Hui's original the meaning was even more beautiful: 4,000 poems, all orbiting the space where her heart used to be.",
    example1: "Reading Examples",
    ex_intro1: "Take for instance the outer red grid of the Star Gauge. Starting from the top right corner and reading down, you get this seven-character quatrain:",
    ex_trans1: "The rough translation in English is: \"The benevolent and wise cherish virtue, like the sage-kings Yao and Shun, With steadfast will I swear to the heavens above, What I revere and feel - how could it be wanton or dissolute? My heart's sorrow grows, longing brings only grief.\"",
    ex_intro2: "Now read it from the bottom to the top and you get this entirely different seven-character quatrain:",
    ex_trans2: "And the meaning is just as beautiful and coherent: \"Grief and sorrow, longing fills my worried heart, Wanton and dissolute fantasies - is that what you revere? I swear to the heavens my constancy is true, May we embody the sage-kings' virtue, wisdom, and benevolence.\"",
    many_more: "That's just 2 poems out of the over 4,000 you can construct from the Xuanji Tu!",
    sign: "At the very center of the grid, the 8 red characters wrapped around the central heart, she \"signed\" her poem with a hidden message:",
    sign_text1: "\"The poem-picture of the Armillary Sphere, by Su of Shiping.\"",
    sign_text2: "\"Su's poem-picture - the Armillary Sphere begins in peace.\"",
    history_title: "Historical Obsession",
    history1: "Many scholars, and even emperors, throughout Chinese history have been completely obsessed by Su Hui's puzzle.",
    history2: "For instance, in the Ming dynasty, a scholar named **Kang Wanmin (康萬民)** devoted his entire life to the poems, ending up documenting twelve different reading methods - forward, backward, diagonal, radiating, corner-to-corner, spiraling - and extracting 4,206 poems.",
    history3: "Empress Wu Zetian herself, the legendary woman emperor of the Tang dynasty, wrote a preface to the Xuanji Tu around 692 CE.",
    complexity_title: "Complexity Beyond Poetry",
    complexity_intro: "Incredibly, there's even far more complexity to the Xuanji Tu than just the poems:",
    comp1: "The name **璇玑 (Xuanji)** - Armillary Sphere - is astronomical in meaning and the way the poems can be read mirrors the way celestial bodies orbit around a fixed center. It's a model of the heavens.",
    comp2: "Her original work, with the characters woven on silk brocade, was in five colors (red, black, blue/green, purple, and yellow) which correspond to the **Five Elements (五行)** - the foundational Chinese philosophical system that explains how the universe operates.",
    comp3: "It's also of course deeply mathematical with this 29 x 29 perfect square grid, with sub-squares, lines and rectangles, and a structure which allows for symmetrical reading patterns in all directions.",
    comp4: "Last but not least, the content of the poems themselves contain multiple registers. On top of expressing her personal grief and longing for her husband, it's also filled with accusations against the concubine (Zhao Yangtai) he left her for.",
    summary: "So the Star Gauge is simultaneously:",
    list1: "✨ A love letter (expressing personal longing)",
    list2: "⚖️ A legal brief (arguing her case against her rival)",
    list3: "🌌 A cosmological model (structured like the heavens)",
    list4: "☯️ A Five Element diagram (encoding the fundamental structure of the world)",
    list5: "📐 A mathematical construction with perfect symmetry",
    conclusion: "And yet, for all this complexity, we should not forget this was all ultimately in service of the simplest human message imaginable: a 21-year-old woman asking the love of her life \"come back to me\".",
    happy_ending: "Her husband did, eventually. According to what empress Wu Zetian herself wrote in her preface to the Xuanji Tu, when he received Su's brocade he was so \"moved by its supreme beauty\" that he sent away his concubine and returned to his wife. As the story goes, they lived together until old age.",
    final_line: "The heart at the center was filled after all."
  },
  "Spanish": {
    source: "Esta aplicación se inspiró en la publicación de Arnaud Bertrand en X",
    intro: "Este extraño cuadrado 👇 es sin duda la obra literaria más extraordinaria de la historia humana. Sin embargo, lamentablemente, casi nadie en Occidente ha oído hablar de él.",
    suhui: "Hubo una mujer poeta en la China del siglo IV llamada **Su Hui (蘇蕙)**, una niña genio que, según se dice, dominaba los caracteres chinos a los 3 años.",
    heartbreak: "A los 21 años, desconsolada porque su esposo la dejó por otra mujer, decidió codificar sus sentimientos en una estructura tan intrincada, tan hermosa, tan intelectualmente asombrosa que todavía desconcierta a los estudiosos hasta el día de hoy.",
    xuanji: "Llegó a conocerse como el **Xuanji Tu (璇璣圖)**, el \"Calibre Estelar\" o \"Mapa de la Esfera Armilar\". Es una cuadrícula de 29 por 29 de 841 caracteres que puede producir más de 4,000 poemas diferentes.",
    directions: "Léelo hacia adelante. Léelo hacia atrás. Léelo horizontalmente, verticalmente, diagonalmente. Léelo en espiral desde el centro hacia afuera. Léelo en círculos alrededor del borde exterior. Cada camino a través de la cuadrícula produce un poema diferente: todos coherentes, todos hermosos, todos rimando.",
    stats: "El anillo exterior de 112 caracteres forma un solo poema circular, que se cree que es el primero y el más largo de su tipo jamás escrito. La cuadrícula interior produce 2,848 poemas diferentes de cuatro líneas.",
    heart: "En el centro, un solo carácter que dejó implícito pero no escrito: **心** (xin) - \"corazón\". Más tarde, los copistas lo agregarían explícitamente, pero en el original de Su Hui el significado era aún más hermoso: 4,000 poemas orbitando el espacio donde solía estar su corazón.",
    example1: "Ejemplos de Lectura",
    ex_intro1: "Tome por ejemplo la cuadrícula roja exterior del Calibre Estelar. Empezando desde la esquina superior derecha y leyendo hacia abajo, obtienes esta cuarteta:",
    ex_trans1: "La traducción aproximada es: \"El benevolente y sabio aprecia la virtud, como los reyes sabios Yao y Shun. Con voluntad firme juro a los cielos, Lo que venero y siento - ¿cómo podría ser lascivo? El dolor de mi corazón crece, el anhelo solo trae dolor.\"",
    ex_intro2: "Ahora léelo de abajo hacia arriba y obtendrás esta cuarteta completamente diferente:",
    ex_trans2: "Y el significado es igual de hermoso y coherente: \"Dolor y pena, el anhelo llena mi corazón preocupado, Fantasías lascivas y disolutas - ¿es eso lo que veneras? Juro a los cielos que mi constancia es verdadera.\"",
    many_more: "¡Esos son solo 2 poemas de los más de 4,000 que puedes construir desde el Xuanji Tu!",
    sign: "En el centro mismo de la cuadrícula, los 8 caracteres rojos envueltos alrededor del corazón central, ella \"firmó\" su poema con un mensaje oculto:",
    sign_text1: "\"La imagen-poema de la Esfera Armilar, por Su de Shiping.\"",
    sign_text2: "\"La imagen-poema de Su: la Esfera Armilar comienza en paz.\"",
    history_title: "Obsesión Histórica",
    history1: "Muchos eruditos, e incluso emperadores, a lo largo de la historia de China han estado completamente obsesionados por el rompecabezas de Su Hui.",
    history2: "Por ejemplo, en la dinastía Ming, un erudito llamado **Kang Wanmin** dedicó toda su vida a los poemas, documentando doce métodos de lectura diferentes y extrayendo 4,206 poemas.",
    history3: "La propia emperatriz Wu Zetian, la legendaria mujer emperador de la dinastía Tang, escribió un prefacio al Xuanji Tu alrededor del año 692 d.C.",
    complexity_title: "Complejidad más allá de la poesía",
    complexity_intro: "Increíblemente, hay mucha más complejidad en el Xuanji Tu que solo los poemas:",
    comp1: "El nombre **璇玑 (Xuanji)** (Esfera Armilar) tiene un significado astronómico y la forma en que se pueden leer los poemas refleja la forma en que los cuerpos celestes orbitan alrededor de un centro fijo.",
    comp2: "Su trabajo original, con los caracteres tejidos en brocado de seda, estaba en cinco colores que corresponden a los **Cinco Elementos (五行)**.",
    comp3: "También es profundamente matemático con esta cuadrícula perfecta de 29 x 29.",
    comp4: "Por último, pero no menos importante, el contenido de los poemas contiene múltiples registros: carta de amor, acusación legal y reflexión política.",
    summary: "Entonces, el Calibre Estelar es simultáneamente:",
    list1: "✨ Una carta de amor (expresando anhelo personal)",
    list2: "⚖️ Un escrito legal (argumentando su caso contra su rival)",
    list3: "🌌 Un modelo cosmológico (estructurado como los cielos)",
    list4: "☯️ Un diagrama de los Cinco Elementos",
    list5: "📐 Una construcción matemática con perfecta simetría",
    conclusion: "Y, sin embargo, a pesar de toda esta complejidad, todo esto estaba en última instancia al servicio del mensaje humano más simple imaginable: \"vuelve a mí\".",
    happy_ending: "Su esposo lo hizo, eventualmente. Según la emperatriz Wu Zetian, cuando recibió el brocado de Su estaba tan \"conmovido por su belleza suprema\" que despidió a su concubina y regresó con su esposa.",
    final_line: "El corazón en el centro se llenó después de todo."
  },
  "French": {
    source: "Cette application a été inspirée par le post d'Arnaud Bertrand sur X",
    intro: "Cet étrange carré 👇 est sans doute l'œuvre littéraire la plus extraordinaire de l'histoire humaine. Pourtant, malheureusement, presque personne en Occident n'en a jamais entendu parler.",
    suhui: "Il y avait cette femme poète en Chine au 4ème siècle appelée **Su Hui (蘇蕙)**, une enfant prodige qui aurait maîtrisé les caractères chinois à l'âge de 3 ans.",
    heartbreak: "À 21 ans, le cœur brisé par son mari qui l'a quittée pour une autre femme, elle a décidé d'encoder ses sentiments dans une structure si complexe, si belle, si intellectuellement stupéfiante qu'elle déroute encore les érudits à ce jour.",
    xuanji: "Connu sous le nom de **Xuanji Tu (璇璣圖)** - la \"Jauge Stellaire\" - c'est une grille de 29 par 29 de 841 caractères qui peut produire plus de 4 000 poèmes différents.",
    directions: "Lisez-le en avant. Lisez-le en arrière. Lisez-le horizontalement, verticalement, en diagonale. Lisez-le en spirale vers l'extérieur. Chaque chemin à travers la grille produit un poème différent - tous cohérents, tous beaux, tous rimés.",
    stats: "L'anneau extérieur de 112 caractères forme un seul poème circulaire. La grille intérieure produit 2 848 poèmes différents de quatre lignes.",
    heart: "Au centre, un seul caractère qu'elle a laissé implicite mais non écrit : **心** (xin) - \"cœur\". Plus tard, les copistes l'ajouteraient explicitement, mais dans l'original de Su Hui, la signification était encore plus belle : 4 000 poèmes orbitant autour de l'espace où se trouvait son cœur.",
    example1: "Exemples de lecture",
    ex_intro1: "Prenez par exemple la grille rouge extérieure. En commençant par le coin supérieur droit et en lisant vers le bas, vous obtenez ce quatrain :",
    ex_trans1: "La traduction approximative est : \"Le bienveillant et sage chérit la vertu, comme les rois-sages Yao et Shun. Avec une volonté inébranlable, je jure aux cieux, Ce que je vénère et ressens - comment cela pourrait-il être dissolu ? Le chagrin de mon cœur grandit, le désir n'apporte que douleur.\"",
    ex_intro2: "Maintenant, lisez-le de bas en haut et vous obtenez ce quatrain entièrement différent :",
    ex_trans2: "Et le sens est tout aussi beau et cohérent : \"Chagrin et douleur, le désir remplit mon cœur inquiet. Je jure aux cieux que ma constance est vraie.\"",
    many_more: "Ce ne sont que 2 poèmes sur les plus de 4 000 que vous pouvez construire !",
    sign: "Au centre même de la grille, elle a \"signé\" son poème avec un message caché :",
    sign_text1: "\"Le poème-image de la Sphère Armillaire, par Su de Shiping.\"",
    sign_text2: "\"Le poème-image de Su - la Sphère Armillaire commence dans la paix.\"",
    history_title: "Obsession Historique",
    history1: "De nombreux érudits, et même des empereurs, ont été complètement obsédés par le puzzle de Su Hui.",
    history2: "Par exemple, sous la dynastie Ming, un érudit nommé **Kang Wanmin** a consacré toute sa vie aux poèmes, documentant douze méthodes de lecture différentes.",
    history3: "L'impératrice Wu Zetian elle-même a écrit une préface au Xuanji Tu vers 692 apr. J.-C.",
    complexity_title: "Complexité au-delà de la poésie",
    complexity_intro: "Incroyablement, il y a bien plus de complexité dans le Xuanji Tu que les simples poèmes :",
    comp1: "Le nom **璇玑 (Xuanji)** a une signification astronomique et la façon dont les poèmes peuvent être lus reflète la façon dont les corps célestes orbitent autour d'un centre fixe.",
    comp2: "Son œuvre originale était tissée en cinq couleurs correspondant aux **Cinq Éléments (五行)**.",
    comp3: "C'est aussi profondément mathématique avec cette grille parfaite de 29 x 29.",
    comp4: "Enfin, le contenu des poèmes contient plusieurs registres : lettre d'amour, dossier juridique et réflexion cosmologique.",
    summary: "Ainsi, la Jauge Stellaire est simultanément :",
    list1: "✨ Une lettre d'amour (exprimant un désir personnel)",
    list2: "⚖️ un dossier juridique (plaidant sa cause contre sa rivale)",
    list3: "🌌 Un modèle cosmologique (structuré comme les cieux)",
    list4: "☯️ Un diagramme des Cinq Éléments",
    list5: "📐 Une construction mathématique à symétrie parfaite",
    conclusion: "Et pourtant, malgré toute cette complexité, n'oublions pas que tout cela était finalement au service du message humain le plus simple imaginable : \"reviens-moi\".",
    happy_ending: "Son mari l'a fait, finalement. Ému par la \"beauté suprême\" du brocart, il renvoya sa concubine et retourna auprès de sa femme. Ils vécurent ensemble jusqu'à un âge avancé.",
    final_line: "Le cœur au centre a finalement été comblé."
  },
  "Japanese": {
    source: "このアプリはArnaud BertrandのXへの投稿に触発されました",
    intro: "この奇妙な正方形👇は、間違いなく人類史上最も並外れた文学作品です。しかし残念なことに、西洋ではほとんど誰もそれを聞いたことがありません。",
    suhui: "4世紀の中国に**蘇蕙（Su Hui）**という女性詩人がいました。彼女は3歳で漢字を習得したと伝えられる神童でした。",
    heartbreak: "21歳の時、夫が別の女性のために彼女を去り、心を痛めた彼女は、自分の感情を複雑で美しい構造に暗号化することを決意しました。",
    xuanji: "これは**璇璣図（Xuanji Tu）**として知られるようになり、29×29のグリッドに841の文字が含まれ、4,000以上の異なる詩を生み出すことができます。",
    directions: "前から読む。後ろから読む。横、縦、斜めに読む。中心から外側に螺旋状に読む。外側の端を円状に読む。グリッドを通る各パスは異なる詩を生み出します。",
    stats: "112文字の外側のリングは、1つの円形の詩を形成します。内部のグリッドは、7文字の2,848の異なる四行詩を生み出します。",
    heart: "中心には、彼女が暗示したが書かなかった1文字があります：**心**（xin）。後の筆写者はそれを明示的に追加しましたが、蘇蕙のオリジナルでは、その意味はさらに美しかったです。",
    example1: "読み方の例",
    ex_intro1: "例えば、外側の赤いグリッドを見てみましょう。右上隅から始めて下に読むと、次の七言絶句が得られます。",
    ex_trans1: "大まかな訳：「仁者と賢者は徳を大切にし... 私の心の悲しみは増し、思慕はただ悲しみをもたらす。」",
    ex_intro2: "今度は下から上に読むと、全く異なる七言絶句が得られます。",
    ex_trans2: "そして意味も同様に美しく一貫しています。「悲しみと嘆き、思慕が私の心配する心を満たす...」",
    many_more: "これは、璇璣図から構築できる4,000以上の詩のうちのわずか2つです！",
    sign: "グリッドの真ん中、中心の心の周りに包まれた8つの赤い文字に、彼女は隠されたメッセージで詩に「署名」しました。",
    sign_text1: "「璇璣の詩図、始平の蘇氏による」",
    sign_text2: "「蘇氏の詩図、璇璣は平和に始まる」",
    history_title: "歴史的な執着",
    history1: "中国の歴史を通じて、多くの学者や皇帝さえも、蘇蕙のパズルに完全に夢中になってきました。",
    history2: "例えば明代には、**康萬民**という学者が一生をこの詩に捧げ、12種類の異なる読み方を記録しました。",
    history3: "唐の伝説的な女帝、則天武后自身も、692年頃に璇璣図への序文を書いています。",
    complexity_title: "詩を超えた複雑さ",
    complexity_intro: "信じられないことに、璇璣図には詩以上の複雑さがあります。",
    comp1: "名前の**璇玑（Xuanji）**は天文学的な意味を持ち、詩の読み方は天体が中心の周りを回る様子を反映しています。",
    comp2: "絹の錦に織り込まれた彼女のオリジナル作品は、**五行**に対応する5色（赤、黒、青/緑、紫、黄）でした。",
    comp3: "また、この29×29の完全な正方形グリッドを持つ、深く数学的なものでもあります。",
    comp4: "最後になりましたが、詩の内容自体に複数のレジスタが含まれています：ラブレター、法的準備書面、そして哲学的考察。",
    summary: "つまり、スターゲージは同時に以下のものです：",
    list1: "✨ ラブレター（個人的な思慕を表現）",
    list2: "⚖️ 法的準備書面（ライバルに対する主張）",
    list3: "🌌 宇宙論的モデル（天国のように構造化）",
    list4: "☯️ 五行図（世界の基本構造をコード化）",
    list5: "📐 完璧な対称性を持つ数学的構築",
    conclusion: "そして、これらすべての複雑さにもかかわらず、これが最終的に「私のもとに戻ってきて」という最も単純な人間のメッセージのためであったことを忘れてはなりません。",
    happy_ending: "彼女の夫は最終的に戻ってきました。則天武后によると、彼は蘇の錦を受け取ったとき、その「至高の美しさ」に感動し、側室を追い出して妻のもとに戻りました。",
    final_line: "中心の心は、ついに満たされました。"
  },
  "German": {
    source: "Diese App wurde inspiriert durch einen Beitrag von Arnaud Bertrand auf X",
    intro: "Dieses seltsame Quadrat 👇 ist zweifellos das außergewöhnlichste literarische Werk der Menschheitsgeschichte. Dennoch hat im Westen leider kaum jemand davon gehört.",
    suhui: "Im China des 4. Jahrhunderts gab es eine Dichterin namens **Su Hui (蘇蕙)**, ein Wunderkind, das angeblich schon mit 3 Jahren chinesische Schriftzeichen beherrschte.",
    heartbreak: "Mit 21 Jahren, untröstlich darüber, dass ihr Mann sie für eine andere Frau verlassen hatte, beschloss sie, ihre Gefühle in einer Struktur zu verschlüsseln, die so komplex, so schön und intellektuell so überwältigend ist, dass sie Gelehrte bis heute verblüfft.",
    xuanji: "Bekannt als **Xuanji Tu (璇璣圖)** – das „Sternenmessgerät“ – ist es ein 29 mal 29 großes Raster aus 841 Zeichen, das über 4.000 verschiedene Gedichte hervorbringen kann.",
    directions: "Lies es vorwärts. Lies es rückwärts. Lies es horizontal, vertikal, diagonal. Lies es spiralförmig von der Mitte nach außen. Jeder Pfad durch das Raster ergibt ein anderes Gedicht – alle kohärent, alle reimend.",
    stats: "Der äußere Ring aus 112 Zeichen bildet ein einziges kreisförmiges Gedicht. Das innere Raster erzeugt 2.848 verschiedene vierzeilige Gedichte.",
    heart: "In der Mitte ließ sie ein einziges Zeichen implizit, aber ungeschrieben: **心** (xin) – „Herz“. Spätere Kopisten fügten es explizit hinzu, aber in Su Huis Original war die Bedeutung noch schöner: 4.000 Gedichte, die alle den Raum umkreisen, wo ihr Herz einst war.",
    example1: "Lesebeispiele",
    ex_intro1: "Nehmen wir zum Beispiel das äußere rote Raster. Wenn man von der oberen rechten Ecke nach unten liest, erhält man diesen Sieben-Zeichen-Vierzeiler:",
    ex_trans1: "Die grobe Übersetzung lautet: „Der Wohlwollende und Weise schätzt die Tugend... Der Kummer meines Herzens wächst, Sehnsucht bringt nur Leid.“",
    ex_intro2: "Lies es nun von unten nach oben und du erhältst diesen völlig anderen Vierzeiler:",
    ex_trans2: "Und die Bedeutung ist genauso schön und kohärent: „Kummer und Leid, Sehnsucht füllt mein besorgtes Herz...“",
    many_more: "Das sind nur 2 Gedichte von über 4.000, die man aus dem Xuanji Tu konstruieren kann!",
    sign: "Ganz in der Mitte des Rasters „signierte“ sie ihr Gedicht mit einer versteckten Botschaft:",
    sign_text1: "„Das Gedicht-Bild der Armillarsphäre, von Su aus Shiping.“",
    sign_text2: "„Sus Gedicht-Bild – die Armillarsphäre beginnt in Frieden.“",
    history_title: "Historische Besessenheit",
    history1: "Viele Gelehrte und sogar Kaiser waren in der chinesischen Geschichte völlig besessen von Su Huis Rätsel.",
    history2: "In der Ming-Dynastie widmete beispielsweise ein Gelehrter namens **Kang Wanmin** sein ganzes Leben den Gedichten und dokumentierte zwölf verschiedene Lesemethoden.",
    history3: "Kaiserin Wu Zetian selbst schrieb um 692 n. Chr. ein Vorwort zum Xuanji Tu.",
    complexity_title: "Komplexität jenseits der Poesie",
    complexity_intro: "Unglaublicherweise steckt im Xuanji Tu noch weit mehr Komplexität als nur die Gedichte:",
    comp1: "Der Name **璇玑 (Xuanji)** hat eine astronomische Bedeutung und die Art und Weise, wie die Gedichte gelesen werden können, spiegelt die Umlaufbahnen der Himmelskörper wider.",
    comp2: "Ihr Originalwerk war in fünf Farben gewebt, die den **Fünf Elementen (五行)** entsprechen.",
    comp3: "Es ist auch tief mathematisch mit diesem perfekten 29 x 29 Quadratraster.",
    comp4: "Nicht zuletzt enthält der Inhalt der Gedichte mehrere Register: Liebesbrief, juristische Anklage und philosophische Reflexion.",
    summary: "Das Sternenmessgerät ist also gleichzeitig:",
    list1: "✨ Ein Liebesbrief (Ausdruck persönlicher Sehnsucht)",
    list2: "⚖️ Ein juristischer Schriftsatz (Argumentation gegen ihre Rivalin)",
    list3: "🌌 Ein kosmologisches Modell (strukturiert wie der Himmel)",
    list4: "☯️ Ein Fünf-Elemente-Diagramm",
    list5: "📐 Eine mathematische Konstruktion mit perfekter Symmetrie",
    conclusion: "Und doch sollten wir bei all dieser Komplexität nicht vergessen, dass dies alles letztendlich der einfachsten menschlichen Botschaft diente: „Komm zu mir zurück“.",
    happy_ending: "Ihr Mann tat es schließlich. Er war so bewegt von der „höchsten Schönheit“ des Brokats, dass er seine Konkubine wegschickte und zu seiner Frau zurückkehrte.",
    final_line: "Das Herz in der Mitte wurde schließlich gefüllt."
  },
  "Korean": {
    source: "이 앱은 Arnaud Bertrand의 X 게시물에서 영감을 받았습니다",
    intro: "이 이상한 사각형👇은 의심할 여지 없이 인류 역사상 가장 비범한 문학 작품입니다. 그러나 안타깝게도 서구에서는 거의 아무도 들어본 적이 없습니다.",
    suhui: "4세기 중국에 **소혜(蘇蕙)**라는 여성 시인이 있었는데, 3세에 한자를 마스터했다는 신동이었습니다.",
    heartbreak: "21세에 남편이 다른 여자에게로 떠나 상심한 그녀는 자신의 감정을 너무나 복잡하고 아름답고 지적으로 놀라운 구조로 암호화하기로 결심했습니다.",
    xuanji: "이것은 **선기도(璇璣圖)** - \"별의 측정기\" 또는 \"혼천의의 지도\" - 로 알려지게 되었으며, 29x29 격자에 841개의 문자가 있어 4,000개 이상의 다른 시를 만들어낼 수 있습니다.",
    directions: "앞으로 읽으세요. 뒤로 읽으세요. 가로, 세로, 대각선으로 읽으세요. 중앙에서 밖으로 나선형으로 읽으세요. 격자의 각 경로는 모두 일관되고 아름답고 라임이 맞는 다른 시를 만들어냅니다.",
    stats: "112자의 바깥쪽 고리는 하나의 원형 시를 형성합니다. 내부 격자는 2,848개의 서로 다른 7언 4구 시를 생성합니다.",
    heart: "중앙에 그녀는 암시적이지만 쓰지 않은 단 하나의 문자를 남겼습니다: **心** (xin) - \"마음\". 나중에 필사자들이 명시적으로 추가했지만, 소혜의 원본에서 그 의미는 더 아름다웠습니다. 4,000개의 시가 모두 그녀의 마음이 있던 공간을 공전하고 있습니다.",
    example1: "읽기 예시",
    ex_intro1: "선기도의 바깥쪽 붉은 격자를 예로 들어보겠습니다. 오른쪽 상단 모서리에서 시작하여 아래로 읽으면 다음과 같은 7언 4구 시가 나옵니다:",
    ex_trans1: "대략적인 번역은 다음과 같습니다: \"어질고 지혜로운 자는 덕을 소중히 여기고... 내 마음의 슬픔은 커지고, 그리움은 슬픔만을 가져온다.\"",
    ex_intro2: "이제 아래에서 위로 읽으면 완전히 다른 시가 나옵니다:",
    ex_trans2: "그리고 그 의미도 똑같이 아름답고 일관됩니다: \"슬픔과 비탄, 그리움이 내 걱정스러운 마음을 채우고...\"",
    many_more: "이것은 선기도에서 만들 수 있는 4,000개 이상의 시 중 단 2개일 뿐입니다!",
    sign: "격자의 정중앙, 중앙의 마음을 감싼 8개의 붉은 문자에서 그녀는 숨겨진 메시지로 자신의 시에 \"서명\"했습니다:",
    sign_text1: "\"혼천의의 시 그림, 시평의 소씨 지음.\"",
    sign_text2: "\"소씨의 시 그림 - 혼천의는 평화롭게 시작된다.\"",
    history_title: "역사적 집착",
    history1: "중국 역사 전반에 걸쳐 많은 학자와 심지어 황제들조차 소혜의 퍼즐에 완전히 사로잡혔습니다.",
    history2: "예를 들어 명나라 때 **강만민**이라는 학자는 이 시에 평생을 바쳐 12가지 다른 읽기 방법을 기록하고 4,206수의 시를 추출했습니다.",
    history3: "당나라의 전설적인 여황제 측천무후 자신도 서기 692년경 선기도에 서문을 썼습니다.",
    complexity_title: "시 그 이상의 복잡성",
    complexity_intro: "놀랍게도 선기도에는 시보다 훨씬 더 많은 복잡성이 있습니다:",
    comp1: "이름 **선기(璇玑)**는 천문학적 의미를 가지며 시를 읽는 방식은 천체가 고정된 중심 주위를 공전하는 방식을 반영합니다.",
    comp2: "비단에 짜여진 그녀의 원작은 **오행(五行)**에 해당하는 다섯 가지 색상(빨강, 검정, 파랑/초록, 보라, 노랑)으로 되어 있었습니다.",
    comp3: "또한 29x29의 완벽한 정사각형 격자를 가진 심오한 수학적 구조입니다.",
    comp4: "마지막으로, 시의 내용 자체에는 연애 편지, 법적 소송 서면, 철학적 성찰 등 여러 층위가 포함되어 있습니다.",
    summary: "따라서 선기도는 동시에 다음과 같습니다:",
    list1: "✨ 연애 편지 (개인적인 그리움 표현)",
    list2: "⚖️ 법적 서면 (경쟁자에 대한 자신의 주장을 피력)",
    list3: "🌌 우주론적 모델 (하늘처럼 구조화됨)",
    list4: "☯️ 오행도 (세계의 기본 구조를 암호화)",
    list5: "📐 완벽한 대칭을 가진 수학적 구조물",
    conclusion: "그러나 이 모든 복잡성에도 불구하고, 이 모든 것이 궁극적으로 \"내게 돌아오라\"는 가장 단순한 인간적 메시지를 위한 것이었음을 잊지 말아야 합니다.",
    happy_ending: "그녀의 남편은 결국 돌아왔습니다. 측천무후의 기록에 따르면, 그가 소혜의 비단을 받았을 때 그 \"지극한 아름다움\"에 감동하여 첩을 내보내고 아내에게 돌아왔습니다.",
    final_line: "중앙의 마음은 결국 채워졌습니다."
  },
  "Modern Chinese": {
    source: "此应用灵感来自 Arnaud Bertrand 在 X 上的帖子",
    intro: "这个奇怪的方块👇无疑是人类历史上最非凡的文学作品。然而不幸的是，西方几乎没有人听说过它。",
    suhui: "公元4世纪的中国有一位女诗人叫**苏蕙**，据说是3岁就掌握汉字的神童。",
    heartbreak: "21岁时，丈夫为了另一个女人离开了她，心碎的她决定将自己的感情编码在一个结构如此复杂、如此美丽、如此令人震惊的结构中，至今仍令学者们困惑不已。",
    xuanji: "这就是闻名遐迩的**璇玑图**——这是一个由841个字符组成的29x29网格，可以生成超过4000首不同的诗。",
    directions: "顺读、逆读、横读、纵读、斜读。从中心向外螺旋阅读。绕着外缘环读。穿过网格的每条路径都会产生一首不同的诗——所有诗都连贯、美丽且押韵。",
    stats: "外圈112个字符形成一首循环诗。内部网格可生成2848首不同的七言四句诗。",
    heart: "在中心，她留下了一个隐含但未写出的字：**心**。后来的抄写员显式地添加了它，但在苏蕙的原作中，其含义更加美丽：4000首诗，都围绕着她心曾经所在的空间运行。",
    example1: "阅读示例",
    ex_intro1: "以璇玑图外围的红色网格为例。从右上角开始向下读，你得到这首七言四句诗：",
    ex_trans1: "仁智懷德聖虞唐，貞志篤終誓穹蒼，欽所感想妄淫荒，心憂增慕懷慘傷。",
    ex_intro2: "现在从下往上读，你会得到这首完全不同的七言四句诗：",
    ex_trans2: "傷慘懷慕增憂心，荒淫妄想感所欽，蒼穹誓終篤志貞，唐虞聖德懷智仁。",
    many_more: "这只是你可以从璇玑图中构建的4000多首诗中的2首！",
    sign: "在网格的正中央，包裹着中心之心的8个红色字符中，她用隐藏的信息“签署”了她的诗：",
    sign_text1: "“诗图璇玑，始平苏氏。”",
    sign_text2: "“苏氏诗图，璇玑始平。”",
    history_title: "历史的痴迷",
    history1: "中国历史上许多学者甚至皇帝都对苏蕙的谜题完全着迷。",
    history2: "例如，在明朝，一位名叫**康万民**的学者毕生致力于这些诗歌，最终记录了十二种不同的阅读方法，并提取了4206首诗。",
    history3: "唐朝传奇女皇武则天本人在公元692年左右为璇玑图作序。",
    complexity_title: "超越诗歌的复杂性",
    complexity_intro: "令人难以置信的是，璇玑图的复杂性远不止诗歌：",
    comp1: "名称**璇玑**具有天文学意义，诗歌的阅读方式反映了天体绕固定中心运行的方式。",
    comp2: "她的原作是用五色丝锦织成的，对应**五行**。",
    comp3: "它也是深奥的数学结构，拥有完美的29x29正方形网格。",
    comp4: "最后但同样重要的是，诗歌内容本身包含多个层面：情书、法律诉状和哲学反思。",
    summary: "所以璇玑图同时是：",
    list1: "✨ 一封情书（表达个人思念）",
    list2: "⚖️ 一份法律诉状（针对情敌的辩论）",
    list3: "🌌 一个宇宙模型（像天堂一样构建）",
    list4: "☯️ 一个五行图",
    list5: "📐 一个具有完美对称性的数学构造",
    conclusion: "然而，尽管有这么多复杂性，我们不应忘记这一切最终都是为了传达最简单的人类信息：“回到我身边”。",
    happy_ending: "她的丈夫最终回到了她身边。据武则天记载，当他收到苏蕙的锦缎时，被其“绝妙之美”所感动，遣散了侍妾，回到了妻子身边。",
    final_line: "中心的那颗心终究被填满了。"
  },
  "Swahili": {
    source: "Programu hii iliongozwa na chapisho kutoka kwa Arnaud Bertrand kwenye X",
    intro: "Mraba huu wa ajabu 👇 bila shaka ni kazi ya fasihi isiyo ya kawaida katika historia ya wanadamu. Hata hivyo, kwa bahati mbaya, karibu hakuna mtu Magharibi aliyewahi kusikia kuuhusu.",
    suhui: "Kulikuwa na mwanamke mshairi katika Uchina ya karne ya 4 aliyeitwa **Su Hui**, mtoto mwenye akili ambaye inasemekana alimudu herufi za Kichina akiwa na umri wa miaka 3.",
    heartbreak: "Akiwa na umri wa miaka 21, akiwa amevunjika moyo na mumewe aliyemwacha kwa ajili ya mwanamke mwingine, aliamua kuweka hisia zake katika muundo mgumu sana, mzuri sana, na wa kushangaza kiakili hivi kwamba bado unawachanganya wasomi hadi leo.",
    xuanji: "Ilijulikana kama **Xuanji Tu** - \"Kipimo cha Nyota\" - ni gridi ya 29 kwa 29 ya herufi 841 ambayo inaweza kutoa zaidi ya mashairi 4,000 tofauti.",
    directions: "Isome mbele. Isome nyuma. Isome kwa mlalo, wima, na kwa mshazari. Kila njia kupitia gridi hutoa shairi tofauti - yote yakiwa yanaeleweka na yenye vina.",
    stats: "Pete ya nje ya herufi 112 inaunda shairi moja la duara. Gridi ya ndani hutoa mashairi 2,848 tofauti ya mistari minne.",
    heart: "Katikati aliacha herufi moja ikimaanishwa lakini haikuandikwa: **心** (xin) - \"moyo.\" Baadaye wanakili wangeiongeza waziwazi, lakini katika asili ya Su Hui maana ilikuwa nzuri zaidi: mashairi 4,000, yote yakizunguka nafasi ambapo moyo wake ulikuwa.",
    example1: "Mifano ya Kusoma",
    ex_intro1: "Chukua kwa mfano gridi nyekundu ya nje ya Kipimo cha Nyota. Ukianza kutoka kona ya juu kulia na kusoma chini, unapata ubeti huu:",
    ex_trans1: "Tafsiri mbaya ni: \"Mwenye fadhili na hekima anathamini wema... Huzuni ya moyo wangu inakua, kutamani huleta tu huzuni.\"",
    ex_intro2: "Sasa isome kutoka chini kwenda juu na unapata ubeti huu tofauti kabisa:",
    ex_trans2: "Na maana ni nzuri na inatamanika vile vile: \"Huzuni na majonzi, kutamani kunajaza moyo wangu wenye wasiwasi...\"",
    many_more: "Hayo ni mashairi 2 tu kati ya zaidi ya 4,000 unayoweza kuunda kutoka kwa Xuanji Tu!",
    sign: "Katikati kabisa ya gridi, herufi 8 nyekundu zilizofungwa kuzunguka moyo wa kati, \"alisaini\" shairi lake na ujumbe uliofichwa:",
    sign_text1: "\"Picha-shairi ya Tufe la Armillary, na Su wa Shiping.\"",
    sign_text2: "\"Picha-shairi ya Su - Tufe la Armillary linaanza kwa amani.\"",
    history_title: "Kutawaliwa kwa Kihistoria",
    history1: "Wasomi wengi, na hata wafalme, katika historia yote ya Uchina wamekuwa wakivutiwa kabisa na fumbo la Su Hui.",
    history2: "Kwa mfano, katika nasaba ya Ming, msomi anayeitwa **Kang Wanmin** alitumia maisha yake yote kwa mashairi hayo, akiandika njia kumi na mbili tofauti za kusoma.",
    history3: "Malkia Wu Zetian mwenyewe aliandika utangulizi wa Xuanji Tu karibu mwaka 692 CE.",
    complexity_title: "Utata Zaidi ya Mashairi",
    complexity_intro: "Cha ajabu, kuna utata zaidi kwa Xuanji Tu kuliko mashairi tu:",
    comp1: "Jina **Xuanji** lina maana ya kiastronomia na jinsi mashairi yanavyoweza kusomwa yanaakisi jinsi miili ya mbinguni inavyozunguka kituo kisichobadilika.",
    comp2: "Kazi yake ya asili, iliyofumwa kwenye hariri, ilikuwa katika rangi tano zinazolingana na **Vipengele Vitu (Five Elements)**.",
    comp3: "Pia ni ya kihesabu sana na gridi hii kamili ya 29 x 29.",
    comp4: "Mwisho lakini sio mdogo, yaliyomo kwenye mashairi yenyewe yana rejista nyingi: barua ya mapenzi, mashtaka ya kisheria, na tafakari ya kifalsafa.",
    summary: "Kwa hivyo Kipimo cha Nyota ni wakati huo huo:",
    list1: "✨ Barua ya mapenzi (inayoonyesha kutamani)",
    list2: "⚖️ Mashtaka ya kisheria (akijenga hoja dhidi ya mpinzani wake)",
    list3: "🌌 Mfano wa ulimwengu (ulioundwa kama mbingu)",
    list4: "☯️ Mchoro wa Vipengele Vitu",
    list5: "📐 Ujenzi wa kihesabu na ulinganifu kamili",
    conclusion: "Na bado, kwa utata huu wote, tusisahau kwamba haya yote hatimaye yaliwahudumia ujumbe rahisi zaidi wa kibinadamu unaoweza kufikirika: \"nirudie\".",
    happy_ending: "Mumewe alifanya hivyo, hatimaye. Kulingana na kile ambacho malkia Wu Zetian aliandika, alipopokea hariri ya Su aliguswa sana na \"uzuri wake mkuu\" hivi kwamba alimfukuza suria wake na kurudi kwa mkewe.",
    final_line: "Moyo katikati ulijazwa baada ya yote."
  }
};
