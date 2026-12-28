import { Heart } from "lucide-react";
import { HeartFilled } from "lucide-extended-react";
import { Card, CardActions, CardMedia } from "../../registry/ui/card";
import { Icon } from "../../registry/ui/icon";
import { Price } from "../../registry/ui/price";
import { Toggle } from "../../registry/ui/toggle";
import { defineTexts, useTexts } from "../src/language";
import { Scene, useBeats } from "../src/scene";
import "./product-listing.css";

export const texts = defineTexts({
  ja: {
    save: "お気に入りに追加",
    sweater: "ウールセーター",
    shirt: "オックスシャツ",
    beanie: "リブニット帽",
    currency: "JPY",
    prices: [9800, 6800, 3200],
  },
  zh: {
    save: "加入收藏",
    sweater: "羔羊毛毛衣",
    shirt: "牛津纺衬衫",
    beanie: "罗纹针织帽",
    currency: "CNY",
    prices: [459, 329, 139],
  },
  en: {
    save: "Save for later",
    sweater: "Lambswool sweater",
    shirt: "Oxford shirt",
    beanie: "Ribbed beanie",
    currency: "USD",
    prices: [84, 58, 28],
  },
});

interface GoodsProps {
  readonly price: number;
  readonly color: string;
  readonly body: string;
  readonly seams: string;
  readonly isSaved?: boolean;
}

function Goods({ price, color, body, seams, isSaved = false }: GoodsProps) {
  const t = useTexts(texts);
  return (
    <Card size="small">
      <CardMedia ratio={4 / 3}>
        <svg className="pv-shelf__picture" viewBox="0 0 200 200" aria-hidden>
          <path fill={color} d={body} />
          <path className="pv-shelf__seams" d={seams} />
        </svg>
        <CardActions>
          <Toggle
            label={t.save}
            size="small"
            pressed={isSaved}
            pressedIcon={<Icon icon={HeartFilled} />}
          >
            <Icon icon={Heart} />
          </Toggle>
        </CardActions>
      </CardMedia>
      <Price amount={price} currency={t.currency} />
    </Card>
  );
}

export default function ProductListingScene() {
  const t = useTexts(texts);
  const beat = useBeats(1500);
  return (
    <Scene name="product-listing" beat={beat} ground="desk">
      <div className="pv-shelf">
        <Goods
          price={t.prices[0]!}
          color="#b9694a"
          body="M78 42 52 56 32 146l22 6 14-50v62h64v-62l14 50 22-6-20-90-26-14c-5 9-13 13-22 13s-17-4-22-13Z"
          seams="M78 42c3 14 12 21 22 21s19-7 22-21M35 135l22 6M165 135l-22 6M68 152h64"
        />
        <Goods
          price={t.prices[1]!}
          color="#a9b9a0"
          body="M80 40 54 52 34 142l19 6 15-52v68h64V96l15 52 19-6-20-90-26-12-20 10Z"
          seams="M80 40l20 22 20-22M80 40l-7 14 15 13 12-5M120 40l7 14-15 13-12-5M100 62v102M68 96l3-22M132 96l-3-22"
          isSaved={beat === 1}
        />
        <Goods
          price={t.prices[2]!}
          color="#d1a24a"
          body="M50 116c0-46 20-70 50-70s50 24 50 70v26a8 8 0 0 1-8 8H58a8 8 0 0 1-8-8Z"
          seams="M50 116h100M68 116v34M84 116v34M100 116v34M116 116v34M132 116v34M80 112c0-28 6-48 20-64M120 112c0-28-6-48-20-64"
        />
      </div>
    </Scene>
  );
}
