/* 321學神神學（二）· 記在心裡（mem321.js）
   把「讀過」變成「記住」：每課多一個「記憶」分頁（一句帶走、三字訣、一幅畫面、闔上回想、對我說話、今天就做、講給一個人），
   首頁加「記憶卡複習」——到期的卡片隔 1、3、7、21、60 天各回想一次，答得好間隔拉長，忘了就從頭來。
   錄音沿用本 App 原有的「語音筆記」（IndexedDB g321theo2／rec），並可把文字報告與錄音傳到小家聊天室（chat321.js）。
   資料只存在這支手機：S.mz（寫進原本的 localStorage g321theo2，不另開鍵）。與主程式共用 S、save、$、esc、toast、getLesson、CACHE、meta、IDX、CUR、REC、recStart、idbKeys、idbGet、lang、toSC、paintLang。
   全部名稱以 mz 開頭，不碰原有的 mem／memAdd／memGrade（原「金句記憶」不動）。 */
const MZ_IV = [1, 3, 7, 21, 60];          /* 第幾次答對之後，隔幾天再複習 */
const MZ_MAX = 12;                         /* 一次最多幾張，約三分鐘 */
const MZ_APP = '321學神神學（二）';
const MZ_BANK = {
 "40": {
  "q": "亞伯拉罕所信的，是怎樣的一位神？",
  "ref": "羅4:17",
  "cz": [
   "因著信",
   "神話",
   "顯然之物"
  ],
  "keys": [
   [
    "無",
    "神沒有用任何既存的材料，祂說話，世界就有了",
    "創1:1"
   ],
   [
    "賜",
    "萬有的存在是被賜下的，包括我；祂不用人手服事，自己倒將生命、氣息、萬物賜給萬人",
    "徒17:24-25"
   ],
   [
    "旨",
    "萬物是因祂的旨意被創造而有的",
    "啟4:11"
   ]
  ],
  "pic": "一個人張開空空的雙手，手心裡有一顆正在跳動的心；他背後的天空，是被一句話一層一層說出來的。"
 },
 "41": {
  "q": "耶穌說，安息日是為了誰設立的？",
  "ref": "可2:27",
  "cz": [
   "一切所造的",
   "甚好"
  ],
  "keys": [
   [
    "好",
    "神看著一切所造的都甚好",
    "創1:31"
   ],
   [
    "息",
    "人的第一個整天是安息，不是工作",
    "創2:1-3"
   ],
   [
    "謝",
    "神所造的物都是好的，要感謝著領受",
    "提前4:4-5"
   ]
  ],
  "pic": "日落時分的園子裡，桌子已經擺好；那個人還沒有做任何事，只是坐下來，被神看著，聽祂說「好」。"
 },
 "42": {
  "q": "聖經怎麼說諸天和穹蒼？",
  "ref": "詩19:1-2",
  "cz": [
   "隱祕的事",
   "明顯的事"
  ],
  "keys": [
   [
    "始",
    "不論哪一種立場，都承認：起初神創造天地",
    "創1:1"
   ],
   [
    "異",
    "福音派對創造日的長短有不同的看法，要公平並陳，不把一種看法當成唯一標準",
    "羅14:5"
   ],
   [
    "謙",
    "隱祕的事屬神，明顯的事屬我們；在神的奧祕面前存謙卑",
    "申29:29"
   ]
  ],
  "pic": "山腳下有幾條不同的小路，每條路上的人都抬頭望著山頂同一行大字：起初，神創造天地；他們彼此點頭，沒有人在爭吵。"
 },
 "43": {
  "q": "天使在神面前做甚麼？",
  "ref": "詩103:20-21",
  "cz": [
   "服役的靈",
   "承受救恩"
  ],
  "keys": [
   [
    "僕",
    "天使是受造的僕役，奉差遣為承受救恩的人效力",
    "來1:14"
   ],
   [
    "敬",
    "敬拜只歸給一位；天使自己也說，要敬拜神",
    "啟22:8-9"
   ],
   [
    "辨",
    "就是天上來的使者傳別的福音，也要受咒詛；要用聖經分辨",
    "加1:8"
   ]
  ],
  "pic": "一道光的階梯從天上垂下來，許多僕人模樣的使者手裡拿著差事一個個走下來；他們每一個人的臉，都朝向寶座上的那一位。"
 },
 "44": {
  "q": "神的兒子顯現出來，是為了甚麼？",
  "ref": "約壹3:8",
  "cz": [
   "執政的、掌權的",
   "十字架"
  ],
  "keys": [
   [
    "謊",
    "撒但是說謊之人的父，他的主要武器是謊言",
    "約8:44"
   ],
   [
    "敗",
    "基督藉著死，敗壞了那掌死權的",
    "來2:14-15"
   ],
   [
    "抗",
    "抵擋魔鬼，他就必離開你們逃跑了",
    "雅4:7"
   ]
  ],
  "pic": "一頭被拴住的野獸在十字架腳下仍然大聲吼叫；牠的鎖鏈，另一頭握在基督手裡。"
 },
 "45": {
  "q": "抵擋魔鬼，結果會怎麼樣？",
  "ref": "雅4:7",
  "cz": [
   "全副軍裝",
   "站立得住"
  ],
  "keys": [
   [
    "靠",
    "要靠著主，倚賴他的大能大力",
    "弗6:10-13"
   ],
   [
    "穿",
    "穿戴神所賜的全副軍裝",
    "弗6:14-18"
   ],
   [
    "站",
    "在已經得勝的主裡面，站住不倒",
    "弗6:10-13"
   ]
  ],
  "pic": "一個人穿著神所賜的全副軍裝，雙腳穩穩踩在地上；風很大，他的衣角在飛，人卻沒有動。"
 },
 "46": {
  "q": "你們的父若不許，一隻麻雀會怎麼樣？",
  "ref": "太10:29-31",
  "cz": [
   "榮耀所發的光輝",
   "托住萬有"
  ],
  "keys": [
   [
    "托",
    "祂此刻常用權能的命令托住萬有",
    "來1:3"
   ],
   [
    "養",
    "萬物都仰望祢，按時給牠們食物",
    "詩104:27-30"
   ],
   [
    "同",
    "神在我們心裡運行，使我們立志行事",
    "腓2:12-13"
   ]
  ],
  "pic": "一隻小麻雀停在一隻巨大的手掌上；手掌之下，是整個轉動著的世界，沒有一處在晃動。"
 },
 "47": {
  "q": "我們不曉得當怎樣禱告的時候，誰替我們禱告？",
  "ref": "羅8:26",
  "cz": [
   "萬事都互相效力",
   "愛神的人"
  ],
  "keys": [
   [
    "效",
    "神使萬事互相效力，不等於萬事本身都是好的",
    "羅8:28-29"
   ],
   [
    "嘆",
    "受造之物嘆息，我們也嘆息",
    "羅8:22-23"
   ],
   [
    "淚",
    "耶穌看見人哭，自己也哭了；祂不是在遠處解釋苦難",
    "約11:33,35"
   ]
  ],
  "pic": "黑夜裡有人坐著哭，旁邊坐著另一位，也在流淚；遠遠的天邊，有一道很細、卻沒有斷的光。"
 },
 "48": {
  "q": "雅各說，我們用舌頭咒詛的人，是照著甚麼被造的？",
  "ref": "雅3:9",
  "cz": [
   "流人血的",
   "照自己的形像"
  ],
  "keys": [
   [
    "像",
    "神照著自己的形像造人",
    "創1:26-28"
   ],
   [
    "位",
    "我受造，奇妙可畏；我的價值是被賜下的地位，不是表現出來的成績",
    "詩139:13-14"
   ],
   [
    "變",
    "我們漸漸變成主的形狀",
    "林後3:18"
   ]
  ],
  "pic": "一面鏡子裡，看見的不是我自己的臉，而是一位微笑著的神；鏡子下面，沒有標價。"
 },
 "49": {
  "q": "保羅說，我們的身子是甚麼？",
  "ref": "林前6:19-20",
  "cz": [
   "地上的塵土",
   "生氣"
  ],
  "keys": [
   [
    "塵",
    "耶和華神用地上的塵土造人",
    "創2:7"
   ],
   [
    "氣",
    "將生氣吹在他鼻孔裡，他就成了有靈的活人",
    "創2:7"
   ],
   [
    "整",
    "神造的是一個完整的活人；復活的主也有骨有肉",
    "路24:39"
   ]
  ],
  "pic": "一雙手捧起一把泥土，向泥土輕輕吹一口氣；泥土睜開了眼睛。"
 },
 "50": {
  "q": "在基督耶穌裡，不分猶太人、希臘人，也不分甚麼？",
  "ref": "加3:28",
  "cz": [
   "照著自己的形像",
   "造男造女"
  ],
  "keys": [
   [
    "同",
    "男與女同樣完整地承載神的形像",
    "創1:27-28"
   ],
   [
    "助",
    "「幫助」不含次等；這個詞也用來稱呼神自己",
    "詩121:2"
   ],
   [
    "一",
    "二人成為一體",
    "創2:23-24"
   ]
  ],
  "pic": "兩個人並肩站在同一束光裡，影子疊在一起，分不出哪一個比較高。"
 },
 "51": {
  "q": "無論做甚麼，都要怎樣做？像是給誰做的？",
  "ref": "西3:23-24",
  "cz": [
   "伊甸園",
   "修理看守"
  ],
  "keys": [
   [
    "託",
    "工作不是墮落的懲罰，是受造的託付",
    "創1:28"
   ],
   [
    "守",
    "神將人安置在園子裡，使他修理看守",
    "創2:15"
   ],
   [
    "主",
    "無論做甚麼，都像是給主做的",
    "西3:23-24"
   ]
  ],
  "pic": "一雙沾著泥土的手在園子裡修剪葡萄樹；園子的盡頭，主正看著他，微笑。"
 },
 "52": {
  "q": "聖經怎麼說，兩個人比一個人好？",
  "ref": "傳4:9-12",
  "cz": [
   "獨居不好",
   "配偶"
  ],
  "keys": [
   [
    "需",
    "需要別人不是軟弱，是神在墮落之前就說的話",
    "創2:18"
   ],
   [
    "肢",
    "我們在基督裡成為一身，互相作肢體",
    "羅12:5"
   ],
   [
    "擔",
    "彼此分擔重擔，也各人背自己的擔子",
    "加6:2,5"
   ]
  ],
  "pic": "三股繩子擰在一起，吊著一個很重的東西；其中一股，是你。"
 },
 "53": {
  "q": "詩篇說，神知道我們的本體是甚麼？",
  "ref": "詩103:14-16",
  "cz": [
   "指頭所造的天",
   "人算什麼"
  ],
  "keys": [
   [
    "小",
    "人在浩大的宇宙裡很渺小",
    "詩8:3-6"
   ],
   [
    "顧",
    "神竟顧念他、眷顧他",
    "詩8:3-6"
   ],
   [
    "瓦",
    "我們有這寶貝在瓦器裡",
    "林後4:7"
   ]
  ],
  "pic": "夜空的星海下站著一個小小的人影；頭頂的星光，一顆一顆朝著他照下來。"
 },
 "54": {
  "q": "雅各說，私慾懷了胎，生出甚麼來？罪長成了，又生出甚麼來？",
  "ref": "雅1:14-15",
  "cz": [
   "知道神",
   "不感謝他"
  ],
  "keys": [
   [
    "疑",
    "蛇先問：神豈是真說？罪是先不信神的良善",
    "創3:1-6"
   ],
   [
    "取",
    "看見、想要、摘下來吃；罪是從心裡長出來的",
    "創3:1-6"
   ],
   [
    "藏",
    "吃了以後，他們遮掩、躲藏、互相推諉",
    "創3:7-13"
   ]
  ],
  "pic": "園子中間的樹下，一個人的手伸向果子；他的背後，神的聲音在涼風中走來，他卻轉身躲進樹叢。"
 },
 "55": {
  "q": "以弗所書說，我們從前是怎樣的？",
  "ref": "弗2:1-5",
  "cz": [
   "過犯罪惡",
   "活過來"
  ],
  "keys": [
   [
    "死",
    "我們死在過犯罪惡之中",
    "弗2:1-5"
   ],
   [
    "性",
    "我所願意的善，我反不做",
    "羅7:18-19"
   ],
   [
    "新",
    "神賜新心、新靈；人必須重生",
    "結36:26-27"
   ]
  ],
  "pic": "一個躺著的人，旁邊有一雙手輕輕把一口氣吹進他裡面；他睜開眼睛，坐了起來。"
 },
 "56": {
  "q": "天父叫日頭照誰？降雨給誰？",
  "ref": "太5:45",
  "cz": [
   "不好",
   "更把好東西給求他的人"
  ],
  "keys": [
   [
    "全",
    "敗壞影響了我的每一部分",
    "羅3:9-12"
   ],
   [
    "限",
    "敗壞說的是範圍，不是程度；人仍知道拿好東西給兒女",
    "太7:11"
   ],
   [
    "拉",
    "若不是父拉他來，沒有人能到我這裡來",
    "約6:44"
   ]
  ],
  "pic": "一杯清水裡滴進一滴墨，整杯水都變了顏色；但杯子還是杯子，水還是水。"
 },
 "57": {
  "q": "耶穌說，你們不能又事奉神，又事奉誰？",
  "ref": "太6:24",
  "cz": [
   "活水的泉源",
   "破裂不能存水"
  ],
  "keys": [
   [
    "泉",
    "我的百姓離棄我這活水的泉源",
    "耶2:13"
   ],
   [
    "池",
    "為自己鑿出破裂、不能存水的池子",
    "耶2:13"
   ],
   [
    "重",
    "把生命的重量放錯了地方，就是偶像",
    "太6:24"
   ]
  ],
  "pic": "一口湧著水的泉眼被人丟在一旁；旁邊有人滿頭大汗，挖著一個又一個池子，每一個都在漏水。"
 },
 "58": {
  "q": "父親吩咐僕人，把甚麼給回家的小兒子穿戴？",
  "ref": "路15:22",
  "cz": [
   "皮子",
   "衣服"
  ],
  "keys": [
   [
    "咎",
    "罪咎說「我做錯了」，需要被赦免",
    "約8:10-11"
   ],
   [
    "羞",
    "羞恥說「我就是錯的」，所以他們躲藏",
    "創3:7-10"
   ],
   [
    "衣",
    "羞恥需要被穿上；神親自為他們做皮子衣服穿",
    "創3:21"
   ]
  ],
  "pic": "樹叢後面兩個發抖的人，一雙手伸過來，把剛做好的衣服披在他們身上。"
 },
 "59": {
  "q": "以西結書說，兒子要擔當父親的罪孽嗎？",
  "ref": "結18:20",
  "cz": [
   "行公義",
   "好憐憫",
   "謙卑"
  ],
  "keys": [
   [
    "構",
    "設立不義的律例，沒有一個人動手，卻有人受害",
    "賽10:1-2"
   ],
   [
    "義",
    "惟願公平如大水滾滾，公義如江河滔滔",
    "摩5:11-12,24"
   ],
   [
    "責",
    "結構的罪，不取消任何一個人的責任",
    "結18:20"
   ]
  ],
  "pic": "一條大河從高處流下，推著岸邊的人往前；有人伸手去扶，也有人低頭看自己的手，才發現自己也在這條河裡。"
 },
 "60": {
  "q": "世人都犯了罪，虧缺了神的榮耀，如今怎樣得稱義？",
  "ref": "羅3:23-24",
  "cz": [
   "罪的工價",
   "永生"
  ],
  "keys": [
   [
    "價",
    "罪的工價乃是死",
    "羅6:23"
   ],
   [
    "賜",
    "義沒有工價，只有神的恩賜",
    "羅6:23"
   ],
   [
    "愛",
    "基督在我們還作罪人的時候為我們死",
    "羅5:8"
   ]
  ],
  "pic": "桌上放著一張寫著金額的帳單，一隻有釘痕的手把它蓋住，另一隻手放下一份包好的禮物。"
 },
 "61": {
  "q": "啟示錄說，神要擦去人甚麼？不再有甚麼？",
  "ref": "啟21:4",
  "cz": [
   "這人犯了罪",
   "他父母"
  ],
  "keys": [
   [
    "問",
    "可以誠實地問：耶和華啊，你為甚麼站在遠處",
    "詩10:1"
   ],
   [
    "在",
    "神親自從旋風中回答，祂沒有給一套解釋",
    "伯38:1-4"
   ],
   [
    "盼",
    "一個確定的結局：神要擦去一切的眼淚",
    "啟21:4"
   ]
  ],
  "pic": "暗夜的窗邊，一個人貼著玻璃發問；玻璃的另一邊，有一隻手貼在同樣的位置。"
 },
 "62": {
  "q": "約伯失去一切之後，說了甚麼？",
  "ref": "伯1:21；2:10",
  "cz": [
   "風聞",
   "親眼看見"
  ],
  "keys": [
   [
    "坐",
    "三個朋友先陪他坐了七天七夜，後來開口議論就錯了",
    "伯2:11-13"
   ],
   [
    "問",
    "我要在神面前辯明我的行為",
    "伯13:15；19:25"
   ],
   [
    "見",
    "約伯要了一輩子的解釋，神給的是祂自己",
    "伯42:5"
   ]
  ],
  "pic": "灰燼裡坐著一個人，旋風從天上降下來；他抬起頭，眼淚還掛在臉上，眼睛卻第一次看見了那位。"
 },
 "63": {
  "q": "詩篇二十二篇一開頭，詩人怎樣向神哭喊？",
  "ref": "詩22:1-2",
  "cz": [
   "你忘記我",
   "到幾時呢"
  ],
  "keys": [
   [
    "哭",
    "哭喊與質問，是聖經裡的禱告",
    "詩13:1-2,5"
   ],
   [
    "唱",
    "連最後只剩黑暗的詩，也被收進詩篇供人吟唱",
    "詩88:14,18"
   ],
   [
    "同",
    "耶穌在客西馬尼和十字架上，也這樣呼求",
    "可14:34；15:34"
   ]
  ],
  "pic": "一本攤開的詩篇，其中一頁被眼淚弄濕了；另一個人的手，也按在同一頁上。"
 },
 "64": {
  "q": "哈巴谷站在守望所，要看甚麼？",
  "ref": "哈2:1",
  "cz": [
   "無花果樹",
   "因耶和華歡欣"
  ],
  "keys": [
   [
    "問",
    "先知可以質問神，神沒有責備他",
    "哈1:2-3"
   ],
   [
    "候",
    "默示有一定的日期；雖然遲延，還要等候",
    "哈2:3-4"
   ],
   [
    "空",
    "日光之下所做的一切事，都是虛空，都是捕風",
    "傳1:2,14"
   ]
  ],
  "pic": "守望樓上一個人扶著欄杆，眺望遠方的地平線；樹上空無一果，他卻抬起了頭。"
 },
 "65": {
  "q": "以賽亞書說，那位被藐視、被人厭棄的，誠然擔當了我們的甚麼？",
  "ref": "賽53:3-4",
  "cz": [
   "體恤我們的軟弱",
   "施恩的寶座"
  ],
  "keys": [
   [
    "入",
    "神沒有從外面解釋苦難，祂從裡面進來了",
    "腓2:6-8"
   ],
   [
    "懂",
    "我們的大祭司體恤我們的軟弱",
    "來4:15-16"
   ],
   [
    "呼",
    "祂也呼求：我的神，為甚麼離棄我",
    "可15:34"
   ]
  ],
  "pic": "一個沾著塵土的十字架，與一個施恩的寶座重疊在一起；坐在上面的那一位，手上有釘痕。"
 },
 "66": {
  "q": "與喜樂的人要怎樣？與哀哭的人要怎樣？",
  "ref": "羅12:15",
  "cz": [
   "七天七夜",
   "極其痛苦"
  ],
  "keys": [
   [
    "坐",
    "先坐下來，不說話",
    "伯2:11-13"
   ],
   [
    "哭",
    "與哀哭的人要同哭",
    "羅12:15"
   ],
   [
    "聽",
    "快快地聽，慢慢地說",
    "雅1:19"
   ]
  ],
  "pic": "兩個人並排坐在地上，誰也沒有說話；其中一個人的肩膀上，搭著另一隻手。"
 },
 "67": {
  "q": "神既把自己的兒子為我們眾人捨了，豈不也要把甚麼一同白白地賜給我們？",
  "ref": "羅8:31-34",
  "cz": [
   "與神的愛隔絕",
   "主基督耶穌"
  ],
  "keys": [
   [
    "嘆",
    "受造之物嘆息，我們也嘆息",
    "羅8:19-23"
   ],
   [
    "靈",
    "聖靈也用說不出來的嘆息替我們禱告",
    "羅8:24-26"
   ],
   [
    "隔",
    "沒有一樣能叫我們與神的愛隔絕",
    "羅8:35-39"
   ]
  ],
  "pic": "三個聲音在同一首歌裡：大地低低的嘆息，人輕輕的嘆息，還有一個說不出來的嘆息；歌的最後一句，被一隻手穩穩托住。"
 },
 "68": {
  "q": "基督耶穌本有神的形像，卻取了甚麼形像？",
  "ref": "腓2:5-8",
  "cz": [
   "道成了肉身",
   "住在我們中間"
  ],
  "keys": [
   [
    "道",
    "太初有道，萬物是藉著祂造的",
    "約1:1-3,14,18"
   ],
   [
    "肉",
    "道成了肉身，住在我們中間",
    "約1:1-3,14,18"
   ],
   [
    "虛",
    "祂虛己，取了奴僕的形像",
    "腓2:5-8"
   ]
  ],
  "pic": "一道光走進馬槽，光的盡頭是一個哭著的嬰兒；那雙很小的手，握住的是世界的邊。"
 },
 "69": {
  "q": "神使那無罪的，替我們成為甚麼？",
  "ref": "林後5:21",
  "cz": [
   "凡事受過試探",
   "沒有犯罪"
  ],
  "keys": [
   [
    "孕",
    "馬利亞從聖靈懷了孕",
    "太1:18,20,22-23"
   ],
   [
    "試",
    "祂在真實的試探中站住，不是免疫",
    "太4:1-4"
   ],
   [
    "替",
    "神使那無罪的，替我們成為罪",
    "林後5:21"
   ]
  ],
  "pic": "曠野裡，餓了的人腳邊就是石頭；他看著石頭，轉身回答說：「經上記著說。」"
 },
 "70": {
  "q": "聖經說，在神和人中間，只有一位中保是誰？",
  "ref": "提前2:5",
  "cz": [
   "本性一切的豐盛",
   "有形有體"
  ],
  "keys": [
   [
    "神",
    "多馬說：我的主，我的神",
    "約20:28"
   ],
   [
    "人",
    "耶穌的智慧和身量漸漸增長",
    "路2:52"
   ],
   [
    "一",
    "完全的神與完全的人，在一個位格裡",
    "提前2:5"
   ]
  ],
  "pic": "一座橋，一頭在天上，一頭在泥土裡；橋身是同一塊石頭，沒有接縫。"
 },
 "71": {
  "q": "耶穌說，祂所說的話是憑著誰講的？",
  "ref": "約12:49",
  "cz": [
   "眾先知",
   "他兒子"
  ],
  "keys": [
   [
    "終",
    "先前藉眾先知，末世藉著祂兒子說話：祂是最終的一句",
    "來1:1-2"
   ],
   [
    "權",
    "祂教訓人，正像有權柄的人",
    "太7:28-29"
   ],
   [
    "聽",
    "要聽從那位像摩西的先知",
    "申18:15,18"
   ]
  ],
  "pic": "一卷一卷舊舊的卷軸排成長長的路，路的盡頭，站著一位正在開口說話的人。"
 },
 "72": {
  "q": "人子來，不是要受人的服事，乃是要服事人，並且要做甚麼？",
  "ref": "可10:45",
  "cz": [
   "贖罪祭",
   "永遠完全"
  ],
  "keys": [
   [
    "祭",
    "祂既是祭司，也是祭物",
    "來7:26-27"
   ],
   [
    "一",
    "祂一次獻上，永遠完成",
    "來10:11-14"
   ],
   [
    "贖",
    "捨命，作多人的贖價",
    "可10:45"
   ]
  ],
  "pic": "一座舊祭壇的火已經熄滅，祭司不再站著獻祭；有一位坐在右邊，手上有釘痕。"
 },
 "73": {
  "q": "耶穌對門徒說，天上地下所有的甚麼，都賜給我了？",
  "ref": "太28:18",
  "cz": [
   "基督必要作王",
   "仇敵"
  ],
  "keys": [
   [
    "已",
    "祂已經作王：天上地下所有的權柄都賜給祂了",
    "太28:18"
   ],
   [
    "未",
    "仇敵尚未全被踐踏；末後要毀滅的仇敵，就是死",
    "林前15:24-26"
   ],
   [
    "禱",
    "願你的國降臨：每天為祂的國禱告",
    "太6:10"
   ]
  ],
  "pic": "一位已經坐在寶座上的王，腳邊還有幾條鎖鏈在掙動；他看著牠們，沒有站起來，也沒有慌。"
 },
 "74": {
  "q": "保羅傳給哥林多人的福音，最要緊的是甚麼？",
  "ref": "林前15:3-6",
  "cz": [
   "從死裡復活",
   "初熟的果子"
  ],
  "keys": [
   [
    "三",
    "照聖經所說，第三日復活了",
    "林前15:3-6"
   ],
   [
    "身",
    "祂帶著身體復活，還吃了烤魚",
    "路24:39-43"
   ],
   [
    "望",
    "若基督沒有復活，我們所信的便是徒然；但基督已經復活了",
    "林前15:14,17,19-20"
   ]
  ],
  "pic": "清晨的空墓前，石頭已經滾開；墓裡疊好的細麻布旁邊，站著一個有影子、有腳印的人。"
 },
 "75": {
  "q": "基督耶穌從死裡復活之後，現今在哪裡？做甚麼？",
  "ref": "羅8:34",
  "cz": [
   "拯救到底",
   "替他們祈求"
  ],
  "keys": [
   [
    "升",
    "祂被接上升，也要怎麼去，還要怎麼來",
    "徒1:9-11"
   ],
   [
    "坐",
    "祂坐在神的右邊，萬有都服在祂腳下",
    "弗1:20-22"
   ],
   [
    "求",
    "祂長遠活著，替我們祈求",
    "來7:25"
   ]
  ],
  "pic": "雲彩把祂接去，門徒仰頭站著；而在天上，一位坐在父的右邊，正在開口，說的是你的名字。"
 },
 "76": {
  "q": "天使對門徒說，被接升天的耶穌，還要怎麼來？",
  "ref": "徒1:11",
  "cz": [
   "同釘十字架",
   "基督在我裡面活著"
  ],
  "keys": [
   [
    "再",
    "祂怎麼往天上去，還要怎麼來",
    "徒1:11"
   ],
   [
    "醒",
    "那日子、那時辰沒有人知道，所以要警醒",
    "太24:36,42,44"
   ],
   [
    "活",
    "在那之前，基督在我裡面活著",
    "加2:20"
   ]
  ],
  "pic": "一個人抬頭望著天邊的光，手卻沒有放下鋤頭；他一面等候，一面把眼前的田耕完。"
 },
 "77": {
  "q": "凡接待他、信他名的人，他賜給他們甚麼權柄？",
  "ref": "約1:12-13",
  "cz": [
   "豐富的憐憫",
   "與基督一同活過來"
  ],
  "keys": [
   [
    "恩",
    "救恩從頭到尾是神的作為",
    "弗2:1,4-5,8-10"
   ],
   [
    "環",
    "預知、預定、呼召、稱義、得榮耀，一環扣著一環",
    "羅8:29-30"
   ],
   [
    "參",
    "我真實地參與其中，因為神在我心裡運行",
    "腓1:6；2:12-13"
   ]
  ],
  "pic": "一條從天上垂下來的長長的繩子，穿過許多環，每一個環都刻著名字；繩子最後一環，是你，已經在祂手中。"
 },
 "78": {
  "q": "耶穌說，凡勞苦擔重擔的人可以到祂這裡來，祂要叫他們怎樣？",
  "ref": "太11:28",
  "cz": [
   "不是你們揀選了我",
   "結果子"
  ],
  "keys": [
   [
    "先",
    "不是我先找到祂，是祂先找到我",
    "約15:16"
   ],
   [
    "邀",
    "凡渴的人，都可以來",
    "啟22:17"
   ],
   [
    "愛",
    "祂在愛裡預定我們得兒子的名分",
    "弗1:4-6"
   ]
  ],
  "pic": "一個人低著頭在路上走，背後有腳步聲追上來；那不是追討，是在呼喚他的名字。"
 },
 "79": {
  "q": "人若在基督裡，就是怎樣的人？",
  "ref": "林後5:17",
  "cz": [
   "新心",
   "石心"
  ],
  "keys": [
   [
    "死",
    "死人不能自己活過來",
    "弗2:4-5"
   ],
   [
    "靈",
    "從聖靈生的，就是靈",
    "約3:1-8"
   ],
   [
    "新",
    "若有人在基督裡，他就是新造的人",
    "林後5:17"
   ]
  ],
  "pic": "一個石頭的胸口裂開了，裡面被放進一顆熱熱的、正在跳動的心。"
 },
 "80": {
  "q": "耶穌傳道說，日期滿了，神的國近了，你們當怎樣？",
  "ref": "可1:15",
  "cz": [
   "我信",
   "信不足"
  ],
  "keys": [
   [
    "離",
    "依著神的意思憂愁，就生出沒有後悔的悔改",
    "林後7:10"
   ],
   [
    "向",
    "口裡認耶穌為主，心裡信神叫祂從死裡復活",
    "羅10:9-10"
   ],
   [
    "歸",
    "我要起來，往我父親那裡去",
    "路15:18,20"
   ]
  ],
  "pic": "一個人在岔路口轉過身，背對原來的路，面向一位正在跑過來的父親。"
 },
 "81": {
  "q": "人稱義不是因行律法，乃是因甚麼？",
  "ref": "加2:16",
  "cz": [
   "因信稱義",
   "相和"
  ],
  "keys": [
   [
    "宣",
    "稱義是神的宣告，不是我的狀態",
    "羅3:23-26,28"
   ],
   [
    "算",
    "亞伯拉罕信神，神就算他為義",
    "羅4:3-8"
   ],
   [
    "和",
    "因信稱義，就得與神相和",
    "羅5:1"
   ]
  ],
  "pic": "法庭上，法官放下木槌；一張蓋了印的紙上寫著「無罪」，付款人的名字，是另一位。"
 },
 "82": {
  "q": "父賜給我們何等的慈愛，使我們得稱為甚麼？",
  "ref": "約壹3:1",
  "cz": [
   "兒子的心",
   "阿爸！父"
  ],
  "keys": [
   [
    "家",
    "稱義使我無罪，收納使我有家",
    "約1:12"
   ],
   [
    "呼",
    "我們呼叫：阿爸！父！",
    "羅8:14-17"
   ],
   [
    "教",
    "主所愛的，祂必管教；祂待我們如同待兒子",
    "來12:5-7"
   ]
  ],
  "pic": "一個孩子跑進門，不敲門，直接爬上爸爸的膝蓋；桌上的帳單，已經不在了。"
 },
 "83": {
  "q": "耶穌說：離了我，你們就不能怎樣？",
  "ref": "約15:4-5",
  "cz": [
   "與基督同釘十字架",
   "為我捨己"
  ],
  "keys": [
   [
    "裡",
    "神在基督裡賜給我們屬靈的一切福氣",
    "弗1:3"
   ],
   [
    "同",
    "與祂同死、同埋、同活",
    "羅6:3-5,11"
   ],
   [
    "枝",
    "我是葡萄樹，你們是枝子；常在我裡面",
    "約15:4-5"
   ]
  ],
  "pic": "一棵葡萄樹，枝子長在樹幹裡，分不出哪裡是樹、哪裡是枝；樹汁一直在流。"
 },
 "84": {
  "q": "保羅稱哥林多教會的人是甚麼人？",
  "ref": "林前1:2",
  "cz": [
   "一次獻祭",
   "成聖的人"
  ],
  "keys": [
   [
    "位",
    "因祂一次獻祭，我們地位上已經成聖",
    "來10:10,14"
   ],
   [
    "長",
    "我們漸漸變成主的形狀",
    "林後3:18"
   ],
   [
    "果",
    "聖靈所結的果子是仁愛、喜樂、和平",
    "加5:22-23"
   ]
  ],
  "pic": "一個穿著潔白衣服的人，衣服上還沾著幾點泥；他一面低頭擦，一面抬頭笑，因為那件衣服不是他洗的。"
 },
 "85": {
  "q": "耶穌說，祂賜給羊永生；誰也不能把他們從誰的手裡奪去？",
  "ref": "約10:28-29",
  "cz": [
   "善工",
   "成全這工"
  ],
  "keys": [
   [
    "手",
    "在子的手裡，也在父的手裡",
    "約10:28-29"
   ],
   [
    "醒",
    "聖經也勸我們要謹慎，彼此相勸，持守到底",
    "來3:12-14"
   ],
   [
    "榮",
    "神所稱義的人，祂又叫他們得榮耀",
    "羅8:30,38-39"
   ]
  ],
  "pic": "一個人走在長長的路上，腳印深淺不一，有的歪斜；他的手，一直被另一隻手牽著，從來沒有放開。"
 }
};
const MZ_TIPS = [
  ['闔上再想', '讀十遍不如闔上課文想一遍。想不起來也沒關係，「用力想」的那一下，正是記憶在生根。'],
  ['隔幾天再想', '剛讀完的一兩天忘得最快。在快忘未忘的時候拉回來一次，就能記得更久，所以複習要隔 1、3、7、21、60 天。'],
  ['少就是多', '一課只帶走一句金句、三個字。抓得住的，才帶得走。'],
  ['配一幅畫面', '文字加上畫面，記憶就多一個把手。想到那個畫面，經文就跟著回來。'],
  ['連到自己', '問一句「這跟我有甚麼關係」。與自己生命有關的，心會自動留下來。'],
  ['講給一個人', '能講給別人聽，才是真的懂了。講的時候，自己記得最牢。'],
  ['睡前三十秒', '睡前把金句在心裡過一遍，睡著的時候，大腦會替你把它存好。']
];

