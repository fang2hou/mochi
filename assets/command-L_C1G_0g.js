var e={texts:{inline:`內嵌顯示`,dialog:`對話框模式`,dialogNote:`設定 hotkey="k" 後，在 Mac 按 ⌘K，其他系統按 Ctrl+K 即可開啟。`,open:`開啟指令面板`,pages:`巢狀頁面`,pagesNote:`帶有 page 的項目會開啟同名的 CommandPage，輸入框為空時按 Backspace 或 Escape 可返回上一層。`,recent:`最近使用`,recentNote:`useRecentCommands 會將最近選取的指令儲存在瀏覽器的指定鍵值下。`,async:`伺服器搜尋`,asyncNote:`設定 shouldFilter={false} 後清單會直接顯示伺服器回傳的結果，傳入 loading 時顯示骨架畫面。`,keywords:`關鍵字搜尋`,keywordsNote:`keywords 內的詞彙也會納入比對，不分大小寫、重音符號、全形與半形及假名種類，輸入中的韓文音節也能即時比對。`,goTo:`前往`,calendar:`行事曆`,members:`成員`,invoices:`帳單`,create:`新增`,note:`新增筆記`,event:`新增行程`,invite:`邀請成員`,settings:`設定`,theme:`切換外觀`,light:`淺色`,dark:`深色`,auto:`跟隨系統`,assign:`指派給`,people:[`陳冠宇`,`林雅婷`,`張哲維`],recentGroup:`最近使用`,all:`所有指令`,searchCustomers:`搜尋客戶`,customers:[`禾豐食品`,`海灣印刷`,`青田診所`,`晴川旅遊`,`樟樹書房`,`磐石五金`],cities:[`台北`,`高雄`,`台中`,`台南`,`新竹`,`桃園`],chosen:`上次執行`,ran:`已執行範例指令`,customer:`已選客戶`,none:`尚無紀錄`,keywordsHint:`試試「發票」`,keywordsOf:{members:[`人員`,`團隊`,`同事`],invoices:[`發票`,`付款`,`請款`],theme:[`深色模式`,`主題`,`配色`],calendar:[`行程`,`排程`,`日期`]}},code:{"in-dialog":`import {
  Calendar,
  CalendarPlus,
  FileText,
  NotebookPen,
  UserPlus,
  Users,
} from "lucide-react";
import { useState } from "react";
import { Button } from "./ui/button";
import {
  Command,
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "./ui/command";
import { Shortcut } from "./ui/kbd";
import { ToastProvider, useToast } from "./ui/toast";

function Palette() {
  const toast = useToast();
  const [open, setOpen] = useState(false);
  const run = (title: string) =>
    toast.add({ title, description: "已執行範例指令" });
  return (
    <>
      <Button
        tone="secondary"
        trailing={<Shortcut keys={["mod", "K"]} />}
        onClick={() => setOpen(true)}
      >
        開啟指令面板
      </Button>
      <CommandDialog open={open} onOpenChange={setOpen} hotkey="k">
        <Command>
          <CommandInput />
          <CommandList>
            <CommandEmpty />
            <CommandGroup heading="前往">
              <CommandItem icon={Calendar} onSelect={() => run("行事曆")}>
                行事曆
              </CommandItem>
              <CommandItem icon={Users} onSelect={() => run("成員")}>
                成員
              </CommandItem>
              <CommandItem icon={FileText} onSelect={() => run("帳單")}>
                帳單
              </CommandItem>
            </CommandGroup>
            <CommandGroup heading="新增">
              <CommandItem icon={NotebookPen} onSelect={() => run("新增筆記")}>
                新增筆記
              </CommandItem>
              <CommandItem icon={CalendarPlus} onSelect={() => run("新增行程")}>
                新增行程
              </CommandItem>
              <CommandItem icon={UserPlus} onSelect={() => run("邀請成員")}>
                邀請成員
              </CommandItem>
            </CommandGroup>
          </CommandList>
        </Command>
      </CommandDialog>
    </>
  );
}

export function InDialog() {
  return (
    <ToastProvider>
      <Palette />
    </ToastProvider>
  );
}`,inline:`import {
  Calendar,
  CalendarPlus,
  FileText,
  NotebookPen,
  UserPlus,
  Users,
} from "lucide-react";
import { useState } from "react";
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "./ui/command";

export function Inline() {
  const [chosen, setChosen] = useState("尚無紀錄");
  return (
    <div style={{ width: 440 }}>
      <Command>
        <CommandInput />
        <CommandList>
          <CommandEmpty />
          <CommandGroup heading="前往">
            <CommandItem
              icon={Calendar}
              shortcut={["G", "C"]}
              onSelect={() => setChosen("行事曆")}
            >
              行事曆
            </CommandItem>
            <CommandItem
              icon={Users}
              shortcut={["G", "M"]}
              onSelect={() => setChosen("成員")}
            >
              成員
            </CommandItem>
            <CommandItem
              icon={FileText}
              shortcut={["G", "I"]}
              onSelect={() => setChosen("帳單")}
            >
              帳單
            </CommandItem>
          </CommandGroup>
          <CommandGroup heading="新增">
            <CommandItem
              icon={NotebookPen}
              shortcut={["mod", "J"]}
              onSelect={() => setChosen("新增筆記")}
            >
              新增筆記
            </CommandItem>
            <CommandItem
              icon={CalendarPlus}
              shortcut={["mod", "E"]}
              onSelect={() => setChosen("新增行程")}
            >
              新增行程
            </CommandItem>
            <CommandItem icon={UserPlus} onSelect={() => setChosen("邀請成員")}>
              邀請成員
            </CommandItem>
          </CommandGroup>
        </CommandList>
      </Command>
      <p style={{ margin: "var(--space-6) 0 0", fontSize: "var(--text-note)" }}>
        上次執行: {chosen}
      </p>
    </div>
  );
}`,"nested-pages":`import {
  CalendarPlus,
  Contrast,
  Moon,
  NotebookPen,
  Sun,
  SunMoon,
  UserRound,
} from "lucide-react";
import { useState } from "react";
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandPage,
} from "./ui/command";

export function NestedPages() {
  const [chosen, setChosen] = useState("尚無紀錄");
  return (
    <div style={{ width: 440 }}>
      <Command>
        <CommandInput />
        <CommandList>
          <CommandEmpty />
          <CommandGroup heading="設定">
            <CommandItem icon={Contrast} page="theme">
              切換外觀
            </CommandItem>
            <CommandItem icon={UserRound} page="assign">
              指派給
            </CommandItem>
          </CommandGroup>
          <CommandGroup heading="新增">
            <CommandItem
              icon={NotebookPen}
              onSelect={() => setChosen("新增筆記")}
            >
              新增筆記
            </CommandItem>
            <CommandItem
              icon={CalendarPlus}
              onSelect={() => setChosen("新增行程")}
            >
              新增行程
            </CommandItem>
          </CommandGroup>
          <CommandPage name="theme">
            <CommandItem icon={Sun} onSelect={() => setChosen("淺色")}>
              淺色
            </CommandItem>
            <CommandItem icon={Moon} onSelect={() => setChosen("深色")}>
              深色
            </CommandItem>
            <CommandItem icon={SunMoon} onSelect={() => setChosen("跟隨系統")}>
              跟隨系統
            </CommandItem>
          </CommandPage>
          <CommandPage name="assign">
            {["陳冠宇", "林雅婷", "張哲維"].map((person) => (
              <CommandItem
                key={person}
                icon={UserRound}
                onSelect={() => setChosen(person)}
              >
                {person}
              </CommandItem>
            ))}
          </CommandPage>
        </CommandList>
      </Command>
      <p style={{ margin: "var(--space-6) 0 0", fontSize: "var(--text-note)" }}>
        上次執行: {chosen}
      </p>
    </div>
  );
}`,"recently-used":`import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  useRecentCommands,
} from "./ui/command";

export function RecentlyUsed() {
  const [recent, addRecent] = useRecentCommands("recent-commands");
  const all = ["行事曆", "成員", "帳單", "新增筆記", "新增行程", "邀請成員"];
  return (
    <Command style={{ width: 440 }}>
      <CommandInput />
      <CommandList>
        <CommandEmpty />
        <CommandGroup heading="最近使用" hideOnSearch>
          {recent.map((name) => (
            <CommandItem key={name} onSelect={() => addRecent(name)}>
              {name}
            </CommandItem>
          ))}
        </CommandGroup>
        <CommandGroup heading="所有指令">
          {all.map((name) => (
            <CommandItem key={name} onSelect={() => addRecent(name)}>
              {name}
            </CommandItem>
          ))}
        </CommandGroup>
      </CommandList>
    </Command>
  );
}`,"server-results":`import { useEffect, useState } from "react";
import {
  Command,
  CommandEmpty,
  CommandInput,
  CommandItem,
  CommandList,
} from "./ui/command";

export function ServerResults() {
  const [chosen, setChosen] = useState("尚無紀錄");
  const [query, setQuery] = useState("");
  const [answered, setAnswered] = useState("");
  useEffect(() => {
    const timer = setTimeout(() => setAnswered(query), 600);
    return () => clearTimeout(timer);
  }, [query]);
  return (
    <div style={{ width: 440 }}>
      <Command value={query} onValueChange={setQuery} shouldFilter={false}>
        <CommandInput placeholder="搜尋客戶" />
        <CommandList loading={query !== answered}>
          <CommandEmpty />
          {[
            "禾豐食品",
            "海灣印刷",
            "青田診所",
            "晴川旅遊",
            "樟樹書房",
            "磐石五金",
          ].map(
            (customer, index) =>
              customer.toLowerCase().includes(answered.toLowerCase()) && (
                <CommandItem
                  key={customer}
                  description={
                    ["台北", "高雄", "台中", "台南", "新竹", "桃園"][index]
                  }
                  onSelect={() => setChosen(customer)}
                >
                  {customer}
                </CommandItem>
              ),
          )}
        </CommandList>
      </Command>
      <p style={{ margin: "var(--space-6) 0 0", fontSize: "var(--text-note)" }}>
        已選客戶: {chosen}
      </p>
    </div>
  );
}`,"other-words":`import { Calendar, Contrast, FileText, Users } from "lucide-react";
import { useState } from "react";
import {
  Command,
  CommandEmpty,
  CommandInput,
  CommandItem,
  CommandList,
} from "./ui/command";

export function OtherWords() {
  const [chosen, setChosen] = useState("尚無紀錄");
  return (
    <div style={{ width: 440 }}>
      <Command>
        <CommandInput placeholder="試試「發票」" />
        <CommandList>
          <CommandEmpty />
          <CommandItem
            icon={Calendar}
            keywords={["行程", "排程", "日期"]}
            onSelect={() => setChosen("行事曆")}
          >
            行事曆
          </CommandItem>
          <CommandItem
            icon={Users}
            keywords={["人員", "團隊", "同事"]}
            onSelect={() => setChosen("成員")}
          >
            成員
          </CommandItem>
          <CommandItem
            icon={FileText}
            keywords={["發票", "付款", "請款"]}
            onSelect={() => setChosen("帳單")}
          >
            帳單
          </CommandItem>
          <CommandItem
            icon={Contrast}
            keywords={["深色模式", "主題", "配色"]}
            onSelect={() => setChosen("切換外觀")}
          >
            切換外觀
          </CommandItem>
        </CommandList>
      </Command>
      <p style={{ margin: "var(--space-6) 0 0", fontSize: "var(--text-note)" }}>
        上次執行: {chosen}
      </p>
    </div>
  );
}`}};export{e as default};