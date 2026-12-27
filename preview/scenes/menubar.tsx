import { defineTexts, useTexts } from "../src/language";
import { Scene, useBeats } from "../src/scene";
import "../../registry/ui/menu.css";
import "../../registry/ui/menubar.css";
import "./menubar.css";

export const texts = defineTexts({
  ja: {
    menus: ["ファイル", "編集", "表示"],
    items: ["元に戻す", "やり直す", "検索…"],
  },
  zh: { menus: ["文件", "编辑", "视图"], items: ["撤销", "重做", "查找…"] },
  en: { menus: ["File", "Edit", "View"], items: ["Undo", "Redo", "Find…"] },
});

export default function MenubarScene() {
  const t = useTexts(texts);
  const beat = useBeats(420, 700);
  const at = [2, 0, 1][beat];
  return (
    <Scene name="menubar" beat={beat} ground="sunken">
      <div className="pv-window">
        <div className="ui-menubar">
          {t.menus.map((menu, index) => (
            <span
              key={menu}
              className="ui-menubar__trigger"
              data-popup-open={index === 1 ? "" : undefined}
            >
              {menu}
            </span>
          ))}
        </div>
        <div className="ui-menu ui-holder">
          {t.items.map((item, index) => (
            <div
              key={item}
              className="ui-menu__item ui-hover-fade"
              data-highlighted={index === at ? "" : undefined}
            >
              {item}
              <span className="ui-menu__shortcut">
                {["⌘Z", "⇧⌘Z", "⌘F"][index]}
              </span>
            </div>
          ))}
        </div>
      </div>
    </Scene>
  );
}