/* ---------- 資料 ---------- */
function mzNum(id){ return +String(id).replace(/^L/, ''); }
function mzLes(id){ try { return CACHE[id] || (BUNDLE && BUNDLE.lessons && BUNDLE.lessons[id]) || null; } catch(e){ return null; } }
function mzRoot(){ S.mz = S.mz || {}; S.mz.cards = S.mz.cards || {}; S.mz.ch = S.mz.ch || {}; S.mz.streak = S.mz.streak || { d:'', n:0 }; return S.mz; }
function mzCh(id){ const r = mzRoot(); return r.ch[id] = r.ch[id] || { rec:'', when:'', act:'', on:false }; }
function mzDay(off){ const d = new Date(); d.setDate(d.getDate() + (off || 0)); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); }
function mzDiff(a, b){ const p = s => { const x = s.split('-'); return Date.UTC(+x[0], +x[1] - 1, +x[2]); }; return Math.round((p(a) - p(b)) / 86400000); }
function mzRefSplit(ref){ const m = String(ref).match(/^([^\d]+)(.*)$/); return m ? [m[1], m[2]] : [String(ref), '']; }
function mzCv(L, ref){ const v = ((L && L.coreVerses) || []).find(x => x.ref === ref); return v ? v.text : ''; }   /* 答案直接取本課的和合本經文，不另外改寫 */
function mzBlank(L, n){ let t = L.memoryVerse.text; MZ_BANK[n].cz.forEach(w => { t = t.replace(w, '\u0001' + w + '\u0002'); }); return t; }
function mzClozeHtml(L, n, open){
  const rp = mzRefSplit(L.memoryVerse.ref);   /* 章節也要記：出處一起挖空 */
  return esc(mzBlank(L, n)).replace(/\u0001([^\u0002]*)\u0002/g, (m, w) => open ? `<b class="mz-hit">${w}</b>` : `<span class="mz-gap">${'＿'.repeat(Math.max(2, w.length))}</span>`)
    + `<span class="mz-ref">${esc(rp[0])}${open ? `<b class="mz-hit">${esc(rp[1])}</b>` : '<span class="mz-gap">＿:＿</span>'}</span>`;
}
function mzVerseHtml(L){ return `${esc(L.memoryVerse.text)}<span class="mz-ref">${esc(L.memoryVerse.ref)}</span>`; }
function mzAskHtml(L, n){ const b = MZ_BANK[n]; return `<p style="margin:0">「${esc(mzCv(L, b.ref))}」</p><p class="muted mz-sm" style="margin:6px 0 0">${esc(b.ref)}</p>`; }
function mzKeysHtml(n){ return MZ_BANK[n].keys.map(x => `<p style="margin:8px 0"><b class="mz-key">${x[0]}</b>　${esc(x[1])}<span class="muted mz-sm">（${esc(x[2])}）</span></p>`).join(''); }

