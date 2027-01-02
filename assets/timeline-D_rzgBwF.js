var e={texts:{changelog:`更新日誌`,v3Title:`背景執行匯出工作`,v3a:`準備大型檔案時仍可繼續操作`,v3b:`完成的匯出檔案會保留 7 天`,v2Title:`以連結分享請款單`,v2a:`每個連結都能設定有效期限`,v1Title:`搜尋速度提升`,v1a:`輸入時即時顯示結果`,comments:`含回覆的留言`,anna:`林雅婷`,ben:`陳冠宇`,clara:`張怡君`,me:`王柏翰`,comment1:`第 3 題同時問了兩件事，要不要拆成兩題？`,reply1:`贊成，我已經拆成兩題了。`,comment2:`截止日剛好遇到國定假日，我們順延一天吧。`,reply:`回覆`,write:`輸入回覆`,post:`傳送`,history:`紀錄變更歷程`,created:`建立了此客戶`,owner:`將負責人改為陳冠宇`,limit:`將信用額度提高至 200,000 元`,file:`附加了已簽署的合約`,ticket:`客服工單`,ask:`從今天早上開始月報表就無法下載，點開只會出現空白頁。`,internal:`內部`,note:`另外 2 個帳號也有相同錯誤，是昨晚更新後開始的。`,priority:`優先順序設為高`,answer:`我們已找出原因並正在修復，中午前您就能重新下載。`,incident:`狀態頁事件`,resolved:`已解決`,resolvedText:`登入功能已恢復正常運作 30 分鐘。`,found:`已找出原因`,foundText:`過期憑證導致無法登入，我們正在更換憑證。`,looking:`調查中`,lookingText:`部分使用者目前無法登入。`},code:{changelog:`import { Badge } from "./ui/badge";
import { DateLabel } from "./ui/date-label";
import { Prose } from "./ui/prose";
import { Timeline, TimelineItem } from "./ui/timeline";

export function Changelog() {
  return (
    <Timeline style={{ width: 520 }}>
      <TimelineItem
        title={<h3>背景執行匯出工作</h3>}
        at={<DateLabel at={new Date(2026, 11, 14).getTime()} size="small" />}
        trailing={<Badge leading={null}>3.2</Badge>}
      >
        <Prose size="compact">
          <ul>
            <li>準備大型檔案時仍可繼續操作</li>
            <li>完成的匯出檔案會保留 7 天</li>
          </ul>
        </Prose>
      </TimelineItem>
      <TimelineItem
        title={<h3>以連結分享請款單</h3>}
        at={<DateLabel at={new Date(2026, 11, 1).getTime()} size="small" />}
        trailing={<Badge leading={null}>3.1</Badge>}
      >
        <Prose size="compact">
          <ul>
            <li>每個連結都能設定有效期限</li>
          </ul>
        </Prose>
      </TimelineItem>
      <TimelineItem
        title={<h3>搜尋速度提升</h3>}
        at={<DateLabel at={new Date(2026, 10, 12).getTime()} size="small" />}
        trailing={<Badge leading={null}>3.0</Badge>}
      >
        <Prose size="compact">
          <ul>
            <li>輸入時即時顯示結果</li>
          </ul>
        </Prose>
      </TimelineItem>
    </Timeline>
  );
}`,comments:`import { useState } from "react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Timeline, TimelineItem } from "./ui/timeline";

export function Comments() {
  const [draft, setDraft] = useState("");
  const [answers, setAnswers] = useState<
    readonly { readonly text: string; readonly at: number }[]
  >([]);
  return (
    <div style={{ width: 520 }}>
      <Timeline line={false}>
        <TimelineItem
          by="林雅婷"
          face="strawberry"
          at={new Date(2026, 11, 17, 10, 24).getTime()}
          replies={
            <>
              <TimelineItem
                by="陳冠宇"
                face="mugwort"
                at={new Date(2026, 11, 17, 11, 5).getTime()}
              >
                贊成，我已經拆成兩題了。
              </TimelineItem>
              {answers.map((answer) => (
                <TimelineItem
                  key={answer.at}
                  by="王柏翰"
                  face="plain"
                  at={answer.at}
                >
                  {answer.text}
                </TimelineItem>
              ))}
            </>
          }
        >
          第 3 題同時問了兩件事，要不要拆成兩題？
        </TimelineItem>
        <TimelineItem
          by="張怡君"
          face="yuzu"
          at={new Date(2026, 11, 17, 14, 40).getTime()}
        >
          截止日剛好遇到國定假日，我們順延一天吧。
        </TimelineItem>
      </Timeline>
      <form
        style={{
          display: "flex",
          gap: "var(--space-4)",
          marginTop: "var(--space-12)",
        }}
        onSubmit={(event) => {
          event.preventDefault();
          if (draft.trim() === "") return;
          setAnswers([...answers, { text: draft.trim(), at: Date.now() }]);
          setDraft("");
        }}
      >
        <Input
          aria-label="輸入回覆"
          placeholder="輸入回覆"
          value={draft}
          onChange={(event) => setDraft(event.target.value)}
        />
        <Button type="submit" tone="secondary">
          傳送
        </Button>
      </form>
    </div>
  );
}`,history:`import { FilePlus2, Gauge, UserRoundCheck, UserRoundPlus } from "lucide-react";
import { Timeline, TimelineItem } from "./ui/timeline";

export function History() {
  return (
    <Timeline style={{ width: 520 }}>
      <TimelineItem
        icon={FilePlus2}
        by="林雅婷"
        title="附加了已簽署的合約"
        at={new Date(2026, 11, 16, 16, 12).getTime()}
      />
      <TimelineItem
        icon={Gauge}
        by="張怡君"
        title="將信用額度提高至 200,000 元"
        at={new Date(2026, 11, 9, 9, 30).getTime()}
      />
      <TimelineItem
        icon={UserRoundCheck}
        by="張怡君"
        title="將負責人改為陳冠宇"
        at={new Date(2026, 10, 27, 13, 8).getTime()}
      />
      <TimelineItem
        icon={UserRoundPlus}
        by="林雅婷"
        title="建立了此客戶"
        at={new Date(2026, 10, 24, 10, 45).getTime()}
      />
    </Timeline>
  );
}`,ticket:`import { Flag } from "lucide-react";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { Surface } from "./ui/surface";
import { Timeline, TimelineItem } from "./ui/timeline";

export function Ticket() {
  return (
    <Timeline style={{ width: 520 }}>
      <TimelineItem
        by="林雅婷"
        face="strawberry"
        at={new Date(2026, 11, 17, 8, 52).getTime()}
        actions={
          <Button tone="secondary" size="compact">
            回覆
          </Button>
        }
      >
        從今天早上開始月報表就無法下載，點開只會出現空白頁。
      </TimelineItem>
      <TimelineItem
        icon={Flag}
        title="優先順序設為高"
        at={new Date(2026, 11, 17, 8, 58).getTime()}
      />
      <TimelineItem
        by="陳冠宇"
        face="mugwort"
        at={new Date(2026, 11, 17, 9, 10).getTime()}
        trailing={<Badge>內部</Badge>}
      >
        <Surface
          tone="sunken"
          radius="control"
          style={{ padding: "var(--space-5) var(--space-6)" }}
        >
          另外 2 個帳號也有相同錯誤，是昨晚更新後開始的。
        </Surface>
      </TimelineItem>
      <TimelineItem
        by="陳冠宇"
        face="mugwort"
        at={new Date(2026, 11, 17, 9, 24).getTime()}
      >
        我們已找出原因並正在修復，中午前您就能重新下載。
      </TimelineItem>
    </Timeline>
  );
}`,incident:`import { Timeline, TimelineItem } from "./ui/timeline";

export function Incident() {
  return (
    <Timeline style={{ width: 520 }}>
      <TimelineItem
        tone="success"
        title="已解決"
        at={new Date(2026, 11, 17, 11, 40).getTime()}
      >
        登入功能已恢復正常運作 30 分鐘。
      </TimelineItem>
      <TimelineItem
        tone="warning"
        title="已找出原因"
        at={new Date(2026, 11, 17, 10, 55).getTime()}
      >
        過期憑證導致無法登入，我們正在更換憑證。
      </TimelineItem>
      <TimelineItem
        tone="danger"
        title="調查中"
        at={new Date(2026, 11, 17, 10, 32).getTime()}
      >
        部分使用者目前無法登入。
      </TimelineItem>
    </Timeline>
  );
}`}};export{e as default};