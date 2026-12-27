import { Leaf, Link } from "lucide-react";
import { Button } from "../../registry/ui/button";
import { Icon } from "../../registry/ui/icon";
import { MemberCard } from "../../registry/ui/member-card";
import { CardWallet } from "../../registry/ui/till-card";
import { defineTexts, useTexts } from "../src/language";
import { Scene, useBeats } from "../src/scene";
import "./member-card.css";

export const texts = defineTexts({
  ja: {
    first: "あおばポイント",
    second: "みなとポイント",
    shop: "そよかぜマート",
    level: "シルバー",
    link: "会員証を連携",
    points: 1240,
    worth: 1240,
    currency: "JPY",
  },
  zh: {
    first: "云杉积分",
    second: "湾畔优享",
    shop: "竹巷生鲜",
    level: "银卡",
    link: "绑定会员卡",
    points: 2300,
    worth: 23,
    currency: "CNY",
  },
  en: {
    first: "Juniper Points",
    second: "Harbor Rewards",
    shop: "Paper Lane Grocery",
    level: "Silver",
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
  const beat = useBeats(1900);
  return (
    <Scene name="member-card" beat={beat} ground="desk">
      <CardWallet
        value={beat === 1 ? "first" : undefined}
        onValueChange={nothing}
        action={
          <Button tone="plain" leading={<Icon icon={Link} size={16} />}>
            {t.link}
          </Button>
        }
      >
        <MemberCard
          value="shop"
          name={t.shop}
          mark={<Icon icon={Leaf} size={24} />}
          level={t.level}
          color="var(--color-success)"
          number="0000246813579"
        />
        <MemberCard
          value="first"
          name={t.first}
          color="var(--color-warning)"
          number="000012345678901"
          points={t.points}
          worth={t.worth}
          currency={t.currency}
        />
        <MemberCard
          value="second"
          name={t.second}
          color="var(--color-danger)"
          number="000098765432109"
        />
      </CardWallet>
    </Scene>
  );
}