/* ---------- 卡片 ---------- */
function mzIds(id){ return ['v', 'r', 'k', 'w', 't'].map(x => id + '.' + x); }
function mzCard(cid){
  const p = cid.split('.'), id = p[0], k = p[1], n = mzNum(id), b = MZ_BANK[n], L = mzLes(id); if (!b || !L || !L.memoryVerse) return null;
  const num = L.number || n;
  if (k === 'v') return { id, n:num, tag:'金句', q:`第 ${num} 課的金句怎麼說？連出處一起背出來。`, hint:mzClozeHtml(L, n, false), a:`<p class="mz-verse">${esc(L.memoryVerse.text)}</p><p class="muted mz-sm">${esc(L.memoryVerse.ref)}</p>` };
  if (k === 'r') return { id, n:num, tag:'出處', q:`「${L.memoryVerse.text}」這句話出自聖經哪一卷、第幾章第幾節？`, a:`<p class="mz-verse">${esc(L.memoryVerse.ref)}</p>` };
  if (k === 'k') return { id, n:num, tag:'三字訣', q:`第 ${num} 課的三個字是哪三個？各代表甚麼？`, a:mzKeysHtml(n) };
  if (k === 'w') return { id, n:num, tag:'經文回想', q:b.q + '（第 ' + num + ' 課）', a:mzAskHtml(L, n) };
  if (k === 't') return { id, n:num, tag:'核心真理', q:`用一句話說說：〈${L.title}〉最核心的真理是甚麼？`, a:`<p class="mz-verse">${esc(L.oneLineTruth || '')}</p>` };
  return null;
}
function mzSync(){ const r = mzRoot(); let ch = 0; Object.keys(r.ch).forEach(id => { if (r.ch[id].on && MZ_BANK[mzNum(id)]) mzIds(id).forEach(c => { if (!r.cards[c]){ r.cards[c] = { lv:0, due:mzDay(1), n:0 }; ch = 1; } }); }); if (ch) save(); }
function mzDue(){ const t = mzDay(), c = mzRoot().cards; return Object.keys(c).filter(id => c[id].due <= t && mzCard(id)); }
function mzNext(){ const c = mzRoot().cards; let d = ''; Object.keys(c).forEach(id => { if (!d || c[id].due < d) d = c[id].due; }); return d; }
function mzDoneToday(){ return mzRoot().streak.d === mzDay(); }
function mzOn(id){
  const r = mzRoot(), st = mzCh(id); if (st.on) return;
  st.on = true; st.onDate = mzDay();
  mzIds(id).forEach(c => { if (!r.cards[c]) r.cards[c] = { lv:0, due:mzDay(1), n:0 }; });
  save(); toast('已加入複習，明天開始'); try { rerenderKeepScroll(); } catch(e){}
}
function mzGrade(cid, g){   /* g：2 記得　1 模糊　0 忘了 */
  const c = mzRoot().cards[cid]; if (!c) return;
  c.n = (c.n || 0) + 1; c.last = mzDay();
  if (g === 2){ c.due = mzDay(MZ_IV[Math.min(c.lv, MZ_IV.length - 1)]); c.lv = Math.min(c.lv + 1, MZ_IV.length); }
  else if (g === 1){ c.due = mzDay(1); }
  else { c.lv = 0; c.due = mzDay(1); }
  save();
}

