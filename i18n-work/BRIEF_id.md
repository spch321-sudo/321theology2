# 翻譯簡報：321學神神學第二冊 → Bahasa Indonesia（id）

## 任務
把 `/home/claude/work/theo2/src/<Lxx>.en.json`（英文課文，一課一檔）翻成Bahasa Indonesia，寫成 `/home/claude/work/theo2/out/id/<Lxx>.json`。
這是已出版《321學神神學》第一冊同一套做法：英文是來源，不要回頭找中文。第一冊的成品與範例：
- 範例對照：`/home/claude/work/theo2/ref_vol1_L05.en.json` ↔ `/home/claude/work/theo2/ref_vol1_L05.id.json`（先讀這一組，格式與語氣照它）
- 更多第一冊成品：`/home/claude/321theology/i18n/id/L01.json` … `L39.json`（需要查某個神學名詞第一冊怎麼譯時，用 grep 在這個資料夾找，保持一致）
- 固定標籤與用語表：`/home/claude/work/theo2/TERMS_id.txt`（英文 → Bahasa Indonesia；遇到相同英文一律照用）
- 書卷名對照：`/home/claude/321theology/i18n/id/common.json` 的 `books`

## 絕對規則
1. **結構完全相同**：JSON 的鍵、清單長度、順序都不可改。每個字串裡的 HTML 標籤與屬性（`<p>`、`<strong>`、`<a class="vs" data-ref="約14:9">`、`<span class="quote">` …）要和英文**逐一相同、同樣順序**，只翻標籤之間的文字。`data-ref` 的中文縮寫保持原樣。`full` 清單每一項的 `n`、`star` 不動，`heading` 與 `html` 要翻（標題用 TERMS 表）。
2. **聖經經文不可自己翻**：英文裡引用的經文是 World English Bible。凡是引號裡的經文，一律改成Bahasa Indonesia版本的原文——用 `python3 /home/claude/work/theo2/tools/bv.py id "John 14:9"`（英文書名，可寫 "John 3:16-18"）查出該節，**逐字**照抄。英文只引半節或用「…」省略時，就引Bahasa Indonesia版本對應的那一段並用「……」標示省略。經文出處（`ref`、連結文字）改成Bahasa Indonesia的書卷名＋章節。找不到對應節（版本節號不同）時，取最接近的節並在 NOTES 裡記下。
3. **忠實、完整、不增不減**：每一句都要翻，不可摘要、不可省略、不可合併段落、不可補充自己的解釋。數字、專有名詞（人名、地名、書名）用Bahasa Indonesia聖經通用寫法。
4. **語氣**：聖書はAYT（bv.py id）。第一冊と同じ丁寧で温かい牧会的な文体（二人称は engkau／kita など第一冊に合わせる）。書名は AYT 表記（例：Yohanes, Ibrani）。講章（sermon）是講員口語，要像人在講。
5. 神學術語在整本書前後一致；第一冊已用過的詞照第一冊。新創的重要詞彙，記在 NOTES。
6. 英文中的中文字（如有，例如 有己、無己、321、AI 智慧人）：「321」不動；「有己／無己」照第一冊Bahasa Indonesia的譯法（grep 第一冊）。

## 做法（檔案很大，一定要分批）
- 檔案很大（約 15 萬字元）。不要試圖一次輸出。先用 python 看每個鍵的大小，再**分批**：`title/q/t/v/qs/cardData/core8/live4` 一批；`full` 清單每 4–6 項一批；`sermon` 切成幾段（依 `</p>` 段落邊界）每段約 6,000–8,000 字元。
- 每批翻好就用 Write 存成 `/home/claude/work/theo2/out/id/parts_<Lxx>/NN.json`（小檔），最後用一小段 python 組裝成 `out/id/<Lxx>.json`（`ensure_ascii=False`）。組裝腳本不可改動翻譯內容。
- 全部翻譯由你自己寫出（不呼叫任何翻譯 API、不用機器翻譯套件）。
- 組裝完執行 `cd /home/claude/work/theo2 && python3 tools/validate.py id <Lxx>`，必須 PASS（錯誤 0）。警告（長度比）要看一下是否漏翻；漏翻就補。再自查：隨機抽 5 處引經文，用 bv.py 核對是否逐字相同。
- 把新詞彙、不確定處、經文對不上處寫在 `out/id/<Lxx>.NOTES.txt`。
- 最後刪掉 parts_<Lxx> 資料夾。
