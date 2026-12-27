import { Coffee, Link, Pill, Plane, ShoppingBasket } from "lucide-react";
import { Button } from "../../registry/ui/button";
import { Icon } from "../../registry/ui/icon";
import { MemberCard } from "../../registry/ui/member-card";
import { CardWallet } from "../../registry/ui/till-card";
import { defineTexts, useTexts } from "../src/language";
import { Scene, useBeats } from "../src/scene";
import "./member-card.css";

export const texts = defineTexts({
  ja: {
    market: "ヤオトモ",
    drug: "セガワ薬局",
    airline: "青葉航空マイレージ",
    level: "シルバー",
    country: "JP",
    number: "2904718360527418",
    link: "会員証を連携",
    points: 1240,
    worth: 1240,
    currency: "JPY",
  },
  zh: {
    market: "民丰超市",
    drug: "九点咖啡",
    airline: "鸿雁俱乐部",
    level: "银卡",
    country: "CN",
    number: "2908610374925186",
    link: "绑定会员卡",
    points: 2300,
    worth: 23,
    currency: "CNY",
  },
  en: {
    market: "Mabry's Market",
    drug: "Sutton Drugs",
    airline: "NorthAir Miles",
    level: "Silver",
    country: "US",
    number: "441820365517",
    link: "Link a card",
    points: 1240,
    worth: 12.4,
    currency: "USD",
  },
});

const nothing = () => undefined;

// A card comes out of the pocket to the scanner, and goes back.
export default function MemberCardScene() {
  const t = useTexts(texts);
  const country: string = t.country;
  const beat = useBeats(1900);
  return (
    <Scene name="member-card" beat={beat} ground="desk">
      <CardWallet
        value={beat === 1 ? "market" : undefined}
        onValueChange={nothing}
        action={
          <Button
            tone="plain"
            size="small"
            leading={<Icon icon={Link} size={16} />}
          >
            {t.link}
          </Button>
        }
      >
        <MemberCard
          value="airline"
          name={t.airline}
          mark={<Icon icon={Plane} size={24} />}
          level={t.level}
          color="var(--color-series-4)"
          number="290481736"
        />
        <MemberCard
          value="market"
          name={t.market}
          mark={<Icon icon={ShoppingBasket} size={24} />}
          color="var(--color-success)"
          number={t.number}
          points={t.points}
          worth={t.worth}
          currency={t.currency}
        />
        <MemberCard
          value="drug"
          name={t.drug}
          mark={<Icon icon={country === "CN" ? Coffee : Pill} size={24} />}
          color="var(--color-ai)"
          number={t.number}
        />
      </CardWallet>
    </Scene>
  );
}