/* ---------- 每課的「記憶」分頁 ---------- */
let MZ_TMR = 0;
function mzInput(id, k, v){ const st = mzCh(id); st[k] = v; clearTimeout(MZ_TMR); MZ_TMR = setTimeout(() => { save(); }, 350); }
function mzShow(btn){ const box = btn.parentNode.querySelector('.mz-ans'); if (box){ box.style.display = 'block'; btn.style.display = 'none'; } }
function mzHide(el){ el.classList.toggle('hid'); }   /* 點答案：整段遮住／恢復 */
function mzCloze(id){   /* 遮幾個字 →（看答案）整句顯示 →（再全部遮起來）整句遮住 →（看答案）整句顯示 … */
  const el = $('#mz-cz'); if (!el) return; const L = mzLes(id), n = mzNum(id); const open = el.getAttribute('data-open') === '1';
  if (open){ el.setAttribute('data-open', '2'); el.classList.add('hid'); $('#mz-czb').textContent = '看答案'; try { paintLang($('#mz-czb')); } catch(e){} }
  else { el.setAttribute('data-open', '1'); el.classList.remove('hid'); el.innerHTML = mzClozeHtml(L, n, true); $('#mz-czb').textContent = '再全部遮起來'; try { paintLang($('#mz-czb')); } catch(e){} }
}
function mzTeaser(L){
  const n = mzNum(L.id), b = MZ_BANK[n]; if (!b || !L.memoryVerse) return '';
  return `<div class="card mz-c" style="margin-top:18px"><p class="eyebrow">記在心裡</p>
    <p class="mz-verse mz-tap" onclick="mzHide(this)">${mzVerseHtml(L)}</p><p class="muted mz-sm" style="margin:4px 0 10px">點金句可連出處一起遮住／恢復</p>
    <p style="margin:0 0 12px">三個字：${b.keys.map(x => `<b class="mz-key">${x[0]}</b>`).join('、')}</p>
    <button class="btn pri" onclick="setDepth('mem')">做這一課的記憶練習</button>
    <p class="muted mz-sm" style="margin:10px 0 0">讀完先別走：闔上課文想一遍，比再讀一遍記得更久。</p></div>`;
}
function mzTab(L){
  const id = L.id, n = mzNum(id), b = MZ_BANK[n];
  if (!b || !L.memoryVerse) return '<div class="card"><p class="muted" style="margin:0">這一課的記憶練習尚未提供。</p></div>';
  const st = mzCh(id), recOn = (typeof REC !== 'undefined') && REC && REC.id === id;
  const ask = (q, a) => `<div class="mz-q"><p style="margin:0 0 8px"><b>${q}</b></p><button class="btn" onclick="mzShow(this)">想好了，看答案</button><div class="mz-ans mz-tap" onclick="mzHide(this)">${a}</div></div>`;
  let h = `<div id="mz" data-id="${id}">`;
  if (lang() === 'en') h += `<p class="muted" style="margin:0 0 12px">The memory practice is in Chinese for now.</p>`;
  h += `<div class="card mz-c"><p class="eyebrow">一　一句帶走</p>
    <p class="mz-verse mz-tap" onclick="mzHide(this)">${mzVerseHtml(L)}</p>
    <p class="muted mz-sm" style="margin:4px 0 12px">點一下，金句和出處就一起遮住，試著連出處背出來；再點一下恢復。</p>
    <p class="muted" style="margin:0 0 6px">遮住幾個字和出處，先在心裡補上，再看答案：</p>
    <p class="mz-verse mz-tap" id="mz-cz" data-open="0" onclick="mzCloze('${id}')">${mzClozeHtml(L, n, false)}</p>
    <div class="btnrow"><button class="btn" id="mz-czb" onclick="mzCloze('${id}')">看答案</button></div></div>`;
  h += `<div class="card mz-c"><p class="eyebrow">二　三字訣</p><p class="mz-keys">${b.keys.map(x => `<b class="mz-key">${x[0]}</b>`).join('<span class="muted">、</span>')}</p>
    <p class="muted" style="margin:0 0 4px">先想每個字代表甚麼，再點開。點答案可以再遮住。</p>
    ${b.keys.map(x => `<div class="mz-q" style="margin-top:8px"><button class="btn" onclick="mzShow(this)"><b>${x[0]}</b>　是甚麼？</button><div class="mz-ans mz-tap" onclick="mzHide(this)"><b class="mz-key">${x[0]}</b>　${esc(x[1])}<span class="muted mz-sm">（${esc(x[2])}）</span></div></div>`).join('')}</div>`;
  h += `<div class="card mz-c"><p class="eyebrow">三　一幅畫面</p><p style="margin:0">${esc(b.pic)}</p><p class="muted mz-sm" style="margin:10px 0 0">閉上眼睛，把這幅畫面在心裡看一遍。</p></div>`;
  h += `<div class="card mz-c"><p class="eyebrow">四　闔上回想</p><p class="muted" style="margin:0 0 4px">不翻課文，先說出來（說出聲音更好），再看答案。想不起來也沒關係。</p>
    <p class="muted mz-sm" style="margin:0 0 8px">看過答案後，點一下答案就遮住，默想、說出來；再點一下，對照自己說的對不對。</p>
    ${ask('1　' + esc(b.q), mzAskHtml(L, n))}
    ${ask('2　用自己的話說：這一課最核心的真理是甚麼？', esc(L.oneLineTruth || ''))}
    ${ask('3　這一課的宣告，你還記得哪一句？', (L.declarations || []).map(x => `<p style="margin:6px 0">${esc(x)}</p>`).join(''))}</div>`;
  h += `<div class="card mz-c"><p class="eyebrow">五　對我說話</p><p class="muted" style="margin:0 0 8px">這一課，神對我說了甚麼？寫一句就好。</p>
    <textarea class="mz-in" rows="3" oninput="mzInput('${id}','rec',this.value)" placeholder="這一課，我最大的領受是……">${esc(st.rec)}</textarea></div>`;
  h += `<div class="card mz-c"><p class="eyebrow">六　今天就做</p><p class="muted" style="margin:0 0 8px">講好時間和地方，就容易做到。</p>
    <p style="margin:0 0 6px">今天</p><input type="text" class="mz-in" oninput="mzInput('${id}','when',this.value)" placeholder="例如：晚飯後、開會前" value="${esc(st.when)}">
    <p style="margin:10px 0 6px">的時候，我要</p><input type="text" class="mz-in" oninput="mzInput('${id}','act',this.value)" placeholder="例如：向我的「2」說一句感謝" value="${esc(st.act)}"></div>`;
  h += `<div class="card mz-c"><p class="eyebrow">七　講給一個人</p><p class="muted" style="margin:0 0 10px">把金句、三個字和你的領受，說給你的「2」或小家聽，也可以錄下來傳過去。講過一次，自己記得最牢。</p>
    <div class="btnrow" style="margin-top:0">${recOn
      ? `<button class="btn pri" onclick="recStop()">■ 停止並存檔</button><span class="muted" id="recclock" style="align-self:center">錄音中…</span>`
      : `<button class="btn" onclick="mzFlushSave();recStart('${id}')">🎙 開始錄音</button>`}
      <button class="btn pri" onclick="mzChat('${id}')">💬 傳到小家聊天室</button>
      <button class="btn" onclick="mzShare('${id}')">分享這一課</button></div>
    <p class="muted mz-sm" style="margin:10px 0 0">錄好的音檔在頁面最下方的「語音筆記」，可以播放、刪除，或單獨傳到小家。<span id="mz-shared">${st.shared ? '　✓ 已在 ' + esc(st.shared) + ' 傳到小家。' : ''}</span></p></div>`;
  h += `<div class="card mz-c"><p class="eyebrow">八　隔幾天再想一次</p>`
    + (st.on ? `<p style="margin:0 0 10px">✓ 這一課已加入複習。到期的卡片會出現在首頁的「記憶卡複習」。</p><button class="btn" onclick="route('today')">回今日</button>`
             : `<p style="margin:0 0 10px">把這一課加入「記憶卡複習」：明天、第 3 天、第 7 天、第 21 天、兩個月後，各回想一次，每次約三分鐘。</p><button class="btn pri" onclick="mzOn('${id}')">加入每日複習</button>`)
    + `<p class="muted mz-sm" style="margin:12px 0 0">睡前三十秒：今晚睡前，把金句在心裡過一遍。</p></div>`;
  h += `<details class="card mz-c"><summary><b>為甚麼這樣記得住？七個要訣</b></summary>${MZ_TIPS.map((t, i) => `<p style="margin:10px 0 0"><b>${i + 1}　${t[0]}</b><br><span class="muted">${t[1]}</span></p>`).join('')}
    <p class="muted mz-sm" style="margin:12px 0 0">方法只是鬆土澆水，叫真理生根結果的是聖靈。「我將你的話藏在心裡，免得我得罪你。」（詩篇 119:11）</p></details>`;
  return h + '</div>';
}
function mzFlushSave(){ clearTimeout(MZ_TMR); save(); }

