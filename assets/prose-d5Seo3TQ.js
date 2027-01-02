var e={texts:{article:`文章`,articleNote:`Prose 直接為原生 HTML 元素提供樣式，因此 Markdown 渲染器的輸出不需加上類別。`,answer:`對話回覆`,answerNote:`MessageContent 採用與 size="compact" 相同的排版外觀。`,blocks:`表格與程式碼`,blocksNote:`當空間放不下寬表格時，ProseTable 會橫向捲動。`,notes:`註腳`,notesNote:`點擊編號會跳至對應註腳並醒目顯示，點擊箭頭可回到原處。`,sizes:`尺寸`,title:`準時結束的會議`,lead:`大多數會議會拖得很長，是因為沒有人先決定這場會要解決什麼。`,h1:`發出邀請前先定目標`,p1:`用一句話寫出散會後會有什麼改變。如果寫不出來，改傳訊息就好。`,listTitle:`每封會議邀請都要寫明`,points:[`要決定什麼事`,`由誰做決定`,`會前要先看過的資料`],quote:`我們把週會從 60 分鐘縮短到 20 分鐘，沒有人覺得少了什麼。`,quoteBy:`陳怡君，營運總監`,h2:`從最難的議題開始`,p2Start:`前 10 分鐘是`,p2Strong:`大家精神最集中的時候`,p2End:`，需要所有人一起討論的問題要放第一順位。只跟兩個人有關的事，等其他人離開後再談。`,steps:[`說清楚待解決的問題。`,`讓每個人輪流發言一次。`,`記下結論，並標註負責人與日期。`],figure:`每週例會平均時間（分鐘）`,months:[`1 月`,`2 月`,`3 月`],answerStart:`下週您有 `,answerStrong:`3 個空檔的下午`,answerEnd:`。週二的時間最適合所有人：`,answerPoints:[`週二 14:00 至 16:00，6 人皆有空`,`週四 15:00 至 17:00，1 人外出`],answerLast:`要幫您預約週二的會議室嗎？`,tableIntro:`各方案皆有專屬的使用上限。`,plan:`方案`,people:`成員數`,storage:`儲存空間`,price:`每月`,plans:[`入門`,`團隊`,`企業`],counts:[`5`,`50`,`無上限`],space:[`10 GB`,`200 GB`,`2 TB`],prices:[`NT$0`,`NT$360`,`NT$880`],codeIntro:`從指令碼設定上限：`,notesText:`每 50 分鐘短暫休息有助於維持專注力`,notesMore:`，而且散步比喝咖啡更有效`,note1:`2026 年春季針對 214 名員工的調查。`,note2:`為期 6 週的內部實測紀錄。`,back:`返回內文`,sources:`引用來源`,sourcesNote:`ProseCitations 會把內文中的 [1] 變成來源標記，也適用於 Markdown 的轉換結果。`,place:`公司內網`},code:{article:`import { BarChart } from "./ui/chart";
import { Prose } from "./ui/prose";

export function Article() {
  return (
    <Prose>
      <h1>準時結束的會議</h1>
      <p>大多數會議會拖得很長，是因為沒有人先決定這場會要解決什麼。</p>
      <h2>發出邀請前先定目標</h2>
      <p>用一句話寫出散會後會有什麼改變。如果寫不出來，改傳訊息就好。</p>
      <h3>每封會議邀請都要寫明</h3>
      <ul>
        <li>要決定什麼事</li>
        <li>由誰做決定</li>
        <li>會前要先看過的資料</li>
      </ul>
      <blockquote>
        <p>我們把週會從 60 分鐘縮短到 20 分鐘，沒有人覺得少了什麼。</p>
        <footer>陳怡君，營運總監</footer>
      </blockquote>
      <h2>從最難的議題開始</h2>
      <p>
        前 10 分鐘是
        <em>大家精神最集中的時候</em>
        ，需要所有人一起討論的問題要放第一順位。只跟兩個人有關的事，等其他人離開後再談。
      </p>
      <ol>
        <li>說清楚待解決的問題。</li>
        <li>讓每個人輪流發言一次。</li>
        <li>記下結論，並標註負責人與日期。</li>
      </ol>
      <figure>
        <BarChart
          label="每週例會平均時間（分鐘）"
          height={180}
          xKey="month"
          xFormat={{ month: "long" }}
          config={{ minutes: { label: "每週例會平均時間（分鐘）" } }}
          data={[
            { month: new Date(2026, 0), minutes: 60 },
            { month: new Date(2026, 1), minutes: 38 },
            { month: new Date(2026, 2), minutes: 20 },
          ]}
        />
        <figcaption>每週例會平均時間（分鐘）</figcaption>
      </figure>
    </Prose>
  );
}`,"answer-in-chat":`import { Message, MessageContent } from "./ui/message";

export function AnswerInChat() {
  return (
    <Message from="agent" style={{ width: 440 }}>
      <MessageContent>
        <p>
          {"下週您有 "}
          <strong>3 個空檔的下午</strong>
          。週二的時間最適合所有人：
        </p>
        <ul>
          <li>週二 14:00 至 16:00，6 人皆有空</li>
          <li>週四 15:00 至 17:00，1 人外出</li>
        </ul>
        <p>要幫您預約週二的會議室嗎？</p>
      </MessageContent>
    </Message>
  );
}`,"table-and-code":`import { CodeBlock } from "./ui/code-block";
import { Prose, ProseTable } from "./ui/prose";

export function TableAndCode() {
  return (
    <Prose>
      <p>各方案皆有專屬的使用上限。</p>
      <ProseTable>
        <thead>
          <tr>
            <th>方案</th>
            <th>成員數</th>
            <th>儲存空間</th>
            <th>每月</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <th scope="row">入門</th>
            <td>5</td>
            <td>10 GB</td>
            <td>NT$0</td>
          </tr>
          <tr>
            <th scope="row">團隊</th>
            <td>50</td>
            <td>200 GB</td>
            <td>NT$360</td>
          </tr>
          <tr>
            <th scope="row">企業</th>
            <td>無上限</td>
            <td>2 TB</td>
            <td>NT$880</td>
          </tr>
        </tbody>
      </ProseTable>
      <p>從指令碼設定上限：</p>
      <CodeBlock
        fileName="limits.ts"
        code={\`import { setLimit } from "./plans";

await setLimit("team", { members: 50 });\`}
      />
    </Prose>
  );
}`,footnotes:`import { Prose } from "./ui/prose";

export function Footnotes() {
  return (
    <Prose>
      <p>
        每 50 分鐘短暫休息有助於維持專注力
        <sup>
          <a id="ref-1" href="#note-1">
            1
          </a>
        </sup>
        ，而且散步比喝咖啡更有效
        <sup>
          <a id="ref-2" href="#note-2">
            2
          </a>
        </sup>
      </p>
      <section data-footnotes>
        <ol>
          <li id="note-1">
            2026 年春季針對 214 名員工的調查。{" "}
            <a href="#ref-1" aria-label="返回內文">
              ↩
            </a>
          </li>
          <li id="note-2">
            為期 6 週的內部實測紀錄。{" "}
            <a href="#ref-2" aria-label="返回內文">
              ↩
            </a>
          </li>
        </ol>
      </section>
    </Prose>
  );
}`,"with-citations":`import { Prose, ProseCitations } from "./ui/prose";

export function WithCitations() {
  return (
    <Prose>
      <ProseCitations
        sources={[
          { title: "2026 年春季針對 214 名員工的調查。", place: "公司內網" },
          { title: "為期 6 週的內部實測紀錄。", place: "公司內網" },
        ]}
      >
        <p>每 50 分鐘短暫休息有助於維持專注力[1] ，而且散步比喝咖啡更有效[2]</p>
      </ProseCitations>
    </Prose>
  );
}`,sizes:`import { Prose } from "./ui/prose";

export function Sizes() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <Prose size="regular">
        <h2>發出邀請前先定目標</h2>
        <p>用一句話寫出散會後會有什麼改變。如果寫不出來，改傳訊息就好。</p>
      </Prose>
      <Prose size="compact">
        <h2>發出邀請前先定目標</h2>
        <p>用一句話寫出散會後會有什麼改變。如果寫不出來，改傳訊息就好。</p>
      </Prose>
    </div>
  );
}`}};export{e as default};