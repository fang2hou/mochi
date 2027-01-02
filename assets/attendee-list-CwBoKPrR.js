var e={texts:{before:`寄出邀請前`,beforeNote:`有空的成員維持低調顯示，busy、off 與 night 則會醒目標示。`,answers:`陸續收到回覆`,answersNote:`新狀態會原地淡入切換，並交由螢幕閱讀器朗讀。`,note:`附帶留言的回覆`,noteNote:`傳入 note 後會取代原本的城市與當地時間。`,again:`重新播放`,priya:`陳雅婷`,grace:`林冠宇`,daniel:`張哲維`,mateo:`周子軒`,here:`台北`,london:`舊金山`,tokyo:`柏林`,hereTime:`週三 14:00`,londonTime:`週二 22:00`,tokyoTime:`週三 07:00`,leaves:`我半小時後得先離開`},code:{"before-sending":`import { AttendeeList } from "./ui/attendee-list";

export function BeforeSending() {
  return (
    <AttendeeList
      style={{ width: 360 }}
      people={[
        {
          id: "priya",
          name: "陳雅婷",
          place: "台北",
          time: "週三 14:00",
          state: "free",
        },
        {
          id: "grace",
          name: "林冠宇",
          place: "台北",
          time: "週三 14:00",
          state: "busy",
        },
        {
          id: "daniel",
          name: "張哲維",
          place: "柏林",
          time: "週三 07:00",
          state: "off",
        },
        {
          id: "mateo",
          name: "周子軒",
          face: "yuzu",
          place: "舊金山",
          time: "週二 22:00",
          state: "night",
        },
      ]}
    />
  );
}`,answers:`import { useEffect, useState } from "react";
import { AttendeeList } from "./ui/attendee-list";
import { Button } from "./ui/button";

export function Answers() {
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (count === 3) return undefined;
    const timer = window.setTimeout(() => setCount(count + 1), 1200);
    return () => window.clearTimeout(timer);
  }, [count]);
  return (
    <div style={{ display: "grid", gap: "var(--space-8)", width: 360 }}>
      <AttendeeList
        people={[
          {
            id: "priya",
            name: "陳雅婷",
            state: count > 0 ? "accepted" : "waiting",
          },
          {
            id: "grace",
            name: "林冠宇",
            state: count > 1 ? "accepted" : "waiting",
          },
          {
            id: "mateo",
            name: "周子軒",
            face: "yuzu",
            state: count > 2 ? "accepted" : "waiting",
          },
        ]}
      />
      <Button
        tone="quiet"
        onClick={() => setCount(0)}
        style={{ justifySelf: "start" }}
      >
        重新播放
      </Button>
    </div>
  );
}`,"with-words":`import { AttendeeList } from "./ui/attendee-list";

export function WithWords() {
  return (
    <AttendeeList
      style={{ width: 360 }}
      people={[
        { id: "grace", name: "林冠宇", state: "accepted" },
        {
          id: "daniel",
          name: "張哲維",
          state: "declined",
          note: "我半小時後得先離開",
        },
      ]}
    />
  );
}`}};export{e as default};