/* ---------- 報告、分享、傳到小家聊天室 ---------- */
function mzReport(id){
  const L = mzLes(id), n = mzNum(id), b = MZ_BANK[n], st = mzCh(id), p = prog(id), num = L.number || n;
  let t = `【${MZ_APP}　第 ${num} 課　${L.title}】\n金句：「${L.memoryVerse.text}」（${L.memoryVerse.ref}）\n三個字：${b.keys.map(x => x[0] + '—' + x[1]).join('；')}\n`;
  if ((st.rec || '').trim()) t += `我的領受：${st.rec.trim()}\n`;
  if ((st.when || '').trim() || (st.act || '').trim()) t += `今天就做：${(st.when || '').trim() || '＿＿'}的時候，我要${(st.act || '').trim() || '＿＿'}。\n`;
  if (p && p.steps && p.steps.length){
    t += `八大步驟：已走 ${p.steps.length} / 8\n`;
    if ((p.practice || '').trim()) t += `　本週實踐：${p.practice.trim()}\n`;
    if ((p.review || '').trim()) t += `　檢討：${p.review.trim()}\n`;
    if ((p.who || '').trim()) t += `　要講給：${p.who.trim()}\n`;
  }
  const note = ((S.notes && S.notes[id]) || '').trim(); if (note) t += `我的筆記：${note.slice(0, 200)}\n`;
  t += '—— ' + MZ_APP;
  try { if (lang() === 'zh-Hans') t = toSC(t); } catch(e){}
  return t;
}
async function mzShare(id){
  mzFlushSave(); const text = mzReport(id);
  if (navigator.share){ try { await navigator.share({ text:text }); return; } catch(e){ if (e && e.name === 'AbortError') return; } }
  try { await navigator.clipboard.writeText(text); toast('已複製，貼給你想分享的那一位'); return; } catch(e){}
  prompt('請複製下面的內容', text);
}
async function mzVoices(id, onlyKey){
  let ks = (await idbKeys('rec')).map(String).filter(k => k.startsWith(id + '|'));
  if (onlyKey) ks = ks.filter(k => k === onlyKey); else ks = ks.sort().reverse().slice(0, 3).reverse();   /* 最近 3 段 */
  const out = [];
  for (const k of ks){
    const blob = await idbGet('rec', k); if (!blob) continue;
    const d = new Date(+k.split('|')[1]);
    out.push({ label:'錄音 ' + (d.getMonth() + 1) + '/' + d.getDate() + ' ' + String(d.getHours()).padStart(2, '0') + ':' + String(d.getMinutes()).padStart(2, '0'), blob:blob, type:blob.type || 'audio/webm', dur:0 });
  }
  return out;
}
async function mzChat(id, onlyKey){
  mzFlushSave();
  if (typeof CH321 === 'undefined'){ toast('聊天室功能還沒載入，請重新整理後再試'); return; }
  const st = mzCh(id), voices = await mzVoices(id, onlyKey), p = prog(id);
  if (!onlyKey && !(st.rec || '').trim() && !(st.act || '').trim() && !voices.length && !(p.steps || []).length){ toast('先寫一句領受、錄一段音，或走完一個步驟，再傳到小家'); return; }
  const L = mzLes(id), num = L.number || mzNum(id);
  let label = MZ_APP + ' 第' + num + '課'; try { if (lang() === 'zh-Hans') label = toSC(label); } catch(e){}
  CH321.open({ label:label, text:mzReport(id), voices:voices, nick:'', onSent: () => {
    st.shared = mzDay(); save();
    const e = $('#mz-shared'); if (e) e.textContent = '　✓ 已在 ' + st.shared + ' 傳到小家。';
  } });
}
function mzRecChat(k){ const id = String(k).split('|')[0]; mzChat(id, String(k)); }   /* 「語音筆記」每一段旁邊的 💬 */

