import type { Script } from "./chat-script";
import { defineTexts } from "./define-texts";
import type { BackId, HotelId, OutboundId, TripPlace } from "./trip-times";

export interface TripTexts {
  readonly title: string;
  readonly note: string;
  readonly ask: string;
  // Of the money, as ISO code.
  readonly currency: string;
  readonly sign: string;
  readonly prices: Readonly<Record<OutboundId | BackId | HotelId, number>>;
  // One ride within the city.
  readonly fare: number;
  readonly places: { readonly home: string; readonly away: string };
  readonly stops: Readonly<Record<TripPlace, string>>;
  readonly trains: Readonly<Record<OutboundId | BackId, string>>;
  readonly hotels: Readonly<
    Record<HotelId, { readonly name: string; readonly note: string }>
  >;
  readonly fromCustomer: (time: string) => string;
  readonly arrives: (time: string) => string;
  readonly earlier: (time: string) => string;
  readonly later: (time: string) => string;
  readonly samePrice: string;
  readonly soldOut: string;
  readonly chooseOut: string;
  readonly chooseHotel: string;
  readonly chooseBack: string;
  readonly tight: string;
  readonly takeTrain: (time: string) => string;
  readonly total: string;
  // `rides` is paid on the way.
  readonly until: (rides: string) => string;
  readonly book: (sum: string) => string;
  readonly gone: (hotel: string) => string;
  readonly goneNote: string;
  readonly take: (hotel: string) => string;
  readonly change: (refund: string) => string;
  readonly changeNote: string;
  readonly changed: string;
  readonly booked: string;
  readonly train: string;
  readonly seat: string;
  readonly seats: { readonly out: string; readonly back: string };
  readonly nights: string;
  readonly numbers: {
    readonly out: string;
    readonly back: string;
    // Each hotel has numbers of its own.
    readonly hotels: Readonly<Record<HotelId, string>>;
    readonly changed: string;
  };
  readonly toCalendar: string;
  readonly inCalendar: string;
  readonly scripts: Readonly<Record<string, Script>>;
}

