import { useEffect, useRef } from "react";
import { AddressPanel } from "../../registry/ui/address-panel";
import { AddressPath } from "../../registry/ui/address-path";
import { FieldBox } from "../../registry/ui/field-box";
import { defineTexts, useTexts } from "../src/language";
import { Scene, useBeats } from "../src/scene";
import "../../registry/ui/address-field.css";
import "../../registry/ui/popover.css";
import "./address-field.css";

export const texts = defineTexts({
  ja: {
    path: ["東京都", "渋谷区", "神宮前"],
    names: ["神南", "神宮前", "渋谷", "代々木", "恵比寿"],
  },
  zh: {
    path: ["浙江省", "杭州市", "西湖区"],
    names: ["上城区", "西湖区", "拱墅区", "滨江区", "萧山区"],
  },
  en: {
    path: ["Tokyo", "Shibuya", "Jingumae"],
    names: ["Jinnan", "Jingumae", "Shibuya", "Yoyogi", "Ebisu"],
  },
});

const ignore = () => undefined;

// The last piece lies where its name stands in the panel, as long as it has not been pressed.
function useWay() {
  const stage = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const piece = stage.current?.querySelector<HTMLElement>(
      ".ui-address-path__piece:last-child",
    );
    const name = stage.current?.querySelector<HTMLElement>(
      "[data-selected] .ui-address-choice__name",
    );
    if (!piece || !name || !stage.current) return;
    const zoom = Number(getComputedStyle(stage.current).zoom) || 1;
    const from = name.getBoundingClientRect();
    const to = piece.getBoundingClientRect();
    stage.current.style.setProperty(
      "--way-x",
      `${(from.left + from.width / 2 - to.left - to.width / 2) / zoom}px`,
    );
    stage.current.style.setProperty(
      "--way-y",
      `${(from.top + from.height / 2 - to.top - to.height / 2) / zoom}px`,
    );
  }, []);
  return stage;
}

export default function AddressFieldScene() {
  const t = useTexts(texts);
  const beat = useBeats(420, 1100);
  const stage = useWay();
  const path = t.path.map((name) => ({ name }));
  const above = path.slice(0, -1);
  return (
    <Scene name="address-field" beat={beat} ground="gold">
      <div ref={stage} className="pv-destination">
        <FieldBox
          size="large"
          data-popup-open
          className="ui-address-field__box"
        >
          <span className="ui-address-field__row">
            <AddressPath
              path={path}
              postalCode=""
              language=""
              onPiece={ignore}
              onPostalCode={ignore}
              onLeave={ignore}
            />
          </span>
        </FieldBox>
        <div className="ui-popover ui-address-panel">
          <AddressPanel
            id="destination"
            label={t.path[0] ?? ""}
            language=""
            stage="names"
            groups={[
              {
                choices: t.names.map((name) => ({
                  path: [...above, { name }],
                  shown: 1,
                })),
              },
            ]}
            chosen={path.at(-1)?.name}
            isLoading={false}
            onActive={ignore}
            onChoose={ignore}
          />
        </div>
      </div>
    </Scene>
  );
}