/* ---------- 首頁的「記憶卡複習」 ---------- */
function mzHome(){
  mzSync(); const r = mzRoot(), total = Object.keys(r.cards).length;
  if (!total) return `<div class="card mz-c mz-home"><p class="eyebrow">記憶卡複習</p><p style="margin:0 0 10px">讀過容易忘。讀完一課，到那一課的「記憶」分頁做一次練習，再加入複習，真理就一步步存在心裡。</p><button class="btn" onclick="openLesson('${S.last || 'L40'}','mem')">看這一課的記憶練習</button></div>`;
  const due = mzDue().length, sk = r.streak.n && mzDiff(mzDay(), r.streak.d) <= 1 ? r.streak.n : 0;
  if (due) return `<div class="card mz-c mz-home"><p class="eyebrow">記憶卡複習</p><p style="margin:0 0 10px">今天有 <b class="mz-key">${Math.min(due, MZ_MAX)}</b> 張卡片到期，約三分鐘。${sk ? `已連續 ${sk} 天。` : ''}</p><button class="btn pri" onclick="mzOpen()">開始複習</button></div>`;
  const nx = mzNext(), dd = nx ? mzDiff(nx, mzDay()) : 0;
  return `<div class="card mz-c mz-home"><p class="eyebrow">記憶卡複習</p><p style="margin:0">${mzDoneToday() ? '✓ 今天的複習做完了。' : '今天沒有到期的卡片。'}${sk ? `已連續 ${sk} 天。` : ''}${nx ? `下一次：${dd <= 1 ? '明天' : dd + ' 天後'}。` : ''}</p></div>`;
}