export const tripTexts = defineTexts<TripTexts>({
  ja: {
    title: "出張の手配",
    note: "往復の列車、ホテル、訪問先での2日間の予定をひとつの旅程にまとめます。一部を変えると前後も連動して切り替わります。",
    ask: "来週の水曜と木曜、金沢の白帆食品へ行きます。水曜の13時に打ち合わせ、木曜の10時に倉庫見学です。ホテルは1泊16,000円以下、行きの列車は10時以降にしてください。",
    currency: "JPY",
    sign: "¥",
    prices: {
      o1: 13400,
      o2: 14200,
      o3: 14200,
      b1: 13800,
      b2: 14200,
      b3: 12800,
      e1: 14800,
      e2: 14200,
      e3: 12800,
      h1: 14500,
      h2: 15400,
      h3: 11200,
    },
    fare: 250,
    places: { home: "東京", away: "金沢" },
    stops: {
      out: "金沢行きの列車",
      toCustomer: "バスで白帆食品へ",
      meeting: "白帆食品で打ち合わせ",
      toHotel: "バスでホテルへ",
      hotel: "ホテル",
      night: "チェックアウト",
      toTour: "バスで白帆食品へ",
      tour: "倉庫見学",
      toStation: "バスで金沢駅へ",
      back: "東京行きの列車",
    },
    trains: {
      o1: "あおばね 118号",
      o2: "あおばね 122号",
      o3: "あおばね 126号",
      b1: "あおばね 157号",
      b2: "あおばね 163号",
      b3: "あおばね 169号",
      e1: "あおばね 171号",
      e2: "あおばね 175号",
      e3: "あおばね 179号",
    },
    hotels: {
      h1: { name: "ホテル湊テラス", note: "朝食付き" },
      h2: { name: "ホテル葵コート", note: "朝食付き" },
      h3: { name: "柳橋イン", note: "素泊まり" },
    },
    fromCustomer: (time) => `訪問先から${time}`,
    arrives: (time) => `${time}着`,
    earlier: (time) => `${time}早い`,
    later: (time) => `${time}遅い`,
    samePrice: "同額",
    soldOut: "満室",
    chooseOut: "金沢行きの列車",
    chooseHotel: "ホテル",
    chooseBack: "東京行きの列車",
    tight: "少し遅れると打ち合わせに間に合いません。",
    takeTrain: (time) => `${time}発にする`,
    total: "合計",
    until: (rides) =>
      `1月18日（月）18:00までキャンセル無料。うち${rides}は現地のバス代（現地払い）です。`,
    book: (sum) => `${sum}で列車とホテルを予約`,
    gone: (hotel) => `${hotel}の最後の1室が埋まりました`,
    goneNote:
      "列車を含め、予約はまだ確定していません。条件にいちばん近いホテルは次のとおりです。",
    take: (hotel) => `${hotel}にする`,
    change: (refund) => `ホテルをキャンセルして列車を変更（${refund}返金）`,
    changeNote:
      "ホテルを無料でキャンセルし、帰りのきっぷを水曜日に変更します。",
    changed: "変更済み",
    booked: "予約済み",
    train: "列車",
    seat: "座席",
    seats: { out: "4号車 12A席", back: "6号車 7D席" },
    nights: "1泊 1名",
    numbers: {
      out: "AO-48C7Q2",
      back: "AO-51F3KD",
      hotels: { h1: "MT-20714", h2: "AC-31852", h3: "YI-40967" },
      changed: "AO-60B8MX",
    },
    toCalendar: "カレンダーに追加",
    inCalendar: "カレンダーに追加済み",
    scripts: {
      "来週の水曜と木曜、金沢の白帆食品へ行きます。水曜の13時に打ち合わせ、木曜の10時に倉庫見学です。ホテルは1泊16,000円以下、行きの列車は10時以降にしてください。":
        {
          steps: [
            {
              plan: "両日の列車を比較しています",
              result: "23本の列車を比較しました",
              ms: 1900,
            },
            {
              plan: "16,000円以下のホテルを探しています",
              result: "条件に合うホテルが3軒見つかりました",
              detail: "いずれも無料でキャンセルできます。",
              ms: 1700,
            },
            {
              plan: "現地の移動ルートを組み合わせています",
              result: "5区間の移動ルートを組み立てました",
              ms: 1300,
            },
          ],
          text: "2日間の旅程をまとめました。10時以降の列車だと打ち合わせ前の余裕だけ少し短めです。列車とホテルは旅程の画面からそのまま変更できます。",
          work: { kind: "trip" },
        },
      booked: {
        steps: [
          {
            plan: "きっぷと予約控えを取得しています",
            result: "きっぷと予約控えを取得しました",
            ms: 1200,
          },
        ],
        text: "合計 **{sum}** で予約が完了しました。きっぷとホテルの控えです。",
        work: {
          kind: "bookings",
          given: { out: "{out}", back: "{back}", hotel: "{hotel}" },
          isResult: true,
        },
        next: ["倉庫見学がなくなりました。水曜の夜に帰りたいです。"],
      },
      "倉庫見学がなくなりました。水曜の夜に帰りたいです。": {
        steps: [
          {
            plan: "予約の変更条件を確認しています",
            result: "ホテルも帰りの列車も変更できます",
            ms: 1500,
          },
        ],
        text: "追加料金なしで変更できます。宿泊を外した日帰りの旅程は次のとおりです。",
        work: {
          kind: "trip",
          without: ["night"],
          given: { out: "{out}", back: "{back}", hotel: "{hotel}" },
        },
      },
      changed: {
        steps: [
          {
            plan: "予約を変更しています",
            result: "予約を変更しました",
            ms: 1400,
          },
        ],
        text: "変更しました。ホテルはキャンセルされ、5日以内にカードへ **{refund}** が返金されます。水曜の{home}に東京着です。",
        work: {
          kind: "bookings",
          without: ["night"],
          given: { out: "{out}", back: "{back}", hotel: "{hotel}" },
          isResult: true,
        },
      },
    },
  },
  zh: {
    title: "差旅行程",
    note: "把往返车票、酒店和两天的客户拜访串成一条完整行程，改动其中一处，其余安排自动联动。",
    ask: "下周三、周四我要去长沙的澄湾食品，周三下午 1 点开会，周四上午 10 点看仓库。酒店预算 500 以内，去程别买 10 点前的车。",
    currency: "CNY",
    sign: "¥",
    prices: {
      o1: 288,
      o2: 316,
      o3: 316,
      b1: 302,
      b2: 316,
      b3: 274,
      e1: 338,
      e2: 316,
      e3: 274,
      h1: 458,
      h2: 488,
      h3: 368,
    },
    fare: 4,
    places: { home: "广州", away: "长沙" },
    stops: {
      out: "前往长沙的列车",
      toCustomer: "乘地铁前往澄湾食品",
      meeting: "在澄湾食品开会",
      toHotel: "乘地铁去酒店",
      hotel: "酒店",
      night: "退房",
      toTour: "乘地铁前往澄湾食品",
      tour: "参观仓库",
      toStation: "乘地铁去车站",
      back: "返回广州的列车",
    },
    trains: {
      o1: "岭湘 118",
      o2: "岭湘 122",
      o3: "岭湘 126",
      b1: "岭湘 157",
      b2: "岭湘 163",
      b3: "岭湘 169",
      e1: "岭湘 171",
      e2: "岭湘 175",
      e3: "岭湘 179",
    },
    hotels: {
      h1: { name: "汀兰酒店", note: "含早餐" },
      h2: { name: "栖梧酒店", note: "含早餐" },
      h3: { name: "青石酒店", note: "不含早餐" },
    },
    fromCustomer: (time) => `距客户 ${time}`,
    arrives: (time) => `${time} 到达`,
    earlier: (time) => `早 ${time}`,
    later: (time) => `晚 ${time}`,
    samePrice: "价格相同",
    soldOut: "已订完",
    chooseOut: "前往长沙的列车",
    chooseHotel: "酒店",
    chooseBack: "返回广州的列车",
    tight: "路上稍微耽搁一点就会迟到。",
    takeTrain: (time) => `改乘 ${time} 那趟`,
    total: "合计",
    until: (rides) =>
      `1月18日周一 18:00 前可免费取消。其中 ${rides} 为市内地铁车费，乘车时现付。`,
    book: (sum) => `预订车票和酒店 ${sum}`,
    gone: (hotel) => `${hotel}最后一间刚被订走`,
    goneNote: "所有项目均未下单，车票也还没出票。这家和你刚才选的最接近：",
    take: (hotel) => `改选${hotel}`,
    change: (refund) => `取消酒店并改签车票，退回 ${refund}`,
    changeNote: "免费取消酒店，并将返程车票改到周三晚上。",
    changed: "已变更",
    booked: "已预订",
    train: "车次",
    seat: "座位",
    seats: { out: "4 车 12A", back: "6 车 7D" },
    nights: "1 晚，1 人入住",
    numbers: {
      out: "LX-48C7Q2",
      back: "LX-51F3KD",
      hotels: { h1: "TL-20714", h2: "QW-31852", h3: "QS-40967" },
      changed: "LX-60B8MX",
    },
    toCalendar: "加入日历",
    inCalendar: "已加入日历",
    scripts: {
      "下周三、周四我要去长沙的澄湾食品，周三下午 1 点开会，周四上午 10 点看仓库。酒店预算 500 以内，去程别买 10 点前的车。":
        {
          steps: [
            {
              plan: "正在比对两天的往返车次",
              result: "已比对 23 趟列车",
              ms: 1900,
            },
            {
              plan: "正在筛选 500 元以内的酒店",
              result: "找到 3 家符合条件的酒店",
              detail: "三家均可免费取消。",
              ms: 1700,
            },
            {
              plan: "正在衔接市内地铁行程",
              result: "已排好 5 段市内交通",
              ms: 1300,
            },
          ],
          text: "两天的行程排好了。只是 10 点后出发的话，赶去开会的时间会比较紧。车次和酒店都可以直接在行程里点开换。",
          work: { kind: "trip" },
        },
      booked: {
        steps: [
          {
            plan: "正在出票并获取确认单",
            result: "已获取车票与酒店确认单",
            ms: 1200,
          },
        ],
        text: "全部订好了，共 **{sum}**。这是你的车票和酒店预订信息。",
        work: {
          kind: "bookings",
          given: { out: "{out}", back: "{back}", hotel: "{hotel}" },
          isResult: true,
        },
        next: ["仓库不看了，我想周三晚上直接回来。"],
      },
      "仓库不看了，我想周三晚上直接回来。": {
        steps: [
          {
            plan: "正在核对退改规则",
            result: "酒店和返程车票均可免费退改",
            ms: 1500,
          },
        ],
        text: "可以改，而且没有额外费用。去掉住宿后行程是这样：",
        work: {
          kind: "trip",
          without: ["night"],
          given: { out: "{out}", back: "{back}", hotel: "{hotel}" },
        },
      },
      changed: {
        steps: [
          {
            plan: "正在退订酒店并改签车票",
            result: "已完成预订变更",
            ms: 1400,
          },
        ],
        text: "改好了。酒店已取消，**{refund}** 会在五个工作日内原路退回。你周三 {home} 就能回到广州。",
        work: {
          kind: "bookings",
          without: ["night"],
          given: { out: "{out}", back: "{back}", hotel: "{hotel}" },
          isResult: true,
        },
      },
    },
  },
  en: {
    title: "Business trip",
    note: "Trains, a hotel, and two days with a client come together in one timeline. Change one part and the rest adjusts.",
    ask: "I’m visiting Harbor Lane Foods in Baltimore next Wednesday and Thursday. We’re meeting Wednesday at 1 PM, with a warehouse tour Thursday at 10 AM. Keep the hotel up to $220, and no train before 10 AM please.",
    currency: "USD",
    sign: "$",
    prices: {
      o1: 98,
      o2: 112,
      o3: 112,
      b1: 104,
      b2: 112,
      b3: 89,
      e1: 124,
      e2: 112,
      e3: 89,
      h1: 198,
      h2: 209,
      h3: 164,
    },
    fare: 2,
    places: { home: "New York", away: "Baltimore" },
    stops: {
      out: "Train to Baltimore",
      toCustomer: "Light rail to Harbor Lane",
      meeting: "Meeting at Harbor Lane",
      toHotel: "Light rail to the hotel",
      hotel: "Hotel",
      night: "Check out",
      toTour: "Light rail to Harbor Lane",
      tour: "Warehouse tour",
      toStation: "Light rail to the station",
      back: "Train to New York",
    },
    trains: {
      o1: "Northline 118",
      o2: "Northline 122",
      o3: "Northline 126",
      b1: "Northline 157",
      b2: "Northline 163",
      b3: "Northline 169",
      e1: "Northline 171",
      e2: "Northline 175",
      e3: "Northline 179",
    },
    hotels: {
      h1: { name: "Pier House", note: "Breakfast included" },
      h2: { name: "The Chandler", note: "Breakfast included" },
      h3: { name: "Mill Street Inn", note: "No breakfast" },
    },
    fromCustomer: (time) => `${time} from the client`,
    arrives: (time) => `Arrives ${time}`,
    earlier: (time) => `${time} earlier`,
    later: (time) => `${time} later`,
    samePrice: "Same price",
    soldOut: "Sold out",
    chooseOut: "Train to Baltimore",
    chooseHotel: "Hotel",
    chooseBack: "Train to New York",
    tight: "Any small delay puts you in late.",
    takeTrain: (time) => `Take the ${time} instead`,
    total: "Total",
    until: (rides) =>
      `Free cancellation until Monday, January 18 at 18:00. Includes ${rides} for local light rail, paid as you go.`,
    book: (sum) => `Book trains and hotel for ${sum}`,
    gone: (hotel) => `The last room at ${hotel} just sold out`,
    goneNote:
      "Nothing has been booked yet, including the trains. Here is the closest option:",
    take: (hotel) => `Choose ${hotel}`,
    change: (refund) => `Cancel hotel and change train for ${refund} back`,
    changeNote:
      "Cancels the hotel for free and moves your return train to Wednesday evening.",
    changed: "Updated",
    booked: "Booked",
    train: "Train",
    seat: "Seat",
    seats: { out: "Car 4, 12A", back: "Car 6, 7D" },
    nights: "1 night, 1 guest",
    numbers: {
      out: "NL-48C7Q2",
      back: "NL-51F3KD",
      hotels: { h1: "PH-20714", h2: "TC-31852", h3: "MS-40967" },
      changed: "NL-60B8MX",
    },
    toCalendar: "Add to calendar",
    inCalendar: "Added to calendar",
    scripts: {
      "I’m visiting Harbor Lane Foods in Baltimore next Wednesday and Thursday. We’re meeting Wednesday at 1 PM, with a warehouse tour Thursday at 10 AM. Keep the hotel up to $220, and no train before 10 AM please.":
        {
          steps: [
            {
              plan: "Comparing trains for both days",
              result: "Compared 23 trains",
              ms: 1900,
            },
            {
              plan: "Searching hotels up to $220",
              result: "Found 3 hotels within budget",
              detail: "All three include free cancellation.",
              ms: 1700,
            },
            {
              plan: "Mapping local transfers",
              result: "Timed 5 local connections",
              ms: 1300,
            },
          ],
          text: "Here’s a plan that fits both days. Leaving after 10:00 makes the transfer to Wednesday’s meeting tight, though. You can swap any train or the hotel right in the timeline.",
          work: { kind: "trip" },
        },
      booked: {
        steps: [
          { plan: "Retrieving tickets", result: "Retrieved tickets", ms: 1200 },
        ],
        text: "All set, booked for **{sum}**. Here are your rail tickets and hotel confirmation.",
        work: {
          kind: "bookings",
          given: { out: "{out}", back: "{back}", hotel: "{hotel}" },
          isResult: true,
        },
        next: [
          "The warehouse tour is off. I’d rather head back Wednesday evening.",
        ],
      },
      "The warehouse tour is off. I’d rather head back Wednesday evening.": {
        steps: [
          {
            plan: "Checking booking terms",
            result: "Hotel and return ticket can still be changed",
            ms: 1500,
          },
        ],
        text: "That works, and there’s no fee to switch. Here’s how the trip looks without the overnight stay:",
        work: {
          kind: "trip",
          without: ["night"],
          given: { out: "{out}", back: "{back}", hotel: "{hotel}" },
        },
      },
      changed: {
        steps: [
          { plan: "Updating bookings", result: "Updated bookings", ms: 1400 },
        ],
        text: "Done. The hotel is canceled, and **{refund}** goes back to your card within five days. You’ll be back in New York Wednesday at {home}.",
        work: {
          kind: "bookings",
          without: ["night"],
          given: { out: "{out}", back: "{back}", hotel: "{hotel}" },
          isResult: true,
        },
      },
    },
  },
});
