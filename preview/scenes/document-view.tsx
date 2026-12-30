import {
  DocumentPage,
  DocumentRegion,
  DocumentView,
} from "../../registry/ui/document-view";
import { defineTexts, useTexts } from "../src/language";
import { Scene, useBeats } from "../src/scene";
import "./document-view.css";

export const texts = defineTexts({
  ja: {
    shop: "洋食 欅",
    lunch: "日替わり",
    lunchPrice: "¥1,400",
    coffee: "コーヒー",
    coffeePrice: "¥540",
    total: "合計",
    totalValue: "¥1,940",
  },
  zh: {
    shop: "街角小馆",
    lunch: "午市套餐",
    lunchPrice: "¥46.00",
    coffee: "美式咖啡",
    coffeePrice: "¥18.00",
    total: "合计",
    totalValue: "¥64.00",
  },
  en: {
    shop: "Corner Bistro",
    lunch: "Lunch special",
    lunchPrice: "$17.00",
    coffee: "Coffee",
    coffeePrice: "$4.40",
    total: "Total",
    totalValue: "$21.40",
  },
});

export default function DocumentViewScene() {
  const t = useTexts(texts);
  const beat = useBeats(700, 1100);
  return (
    <Scene name="document-view" beat={beat} ground="sunken">
      <DocumentView
        label={t.shop}
        hideZoom
        place={beat === 1 ? "coffee" : "total"}
        zoom={beat === 0 ? "whole" : "close"}
        magnification={1.5}
      >
        <DocumentPage shape="slip">
          <strong>{t.shop}</strong>
          <dl>
            <div>
              <dt>{t.lunch}</dt>
              <dd>{t.lunchPrice}</dd>
            </div>
            <div>
              <dt>{t.coffee}</dt>
              <dd>
                <DocumentRegion id="coffee">{t.coffeePrice}</DocumentRegion>
              </dd>
            </div>
            <div>
              <dt>{t.total}</dt>
              <dd>
                <DocumentRegion id="total">{t.totalValue}</DocumentRegion>
              </dd>
            </div>
          </dl>
        </DocumentPage>
      </DocumentView>
    </Scene>
  );
}