/* ---------- 複習畫面（蓋在最上層） ---------- */
let MZ_Q = [], MZ_I = 0, MZ_ST = { ok:0, all:0 }, MZ_AGAIN = {};
async function mzOpen(){
  mzSync(); let q = mzDue(); if (!q.length){ toast('今天沒有到期的卡片'); return; }
  try { await Promise.all(Array.from(new Set(q.map(x => x.split('.')[0]))).map(i => getLesson(i))); } catch(e){}
  q = q.filter(x => mzCard(x)); if (!q.length) return;
  for (let i = q.length - 1; i > 0; i--){ const j = Math.floor(Math.random() * (i + 1)); const t = q[i]; q[i] = q[j]; q[j] = t; }   /* 不同課混著複習 */
  MZ_Q = q.slice(0, MZ_MAX); MZ_I = 0; MZ_ST = { ok:0, all:0 }; MZ_AGAIN = {};
  let ov = $('#mz-ov'); if (!ov){ ov = document.createElement('div'); ov.id = 'mz-ov'; document.body.appendChild(ov); }
  document.documentElement.style.overflow = 'hidden'; mzDraw();
}
function mzClose(){ const ov = $('#mz-ov'); if (ov) ov.remove(); document.documentElement.style.overflow = ''; try { if (CUR.tab === 'today' && !CUR.lesson) vToday(); else if (CUR.lesson) rerenderKeepScroll(); } catch(e){} }
function mzPaint(ov){ try { paintLang(ov); } catch(e){} }
function mzDraw(){
  const ov = $('#mz-ov'); if (!ov) return;
  if (MZ_I >= MZ_Q.length) return mzFinish();
  const cid = MZ_Q[MZ_I], c = mzCard(cid);
  if (!c){ MZ_I++; return mzDraw(); }
  ov.innerHTML = `<div class="mz-wrap"><div class="mz-top"><span>記憶卡複習　${MZ_I + 1} / ${MZ_Q.length}</span><button class="btn" onclick="mzClose()">關閉</button></div>
    <div class="mz-body"><p class="eyebrow">第 ${c.n} 課 · ${c.tag}</p><p class="mz-ques">${esc(c.q)}</p>`
    + (c.hint ? `<p class="mz-verse" style="opacity:.75">${c.hint}</p>` : '')
    + `<p class="muted">先在心裡（或開口）回答，再看答案。</p><button class="btn pri mz-wide" id="mz-sb" onclick="mzReveal()">看答案</button>
      <div class="mz-ans" id="mz-a">${c.a}<p style="margin:16px 0 8px"><b>你記得多少？</b></p>
      <div class="mz-gr"><button class="btn" onclick="mzAns(0)">忘了</button><button class="btn" onclick="mzAns(1)">模糊</button><button class="btn pri" onclick="mzAns(2)">記得</button></div></div></div></div>`;
  ov.scrollTop = 0; mzPaint(ov);
}
function mzReveal(){ $('#mz-a').style.display = 'block'; $('#mz-sb').style.display = 'none'; }
function mzAns(g){
  const cid = MZ_Q[MZ_I]; if (!cid) return;
  mzGrade(cid, g); MZ_ST.all++; if (g === 2) MZ_ST.ok++;
  if (g === 0 && !MZ_AGAIN[cid]){ MZ_AGAIN[cid] = 1; MZ_Q.push(cid); }   /* 忘了的，本輪結束前再來一次 */
  MZ_I++; mzDraw();
}
function mzFinish(){
  const r = mzRoot(), t = mzDay();
  if (r.streak.d !== t){ r.streak.n = (r.streak.d && mzDiff(t, r.streak.d) === 1) ? r.streak.n + 1 : 1; r.streak.d = t; }
  save();
  const ov = $('#mz-ov'); if (!ov) return; const nx = mzNext(), dd = nx ? mzDiff(nx, t) : 0;
  ov.innerHTML = `<div class="mz-wrap"><div class="mz-top"><span>今天的複習完成了</span><button class="btn" onclick="mzClose()">關閉</button></div>
    <div class="mz-body"><p class="mz-ques">看過 ${MZ_ST.all} 次，記得 ${MZ_ST.ok} 次。</p>
    <p class="muted">${r.streak.n > 1 ? `已連續 ${r.streak.n} 天。` : ''}${nx ? `下一批到期：${dd <= 0 ? '現在' : dd === 1 ? '明天' : dd + ' 天後'}。` : ''}神的話不是靠記憶力保存的，是靠祂保守的；你今天做的，只是把心再擺回祂的話面前一次。</p>
    <button class="btn pri mz-wide" onclick="mzClose()">好</button></div></div>`;
  mzPaint(ov);
}

(function(){
  if (document.getElementById('mz-css')) return;
  const st = document.createElement('style'); st.id = 'mz-css';
  st.textContent = `.depth{gap:3px;padding:4px}.depth button{padding:11px 1px;letter-spacing:0;font-size:.6em;white-space:nowrap}
.mz-c .mz-sm{font-size:.62em}.mz-verse{font-family:var(--serif);line-height:1.9;margin:0 0 8px}.mz-ref{display:block;color:var(--ink3);font-size:.78em;margin-top:6px;font-family:var(--sans)}
.mz-gap{display:inline-block;min-width:2em;border-bottom:2px solid var(--accent);color:transparent;margin:0 2px;line-height:1.2}.mz-hit{color:var(--accent)}
.mz-key{display:inline-block;font-family:var(--serif);font-size:1.5em;color:var(--accent);margin:0 2px}.mz-keys{margin:0 0 8px}
.mz-tap{cursor:pointer}.mz-tap.hid{color:transparent;background:var(--line);border-radius:10px;user-select:none}.mz-tap.hid *{color:transparent !important;border-color:transparent !important}
.mz-q{margin:10px 0 14px}.mz-ans{display:none;margin-top:10px;padding:12px 14px;background:var(--bg);border:1px dashed var(--line);border-radius:12px;font-size:.82em;line-height:1.8}
.mz-in{width:100%;box-sizing:border-box}
.rec{flex-wrap:wrap}
#mz-ov{position:fixed;inset:0;z-index:130;background:var(--bg);color:var(--ink);overflow:auto;-webkit-overflow-scrolling:touch}
#mz-ov .mz-wrap{max-width:560px;margin:0 auto;padding:calc(14px + env(safe-area-inset-top,0px)) 18px 40px;box-sizing:border-box}
#mz-ov .mz-top{display:flex;align-items:center;justify-content:space-between;gap:10px;margin-bottom:18px;font-size:.8em;color:var(--ink3)}
#mz-ov .mz-ques{font-family:var(--serif);font-size:1.15em;line-height:1.8;margin:6px 0 16px}
#mz-ov .mz-wide{display:block;width:100%;text-align:center;margin:12px 0}
#mz-ov .mz-gr{display:flex;gap:10px}#mz-ov .mz-gr .btn{flex:1;text-align:center}`;
  document.head.appendChild(st);
})();
try { if (typeof EN === 'object' && EN){ Object.assign(EN, { '記憶':'Memory', '記憶卡複習':'Memory card review', '開始錄音':'Start recording', '看答案':'Show the answer', '忘了':'Forgot', '模糊':'Fuzzy', '記得':'Remembered', '關閉':'Close', '💬 傳小家':'💬 Send to group' }); } } catch(e){}
