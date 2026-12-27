import type { Script, SentFile } from "./chat-script";
import { defineTexts } from "./language";

export type SuggestionIcon = "minutes" | "trip" | "mails" | "rooms";

export interface SavedTurn {
  readonly question: string;
  readonly files?: readonly SentFile[];
  readonly answer: Script;
  // A point to come back to, after the answer.
  readonly checkpoint?: string;
  // The words of the question before the user changed them, and what the answer was then.
  readonly before?: { readonly question: string; readonly answer: Script };
}

export interface SavedChat {
  readonly id: string;
  readonly title: string;
  readonly when: "today" | "yesterday" | "earlier";
  readonly turns: readonly SavedTurn[];
}

export interface DailyTexts {
  readonly title: string;
  readonly questions: readonly string[];
  readonly report: (orders: number, more: number) => string;
  readonly remarks: readonly string[];
}

export interface ChatTexts {
  readonly chats: string;
  readonly search: string;
  readonly nothing: string;
  readonly create: string;
  readonly back: string;
  readonly groups: Readonly<Record<SavedChat["when"], string>>;
  // Work one can play through, from the request to the result.
  readonly scenes: string;
  readonly restart: string;
  readonly questions: string;
  readonly greeting: string;
  readonly greetingNote: string;
  readonly thinking: string;
  readonly stopped: string;
  readonly again: string;
  readonly waits: string;
  readonly works: string;
  readonly attach: string;
  readonly example: string;
  readonly exampleNote: string;
  readonly models: readonly (readonly [
    value: string,
    label: string,
    note: string,
  ])[];
  readonly room: {
    readonly conversation: string;
    readonly files: string;
    readonly instructions: string;
    readonly low: string;
  };
  readonly returned: string;
  readonly undo: string;
  readonly starters: readonly (readonly [
    icon: SuggestionIcon,
    prompt: string,
  ])[];
  // By the words of the question.
  readonly scripts: Readonly<Record<string, Script>>;
  readonly unknown: Script;
  // To an answer in the user's own words.
  readonly heeded: Script;
  // To files with words the scripts do not know.
  readonly withFiles: Script;
  readonly saved: readonly SavedChat[];
  readonly daily: DailyTexts;
}

export const chatTexts = defineTexts<ChatTexts>({
  ja: {
    chats: "会話",
    search: "会話を検索",
    nothing: "該当する会話はありません",
    create: "新しい会話",
    back: "コンポーネントに戻る",
    groups: { today: "今日", yesterday: "昨日", earlier: "先週" },
    scenes: "シナリオ",
    restart: "最初からやり直す",
    questions: "質問へ移動",
    greeting: "今日は何から始めましょうか？",
    greetingNote:
      "社内の資料、メール、予定表から必要な情報を探してお手伝いします。メールの送信や予定の登録は、実行する前に必ず確認します。",
    thinking: "考えています",
    stopped: "回答を停止しました",
    again: "再試行",
    waits: "確認待ち",
    works: "作業中",
    attach: "ファイルを添付",
    example: "デモ",
    exampleNote:
      "これは画面のデモです。回答と音声認識はあらかじめ用意されたもので、録音や送信はしません。",
    models: [
      ["standard", "標準", "幅広い業務にバランスよく対応します"],
      ["fast", "高速", "簡単な質問にすばやく答えます"],
      ["deep", "思考", "複雑な調査や比較を順序立てて考えます"],
    ],
    room: {
      conversation: "会話履歴",
      files: "添付ファイル",
      instructions: "システム指示",
      low: "会話が長くなっています。新しい会話を始めると応答が速くなります。",
    },
    returned: "チェックポイントまで戻しました",
    undo: "元に戻す",
    starters: [
      ["minutes", "今週の会議で決まったことのまとめをお願いします"],
      ["trip", "来週の大阪出張の費用を見積もってもらえますか？"],
      ["mails", "まだ返信していないお客さまはいますか？"],
      ["rooms", "金曜日の午後に空いている会議室はありますか？"],
    ],
    scripts: {
      今週の会議で決まったことのまとめをお願いします: {
        steps: [
          {
            plan: "今週の議事録を探しています",
            result: "議事録を3つ見つけました",
            detail: "月曜日の営業会議、水曜日の企画会議、木曜日の朝会です。",
            ms: 1500,
          },
          {
            plan: "決まったことを抜き出しています",
            result: "決まったことを5つ抜き出しました",
            ms: 1900,
          },
          {
            plan: "担当と期限を予定表で確認しています",
            result: "担当と期限を予定表で確認しました",
            ms: 1400,
          },
        ],
        text: "今週の会議で決まったことは5件です。期限が近い順にまとめました。\n\n- **見積もりの出し直し**は佐藤さんの担当で、期限は12月28日です。保守の費用を分けて記載します。[1]\n- **展示会の会場**は、中村さんが年内に電話で仮予約します。[2]\n- **問い合わせの窓口**は、1月から営業部にまとめます。[1]\n- **受付の当番**は、1月から週ごとの交代に変わります。[3]\n- **次回の企画会議**は、1月13日の10時からです。[2]\n\n見積もりと会場の2件は、年内の対応が必要です。残りの3件は年明けからでも間に合います。",
        sources: [
          {
            title: "12月21日 営業会議 議事録",
            place: "営業部の共有フォルダ",
            excerpt:
              "見積もりは保守を別立てにして、28日までに佐藤が出し直す。問い合わせの窓口は1月から営業部とする。",
          },
          {
            title: "12月23日 企画会議 議事録",
            place: "企画部の共有フォルダ",
            excerpt:
              "会場は中村が年内に電話で仮予約する。次回は1月13日の10時から。",
          },
          {
            title: "12月24日 朝会の記録",
            place: "総務部の共有フォルダ",
            excerpt: "受付の当番は、1月から1週間ごとに交代する。",
          },
        ],
        next: [
          "佐藤さんと中村さんへの連絡メールをお願いします",
          "予定表に期限の登録をお願いします",
        ],
      },
      佐藤さんと中村さんへの連絡メールをお願いします: {
        text: "お二人への連絡メールを下書きしました。佐藤さんには12月28日までの見積もりの出し直し、中村さんには年内の会場の仮予約をお願いする内容です。",
        approval: {
          request: "佐藤さんと中村さんにメールを送ってもよろしいですか？",
          facts: [
            ["宛先", "佐藤さん、中村さん"],
            ["件名", "今週の会議で決まった期限について"],
          ],
          allow: "送信する",
          refuse: "送信しない",
          allowed: "メールを送信しました",
          refused: "メールは送信しませんでした",
          then: {
            text: "お二人に送信しました。それぞれの期限の前日にも、あらためてお知らせします。",
          },
          instead: {
            text: "送信せず、下書きとして保存しました。修正したい点があれば教えてください。",
          },
        },
      },
      予定表に期限の登録をお願いします: {
        text: "予定表に2件登録しました。見積もりの出し直しは12月28日の17時、会場の仮予約は12月25日の12時です。どちらも1時間前に通知が届きます。",
      },
      "来週の大阪出張の費用を見積もってもらえますか？": {
        steps: [
          {
            plan: "予定表で出張の日程を確認しています",
            result: "12月28日と29日の1泊2日です",
            ms: 1300,
          },
          {
            plan: "新幹線の運賃を調べています",
            result: "往復の運賃を調べました",
            ms: 1700,
          },
          {
            plan: "旅費規程で宿泊費の上限を調べています",
            result: "宿泊費の上限は1泊12,000円です",
            detail: "役職による違いはありません。",
            ms: 1300,
          },
        ],
        text: "1泊2日で、合計は**約43,000円**の見込みです。\n\n- 新幹線は、往復で29,000円ほどです。\n- 宿泊費は、規程の上限が12,000円です。[1]\n- 市内の移動は、2日で2,000円ほどです。\n\n年末は席が埋まりやすいので、今日のうちに予約しておくと安心です。",
        sources: [
          {
            title: "出張旅費規程",
            place: "第4条 宿泊費",
            excerpt: "宿泊費は、1泊につき12,000円を上限として実費を支給する。",
          },
        ],
        next: [
          "申請書の下書きをお願いします",
          "日帰りにした場合はいくらになりますか？",
        ],
      },
      申請書の下書きをお願いします: {
        steps: [
          {
            plan: "申請書に日程と費用を記入しています",
            result: "申請書に日程と費用を記入しました",
            ms: 2200,
          },
        ],
        text: "申請書の下書きを作成しました。出張の目的欄だけ空けてあるので、記入してから上司に提出してください。",
        file: { name: "大阪出張_申請書.docx", bytes: 38_000 },
      },
      "日帰りにした場合はいくらになりますか？": {
        text: "日帰りなら**約31,000円**になり、宿泊費の12,000円分安くなります。ただ、2日目の10時に訪問予定が入っているため、日帰りにする場合は先方との日程調整が必要です。",
      },
      "まだ返信していないお客さまはいますか？": {
        thoughts:
          "まず今週の受信メールと送信済みメールを照らし合わせて、未返信のものを洗い出します。それぞれの内容から急ぎかどうかを判断し、納品日の相談があれば、回答を作る前に倉庫のスケジュールと在庫も確認しておきます。",
        steps: [
          {
            plan: "今週届いたメールを確認しています",
            result: "今週届いた46通を確認しました",
            ms: 1700,
          },
          {
            plan: "送信済みメールと照らし合わせています",
            result: "未返信のメールが3通見つかりました",
            ms: 1500,
          },
          {
            plan: "倉庫の予定と在庫を確認しています",
            result: "1月15日に納品できます",
            detail: "ほかの納品と重ならず、必要な数も在庫にあります。",
            ms: 1200,
          },
        ],
        text: "未返信のお客さまが3名いらっしゃいます。\n\n- **石川様**（月曜受信）：納品日を1月15日に変更できるかというご相談です。\n- **岡田様**（火曜受信）：請求書の再発行をご希望です。\n- **松本様**（昨日受信）：追加20個分の見積もり依頼です。\n\n月曜から日が経っている石川様への返信を優先し、1月15日に納品できる旨のメールを下書きしました。",
        approval: {
          request: "石川様への返信を送ってもよろしいですか？",
          facts: [
            ["宛先", "石川 真理 様"],
            ["件名", "納品日の変更について"],
            ["内容", "1月15日の納品で承ります。"],
          ],
          allow: "送信する",
          refuse: "送信しない",
          allowed: "返信を送りました",
          refused: "返信は送りませんでした",
          then: {
            text: "石川様に返信しました。変更した納品日は、倉庫の予定表にも入れてあります。\n\n残りのお二人には、請求書と見積もりの準備が必要です。どちらから進めましょうか？",
            next: [
              "岡田様の請求書の再発行からお願いします",
              "松本様の見積もりからお願いします",
            ],
          },
          instead: {
            text: "送信せず、下書きとして保存しました。文面を直したい場合は、このまま指示してください。",
          },
        },
      },
      岡田様の請求書の再発行からお願いします: {
        text: "11月分の請求書を同じ番号のまま再発行しました。発行日は今日の日付にしてあります。内容をご確認のうえ、お送りください。",
        file: { name: "請求書_岡田様_11月分.pdf", bytes: 126_000 },
      },
      松本様の見積もりからお願いします: {
        text: "前回と同じ単価で、20個の見積もりを作りました。合計は**196,000円**で、有効期限は30日後にしています。",
        file: { name: "見積書_松本様_20個.pdf", bytes: 118_000 },
      },
      "金曜日の午後に空いている会議室はありますか？": {
        text: "金曜日の午後は、2部屋空いています。\n\n- **2階の会議室**：14時〜16時（8名まで）\n- **4階の会議室**：15時〜18時（20名まで）\n\nこのまま予約する場合は、部屋と時間を選んでください。別の時間帯をご希望なら、下の入力欄からそのままお伝えください。",
        inquiry: {
          questions: [
            {
              id: "room",
              question: "どちらの会議室にしますか？",
              kind: "single",
              options: [
                { value: "small", label: "2階の会議室", note: "8名まで" },
                { value: "large", label: "4階の会議室", note: "20名まで" },
              ],
            },
            {
              id: "time",
              question: "何時から使いますか？",
              note: "どちらの部屋も、15時から16時までは空いています。",
              kind: "single",
              options: [
                { value: "15:00", label: "15時から30分" },
                { value: "15:00-16:00", label: "15時から1時間" },
              ],
            },
          ],
          then: {
            text: "会議室を予約して、予定表に入れました。参加する方が決まったら、ここに名前を書いてください。招待を送ります。",
          },
        },
      },
    },
    withFiles: {
      text: "画面のデモなので、添付したファイルの中身は読み取られません。ファイルや入力した文章が外に送られることもありません。",
      next: [
        "来週の大阪出張の費用を見積もってもらえますか？",
        "金曜日の午後に空いている会議室はありますか？",
      ],
    },
    unknown: {
      text: "このデモでは、あらかじめ用意した質問にだけお答えしています（入力した内容はどこにも送信されません）。\n\n下に並んでいる質問を選ぶと、資料を調べて回答するまでの動きを試せます。",
      next: [
        "来週の大阪出張の費用を見積もってもらえますか？",
        "金曜日の午後に空いている会議室はありますか？",
      ],
    },
    heeded: {
      text: "入力した内容を受け取りました。\n\n用意されたデモの会話はここまでですが、実際の製品ではこの回答をもとに予約や次の作業へ進みます。",
    },
    saved: [
      {
        id: "holiday",
        title: "休業のお知らせ",
        when: "today",
        turns: [
          {
            question:
              "取引先へ年末年始の休業案内を送りたいので、準備をお願いします。",
            files: [{ name: "取引先一覧_12月.xlsx", bytes: 84_000 }],
            answer: {
              steps: [
                {
                  plan: "",
                  result: "取引先一覧から42社の宛先を取り出しました",
                  ms: 6000,
                },
                {
                  plan: "",
                  result: "担当変更があった3社の宛先を更新しました",
                  detail:
                    "引き継ぎの記録にある新しい担当者のアドレスを使いました。",
                  ms: 9000,
                },
                { plan: "", result: "お知らせの文面を用意しました", ms: 7000 },
              ],
              text: "一覧から42社分の宛先を読み込みました。休業期間を**12月29日から1月4日まで**とし、緊急時の連絡先も添えた文面にしています。\n\n今年に入って担当者が変わった3社は、引き継ぎ記録をもとに新しいご担当者宛てに更新しました。[1]",
              sources: [
                {
                  title: "取引先の引き継ぎ記録",
                  place: "営業部の共有フォルダ",
                  excerpt: "担当者の変更は3社。新しい連絡先は下の表のとおり。",
                },
              ],
              approval: {
                request: "42社へ休業のお知らせを送ってもよろしいですか？",
                facts: [
                  ["宛先", "42社の担当者"],
                  ["件名", "年末年始の休業のお知らせ"],
                  ["送信", "今日の15時"],
                ],
                allow: "送信する",
                refuse: "送信しない",
                allowed: "送信を予約しました",
                refused: "送信を取りやめました",
                then: {
                  text: "15時に42社へ送ります。届かなかった宛先があれば、この会話でお知らせします。",
                },
                instead: {
                  text: "送信は取りやめました。文面と宛先は残してあるので、直したいところを教えてください。",
                },
              },
            },
          },
        ],
      },
      {
        id: "maintenance",
        title: "保守の見積もりの比較",
        when: "yesterday",
        turns: [
          {
            question:
              "保守の見積もりが3つ届きました。どれがいいか比較をお願いします。",
            files: [
              { name: "保守見積_01.pdf", bytes: 212_000 },
              { name: "保守見積_02.pdf", bytes: 187_000 },
              { name: "保守見積_03.pdf", bytes: 240_000 },
            ],
            answer: {
              steps: [
                {
                  plan: "",
                  result: "3つの見積もりを読みました",
                  ms: 8000,
                },
                {
                  plan: "",
                  result: "対応の時間と範囲をそろえて比べました",
                  detail: "3つ目の見積もりだけ、部品の費用が別になっています。",
                  ms: 11_000,
                },
              ],
              text: "おすすめは**2つ目の見積もり**です。年54万円で、夜間の対応と部品の費用が含まれています。[2]\n\n- 1つ目は年48万円でいちばん安いものの、夜間の対応がありません。[1]\n- 3つ目は年51万円ですが、部品の費用が別にかかります。[3]\n\n去年は夜間の呼び出しが4回ありました。1つ目を選ぶと、そのたびに3万円ほどかかるため、合計では2つ目より高くなります。",
              sources: [
                { title: "保守見積_01.pdf", place: "添付されたファイル" },
                { title: "保守見積_02.pdf", place: "添付されたファイル" },
                { title: "保守見積_03.pdf", place: "添付されたファイル" },
              ],
              file: { name: "保守見積の比較.xlsx", bytes: 46_000 },
            },
            checkpoint: "3つの見積もりを比べた時点",
          },
          {
            question: "夜間の呼び出しが去年の半分になった場合はどうですか？",
            answer: {
              text: "呼び出しが2回なら、1つ目の合計は年54万円ほどになり、2つ目と並びます。金額は同じでも、2つ目は回数が増えても費用が変わらないので、予算を立てやすいという違いがあります。",
            },
          },
        ],
      },
      {
        id: "newcomers",
        title: "1月に入社する方の準備",
        when: "yesterday",
        turns: [
          {
            question:
              "1月に2名入社します。初日までに何を準備すればいいですか？",
            answer: {
              text: "初日は1月5日です。準備は次の順に進めると間に合います。[1]\n\n- **年内**に、パソコン2台と入館証を申請します。\n- **1月4日まで**に、席と電話を用意します。\n- **初日の朝**に、書類の説明と社内の案内をします。\n\nパソコンは手配に5営業日かかるため、今日中に申請してください。",
              sources: [
                {
                  title: "入社の受け入れ手順",
                  place: "人事部の共有フォルダ",
                  excerpt: "パソコンは入社日の5営業日前までに申請する。",
                },
              ],
            },
          },
        ],
      },
      {
        id: "hotel",
        title: "宿泊費の上限",
        when: "earlier",
        turns: [
          {
            question: "出張の宿泊費に上限はありますか？",
            before: {
              question: "出張の費用について教えてください。",
              answer: {
                text: "交通費と宿泊費は実費を支給します。日当は1日2,000円です。詳しく知りたい項目があれば教えてください。",
              },
            },
            answer: {
              text: "1泊につき**12,000円**が上限です。超える場合は、出発の前に上司の承認を受けてください。[1]",
              sources: [
                {
                  title: "出張旅費規程",
                  place: "第4条 宿泊費",
                  excerpt:
                    "宿泊費は、1泊につき12,000円を上限として実費を支給する。",
                },
              ],
            },
          },
        ],
      },
    ],
    daily: {
      title: "毎朝の受注確認",
      questions: [
        "昨日の受注はどうでしたか？",
        "昨日の受注状況を教えてください。",
        "受注の件数と、気になることを教えてください。",
      ],
      report: (orders, more) =>
        `受注は**${orders}件**で、${more === 0 ? "前の営業日と同じでした" : more > 0 ? `前の営業日より${more}件増えました` : `前の営業日より${-more}件減りました`}。`,
      remarks: [
        "出荷は予定どおり進んでいます。急ぎの注文はありませんでした。",
        "在庫が足りない商品が1点あります。倉庫に入荷日を確認しているので、分かりしだいお知らせします。",
        "数量の変更を希望されたお客さまが2名いらっしゃいます。\n\n- **1件目**は、30個から50個への変更です。在庫は足りています。\n- **2件目**は、10個から8個への変更です。まだ出荷していません。\n\n午前中に担当者から連絡すれば、どちらも今日の出荷に間に合います。",
        "午後にまとまった注文が入ったため、梱包が今日の午前までかかります。配送の時間は変わりません。",
        "初めてのお客さまからの注文が3件ありました。担当者を決めて、お礼のメールをお送りしてはいかがでしょうか。",
      ],
    },
  },
  zh: {
    chats: "对话",
    search: "搜索对话",
    nothing: "没有匹配的对话",
    create: "新对话",
    back: "返回组件",
    groups: { today: "今天", yesterday: "昨天", earlier: "上周" },
    scenes: "示例场景",
    restart: "重新开始",
    questions: "提问目录",
    greeting: "今天想先处理什么？",
    greetingNote:
      "我可以帮你查公司的资料、邮件和日程，需要发送或提交前都会先找你确认。",
    thinking: "正在思考",
    stopped: "已停止生成",
    again: "重新生成",
    waits: "待确认",
    works: "处理中",
    attach: "添加文件",
    example: "演示",
    exampleNote:
      "这是界面演示，回复和语音识别都是预先写好的，不会录音，也不会发送任何数据。",
    models: [
      ["standard", "标准", "适合日常工作"],
      ["fast", "快速", "回答更快，适合简单问题"],
      ["deep", "推理", "思考更细致，适合复杂问题"],
    ],
    room: {
      conversation: "历史对话",
      files: "附件",
      instructions: "系统指令",
      low: "对话比较长了，换个新对话回复会更快。",
    },
    returned: "已退回到这一步",
    undo: "撤销",
    starters: [
      ["minutes", "整理一下本周会议定下来的事"],
      ["trip", "帮我算算下周去上海出差的费用"],
      ["mails", "哪些客户的邮件还没有回复？"],
      ["rooms", "周五下午有空的会议室吗？"],
    ],
    scripts: {
      整理一下本周会议定下来的事: {
        steps: [
          {
            plan: "正在查找本周的会议纪要",
            result: "找到三份会议纪要",
            detail: "分别是周一的销售会、周三的策划会和周四的晨会。",
            ms: 1500,
          },
          {
            plan: "正在整理会上定下的事",
            result: "整理出会上定下的五件事",
            ms: 1900,
          },
          {
            plan: "正在对照日程确认负责人和截止时间",
            result: "已对照日程确认负责人和截止时间",
            ms: 1400,
          },
        ],
        text: "本周的会议一共定了五件事，按紧急程度排列如下。\n\n- **重新提交报价**由王建国负责，12 月 28 日前完成，维护费用要单独列出。[1]\n- **展会的场地**由李思敏预订，需要在年内打电话确认。[2]\n- **客户咨询**从 1 月起统一由销售部受理。[1]\n- **前台值班**改为每周轮换。[3]\n- **下次策划会**定在 1 月 13 日上午十点。[2]\n\n报价和场地必须在年内处理，其余三件元旦后再推进也来得及。",
        sources: [
          {
            title: "12 月 21 日销售会会议纪要",
            place: "销售部共享文件夹",
            excerpt:
              "报价中维护费用单列，由王建国在 28 日前重新提交。客户咨询从 1 月起由销售部统一受理。",
          },
          {
            title: "12 月 23 日策划会会议纪要",
            place: "策划部共享文件夹",
            excerpt:
              "场地由李思敏在年内电话预订。下次会议为 1 月 13 日上午十点。",
          },
          {
            title: "12 月 24 日晨会记录",
            place: "行政部共享文件夹",
            excerpt: "从 1 月起，前台值班每周轮换一次。",
          },
        ],
        next: ["通知一下王建国和李思敏", "把截止时间加到日程里"],
      },
      通知一下王建国和李思敏: {
        text: "给他们两人的邮件都拟好了：提醒王建国 12 月 28 日前提交报价，提醒李思敏年内打电话订场地。",
        approval: {
          request: "可以给王建国和李思敏发送邮件吗？",
          facts: [
            ["收件人", "王建国、李思敏"],
            ["主题", "本周会议待办与截止时间"],
          ],
          allow: "发送",
          refuse: "暂不发送",
          allowed: "邮件已发送",
          refused: "邮件未发送",
          then: { text: "已经发给他们两人了，截止前一天我会再提醒一次。" },
          instead: {
            text: "邮件留在草稿里。有想修改的地方，直接告诉我就好。",
          },
        },
      },
      把截止时间加到日程里: {
        text: "已添加两条日程：12 月 28 日下午五点提交报价，12 月 25 日中午十二点打电话预订场地。两条都会提前一小时提醒。",
      },
      帮我算算下周去上海出差的费用: {
        steps: [
          {
            plan: "正在查看出差日程",
            result: "12 月 28 日出发，29 日返回",
            ms: 1300,
          },
          {
            plan: "正在查询高铁票价",
            result: "已查到往返票价",
            ms: 1700,
          },
          {
            plan: "正在核对住宿标准",
            result: "住宿每晚最多报销 500 元",
            detail: "所有职级的标准相同。",
            ms: 1300,
          },
        ],
        text: "两天一晚，预计一共 **约 1,820 元**。\n\n- 高铁往返约 1,120 元。\n- 住宿每晚最多报销 500 元。[1]\n- 市内交通两天约 200 元。\n\n年底车票紧张，最好今天就订好。",
        sources: [
          {
            title: "差旅费管理办法",
            place: "第四条 住宿费",
            excerpt: "住宿费按实际金额报销，每晚不超过 500 元。",
          },
        ],
        next: ["起草一份出差申请", "如果当天往返，要多少钱？"],
      },
      起草一份出差申请: {
        steps: [
          {
            plan: "正在填写日期和费用",
            result: "日期和费用已填好",
            ms: 2200,
          },
        ],
        text: "申请已经起草好了，只有出差目的还空着。补上之后就可以交给上级审批。",
        file: { name: "上海出差_申请表.docx", bytes: 38_000 },
      },
      "如果当天往返，要多少钱？": {
        text: "当天往返 **约 1,320 元**，可以省下 500 元。不过第二天上午十点已经约了拜访，改成当天往返的话，需要先和对方商量时间。",
      },
      "哪些客户的邮件还没有回复？": {
        thoughts:
          "先把本周收到的邮件和已经回复的对照一遍，找出还没有回复的。再看内容，分清哪些比较急。如果有人问到送货日期，回复之前要先确认仓库的安排。",
        steps: [
          {
            plan: "正在查看本周收到的邮件",
            result: "已查看本周收到的 46 封邮件",
            ms: 1700,
          },
          {
            plan: "正在和已发送的回复对照",
            result: "有三封邮件还没有回复",
            ms: 1500,
          },
          {
            plan: "正在确认仓库的安排",
            result: "1 月 15 日可以送货",
            detail: "当天没有其他送货，库存数量也足够。",
            ms: 1200,
          },
        ],
        text: "有三位客户还在等回复。\n\n- **陈宇**想把送货日期改到 1 月 15 日，邮件是周一发来的。\n- **赵一帆**希望重新开具发票，邮件是周二发来的。\n- **周可欣**在等追加 20 件的报价，邮件是昨天发来的。\n\n最着急的是陈宇。1 月 15 日可以送货，所以我先写好了同意的回复。",
        approval: {
          request: "可以把回复发给陈宇吗？",
          facts: [
            ["收件人", "陈宇"],
            ["主题", "关于更改送货日期"],
            ["内容", "可以改为 1 月 15 日送货。"],
          ],
          allow: "发送",
          refuse: "暂不发送",
          allowed: "回复已发送",
          refused: "回复未发送",
          then: {
            text: "已回复陈宇，新的送货日期也写进了仓库的日程。\n\n另外两位分别需要发票和报价，先处理哪一个？",
            next: ["给赵一帆重新开发票", "给周可欣做份报价"],
          },
          instead: {
            text: "回复留在草稿里。想改哪一句，直接告诉我就好。",
          },
        },
      },
      给赵一帆重新开发票: {
        text: "11 月的发票已按原来的编号重新开具，日期是今天。发送之前请再核对一遍内容。",
        file: { name: "发票_赵一帆_11月.pdf", bytes: 126_000 },
      },
      给周可欣做份报价: {
        text: "按上次的单价做好了 20 件的报价，总价 **9,600 元**，有效期 30 天。",
        file: { name: "报价单_周可欣_20件.pdf", bytes: 118_000 },
      },
      "周五下午有空的会议室吗？": {
        text: "周五下午有两间会议室空着。\n\n- **二楼会议室**下午两点到四点有空，能坐 8 人。\n- **四楼会议室**下午三点到六点有空，能坐 20 人。\n\n预订之前，还有两件事需要你来定。如果都不合适，直接在下面的输入框里写出你的要求就好。",
        inquiry: {
          questions: [
            {
              id: "room",
              question: "想用哪一间会议室？",
              kind: "single",
              options: [
                { value: "small", label: "二楼会议室", note: "能坐 8 人" },
                { value: "large", label: "四楼会议室", note: "能坐 20 人" },
              ],
            },
            {
              id: "time",
              question: "从几点开始用？",
              note: "下午三点到四点，两间都空着。",
              kind: "single",
              options: [
                { value: "15:00", label: "下午三点，半小时" },
                { value: "15:00-16:00", label: "下午三点，一小时" },
              ],
            },
          ],
          then: {
            text: "会议室已经订好，也加进了你的日程。参加的人定下来之后，把名字写在这里，我来发邀请。",
          },
        },
      },
    },
    withFiles: {
      text: "这是界面演示，不会读取你选的文件，文件和输入内容也不会发到服务器。",
      next: ["帮我算算下周去上海出差的费用", "周五下午有空的会议室吗？"],
    },
    unknown: {
      text: "这是界面演示，只能回答预设好的问题，你输入的内容不会发到服务器。\n\n可以点选下面的问题，体验 Agent 查资料和回复的完整过程。",
      next: ["帮我算算下周去上海出差的费用", "周五下午有空的会议室吗？"],
    },
    heeded: {
      text: "已记下你的要求。\n\n不过这是界面演示，自由输入没有预设后续回复；在实际使用中，Agent 会按你的要求接着处理。",
    },
    saved: [
      {
        id: "holiday",
        title: "元旦放假通知",
        when: "today",
        turns: [
          {
            question: "帮我准备一下给客户的元旦放假通知。",
            files: [{ name: "客户名单_12月.xlsx", bytes: 84_000 }],
            answer: {
              steps: [
                {
                  plan: "",
                  result: "从名单中整理出 42 家客户的收件人",
                  ms: 6000,
                },
                {
                  plan: "",
                  result: "更新了三家客户的联系人",
                  detail: "使用了交接记录里的新联系人邮箱。",
                  ms: 9000,
                },
                { plan: "", result: "写好了通知正文", ms: 7000 },
              ],
              text: "名单里一共有 42 家客户。放假时间写的是 **1 月 1 日到 3 日**，并附上了紧急联系方式。\n\n今年有三家客户换了联系人，收件人已改成新的负责人。[1]",
              sources: [
                {
                  title: "客户交接记录",
                  place: "销售部共享文件夹",
                  excerpt: "三家客户更换了联系人，新的联系方式见下表。",
                },
              ],
              approval: {
                request: "可以把放假通知发给这 42 家客户吗？",
                facts: [
                  ["收件人", "42 家客户的联系人"],
                  ["主题", "元旦放假安排"],
                  ["发送时间", "今天下午三点"],
                ],
                allow: "发送",
                refuse: "暂不发送",
                allowed: "已安排发送",
                refused: "已取消发送",
                then: {
                  text: "下午三点会发给 42 家客户。如果有邮件没有送达，我会在这里告诉你。",
                },
                instead: {
                  text: "已经取消发送。正文和收件人都还留着，想改哪里告诉我就好。",
                },
              },
            },
          },
        ],
      },
      {
        id: "maintenance",
        title: "比较维护报价",
        when: "yesterday",
        turns: [
          {
            question: "收到了三份维护报价，帮我对比一下哪份更合适。",
            files: [
              { name: "维护报价_01.pdf", bytes: 212_000 },
              { name: "维护报价_02.pdf", bytes: 187_000 },
              { name: "维护报价_03.pdf", bytes: 240_000 },
            ],
            answer: {
              steps: [
                { plan: "", result: "读完了三份报价", ms: 8000 },
                {
                  plan: "",
                  result: "按相同的服务时间和范围做了比较",
                  detail: "只有第三份报价的配件费用需要另付。",
                  ms: 11_000,
                },
              ],
              text: "建议选**第二份报价**。每年 5.4 万元，包含夜间服务和配件费用。[2]\n\n- 第一份每年 4.8 万元，价格最低，但不包含夜间服务。[1]\n- 第三份每年 5.1 万元，配件费用要另付。[3]\n\n去年夜间一共报修了四次。如果选第一份，每次要另付约 3,000 元，加起来反而比第二份贵。",
              sources: [
                { title: "维护报价_01.pdf", place: "你添加的文件" },
                { title: "维护报价_02.pdf", place: "你添加的文件" },
                { title: "维护报价_03.pdf", place: "你添加的文件" },
              ],
              file: { name: "维护报价比较.xlsx", bytes: 46_000 },
            },
            checkpoint: "比较完三份报价",
          },
          {
            question: "如果夜间报修只有去年的一半呢？",
            answer: {
              text: "减半就是两次，那样第一份算下来也是 5.4 万元左右，跟第二份一样。既然花一样的钱，还是选第二份更省心，多修几次也不加价，做预算更稳妥。",
            },
          },
        ],
      },
      {
        id: "newcomers",
        title: "一月新同事入职准备",
        when: "yesterday",
        turns: [
          {
            question: "一月有两位新同事入职，第一天之前要准备什么？",
            answer: {
              text: "入职日是 1 月 5 日，按下面的顺序准备就来得及。[1]\n\n- **年内**申请两台电脑和门禁卡。\n- **1 月 4 日之前**安排好座位和电话。\n- **入职当天上午**说明需要填写的材料，再带他们熟悉办公区。\n\n电脑从申请到送达要五个工作日，请今天就提交申请。",
              sources: [
                {
                  title: "新员工入职流程",
                  place: "人事部共享文件夹",
                  excerpt: "电脑须在入职日前五个工作日提出申请。",
                },
              ],
            },
          },
        ],
      },
      {
        id: "hotel",
        title: "出差住宿报销标准",
        when: "earlier",
        turns: [
          {
            question: "出差住宿有金额上限吗？",
            before: {
              question: "公司的出差报销标准是什么？",
              answer: {
                text: "交通费和住宿费按实际金额报销，另有每天 100 元的补贴。想进一步了解哪一项，可以告诉我。",
              },
            },
            answer: {
              text: "每晚最多报销 **500 元**。如果会超标，出发前需要先找上级审批。[1]",
              sources: [
                {
                  title: "差旅费管理办法",
                  place: "第四条 住宿费",
                  excerpt: "住宿费按实际金额报销，每晚不超过 500 元。",
                },
              ],
            },
          },
        ],
      },
    ],
    daily: {
      title: "每天早上的订单情况",
      questions: [
        "昨天的订单怎么样？",
        "看看昨天的订单情况",
        "昨天有多少订单，有需要留意的吗？",
      ],
      report: (orders, more) =>
        `昨天共有 **${orders} 笔**订单，${more === 0 ? "和前一个工作日一样" : more > 0 ? `比前一个工作日多 ${more} 笔` : `比前一个工作日少 ${-more} 笔`}。`,
      remarks: [
        "发货按计划进行，没有加急订单。",
        "有一件商品库存不足，正在向仓库确认到货日期，有消息会马上告诉你。",
        "有两位客户希望修改数量。\n\n- **第一笔**从 30 件改为 50 件，库存足够。\n- **第二笔**从 10 件改为 8 件，还没有发货。\n\n上午联系客户的话，两笔都赶得上今天发货。",
        "下午来了一批大订单，打包要到今天上午才能完成，送货时间不受影响。",
        "有三笔是新客户的单子，定好谁负责跟进之后，可以发封感谢邮件联系一下。",
      ],
    },
  },
  en: {
    chats: "Conversations",
    search: "Search conversations",
    nothing: "No matching conversations",
    create: "New chat",
    back: "Back to components",
    groups: { today: "Today", yesterday: "Yesterday", earlier: "Last week" },
    scenes: "Scenarios",
    restart: "Start over",
    questions: "Jump to message",
    greeting: "What can I help with today?",
    greetingNote:
      "I can check your files, email, and calendar. I’ll always ask before sending or changing anything.",
    thinking: "Thinking",
    stopped: "Stopped generating",
    again: "Try again",
    waits: "Waiting for you",
    works: "Working",
    attach: "Attach file",
    example: "Demo",
    exampleNote:
      "Demo with scripted replies and voice input. Nothing is recorded or sent.",
    models: [
      ["standard", "Standard", "For everyday tasks"],
      ["fast", "Fast", "Quick answers to short questions"],
      ["deep", "Deep", "Takes more time on complex tasks"],
    ],
    room: {
      conversation: "Conversation history",
      files: "Attachments",
      instructions: "System instructions",
      low: "This chat is getting long. Start a new chat for faster replies.",
    },
    returned: "Restored to checkpoint",
    undo: "Undo",
    starters: [
      ["minutes", "Summarize this week’s meeting decisions"],
      ["trip", "Estimate the cost of next week’s trip to Boston"],
      ["mails", "Which customers are still waiting for a reply?"],
      ["rooms", "Is there a meeting room free on Friday afternoon?"],
    ],
    scripts: {
      "Summarize this week’s meeting decisions": {
        steps: [
          {
            plan: "Searching this week’s meeting notes",
            result: "Found 3 sets of meeting notes",
            detail:
              "Monday’s sales meeting, Wednesday’s planning sync, and Thursday’s standup.",
            ms: 1500,
          },
          {
            plan: "Pulling out the decisions",
            result: "Found 5 decisions",
            ms: 1900,
          },
          {
            plan: "Checking owners and due dates on the calendar",
            result: "Confirmed owners and due dates",
            ms: 1400,
          },
        ],
        text: "Five decisions came out of this week’s meetings, most urgent first:\n\n- **Revised quote**: Emma is sending this by Dec 28, with maintenance listed as a separate line item.[1]\n- **Trade show venue**: James will call to hold the space before the holidays.[2]\n- **Customer inquiries**: Sales will handle all incoming questions starting in January.[1]\n- **Front-desk coverage**: Moves to a weekly rotation in January.[3]\n- **Next planning meeting**: Set for Jan 13 at 10:00 AM.[2]\n\nOnly the quote and the venue call need to wrap up before year-end. The rest start in January.",
        sources: [
          {
            title: "Sales meeting, Dec 21",
            place: "Sales shared folder",
            excerpt:
              "Emma to send the revised quote by the 28th with maintenance listed separately. Sales handles all inquiries starting in January.",
          },
          {
            title: "Planning meeting, Dec 23",
            place: "Planning shared folder",
            excerpt:
              "James to hold the venue by phone before year-end. Next meeting Jan 13 at 10:00 AM.",
          },
          {
            title: "Standup notes, Dec 24",
            place: "Operations shared folder",
            excerpt: "Starting in January, front-desk coverage rotates weekly.",
          },
        ],
        next: [
          "Remind Emma and James about their deadlines",
          "Add the deadlines to my calendar",
        ],
      },
      "Remind Emma and James about their deadlines": {
        text: "I’ve drafted reminders for both of them: Emma’s covers the Dec 28 quote, and James’s covers calling the venue before the holidays.",
        approval: {
          request: "Send these emails to Emma and James?",
          facts: [
            ["To", "Emma Clark, James Reed"],
            ["Subject", "Action items from this week’s meetings"],
          ],
          allow: "Send",
          refuse: "Don’t send",
          allowed: "Emails sent",
          refused: "Emails not sent",
          then: {
            text: "Sent both emails. I’ll also send a follow-up reminder the day before each deadline.",
          },
          instead: {
            text: "Saved both emails to your drafts. Let me know what you’d like to edit.",
          },
        },
      },
      "Add the deadlines to my calendar": {
        text: "Added two events: revised quote due Dec 28 at 5:00 PM, and venue call on Dec 25 at 12:00 PM, each with a 1-hour reminder.",
      },
      "Estimate the cost of next week’s trip to Boston": {
        steps: [
          {
            plan: "Checking travel dates on your calendar",
            result: "Departing Dec 28, returning Dec 29",
            ms: 1300,
          },
          {
            plan: "Looking up round-trip train fares",
            result: "Found round-trip Amtrak fares",
            ms: 1700,
          },
          {
            plan: "Checking hotel reimbursement cap",
            result: "Hotel cap is $220 per night",
            detail: "Applies across all roles.",
            ms: 1300,
          },
        ],
        text: "Two days and one night comes to **about $415**.\n\n- Round-trip train is around $155.\n- Hotels are covered up to $220 per night.[1]\n- Local transit for two days is roughly $40.\n\nHoliday trains book up fast, so it’s worth reserving today.",
        sources: [
          {
            title: "Travel policy",
            place: "Section 4, Lodging",
            excerpt:
              "Hotel stays are reimbursed at cost, up to $220 per night.",
          },
        ],
        next: ["Draft the travel request", "What would a same-day trip cost?"],
      },
      "Draft the travel request": {
        steps: [
          {
            plan: "Filling in travel dates and estimated costs",
            result: "Filled in dates and estimated costs",
            ms: 2200,
          },
        ],
        text: "The draft is ready. I left the business purpose blank, so please fill that in before sending it to your manager.",
        file: { name: "Travel request Boston.docx", bytes: 38_000 },
      },
      "What would a same-day trip cost?": {
        text: "A same-day trip would run **about $195**, saving $220 on lodging. However, you have a 10:00 AM client visit on day two, so you’d need to reschedule that first.",
      },
      "Which customers are still waiting for a reply?": {
        thoughts:
          "I’ll cross-check this week’s incoming emails against sent replies, then rank the unanswered threads by urgency. If anyone asked about a delivery date, I’ll check the warehouse schedule before proposing a response.",
        steps: [
          {
            plan: "Checking this week’s emails",
            result: "Checked 46 incoming emails",
            ms: 1700,
          },
          {
            plan: "Checking for sent replies",
            result: "Found 3 unanswered emails",
            ms: 1500,
          },
          {
            plan: "Checking warehouse delivery schedule",
            result: "Jan 15 delivery slot is open",
            detail:
              "No conflicting shipments that day, and inventory is available.",
            ms: 1200,
          },
        ],
        text: "Three customers are waiting on a reply.\n\n- **Maya Reed** asked on Monday to move her delivery to Jan 15.\n- **Owen Clarke** asked on Tuesday for a reissued invoice.\n- **Ines Duarte** asked yesterday for a quote on 20 additional units.\n\nMaya’s request is the oldest. Jan 15 works for the warehouse, so I drafted a confirmation.",
        approval: {
          request: "Send this reply to Maya Reed?",
          facts: [
            ["To", "Maya Reed"],
            ["Subject", "Updated delivery date"],
            [
              "Message",
              "Confirmed—we’ve scheduled your delivery for January 15.",
            ],
          ],
          allow: "Send",
          refuse: "Don’t send",
          allowed: "Reply sent",
          refused: "Reply not sent",
          then: {
            text: "Sent the reply to Maya and updated the warehouse schedule.\n\nNext up are Owen’s invoice and Ines’s quote. Which should I tackle first?",
            next: ["Reissue Owen’s invoice", "Prepare the quote for Ines"],
          },
          instead: {
            text: "Saved the reply to your drafts. Let me know what you’d like to change.",
          },
        },
      },
      "Reissue Owen’s invoice": {
        text: "Reissued the November invoice under the original invoice number with today’s date. Please review before sending.",
        file: { name: "Invoice Owen Clarke November.pdf", bytes: 126_000 },
      },
      "Prepare the quote for Ines": {
        text: "Prepared a quote for 20 units at her previous unit rate. The total is **$1,960**, valid for 30 days.",
        file: { name: "Quote Ines Duarte 20 units.pdf", bytes: 118_000 },
      },
      "Is there a meeting room free on Friday afternoon?": {
        text: "Two rooms are open on Friday afternoon.\n\n- **2nd floor room**: free 2:00–4:00 PM, seats 8.\n- **4th floor room**: free 3:00–6:00 PM, seats 20.\n\nPick a room and length below to book it, or reply if you need a different time.",
        inquiry: {
          questions: [
            {
              id: "room",
              question: "Which room would you like?",
              kind: "single",
              options: [
                {
                  value: "small",
                  label: "2nd floor room",
                  note: "Seats 8",
                },
                {
                  value: "large",
                  label: "4th floor room",
                  note: "Seats 20",
                },
              ],
            },
            {
              id: "time",
              question: "What time should I book?",
              note: "Both rooms are open from 3:00 to 4:00 PM.",
              kind: "single",
              options: [
                { value: "15:00", label: "3:00 PM (30 min)" },
                { value: "15:00-16:00", label: "3:00 PM (1 hour)" },
              ],
            },
          ],
          then: {
            text: "Booked the room and added it to your calendar. Reply with the attendees whenever you’re ready and I’ll send invites.",
          },
        },
      },
    },
    withFiles: {
      text: "Files aren’t read or uploaded in this demo.",
      next: [
        "Estimate the cost of next week’s trip to Boston",
        "Is there a meeting room free on Friday afternoon?",
      ],
    },
    unknown: {
      text: "This demo only covers the sample questions, so I don’t have a reply for that.\n\nTry one of the prompts below.",
      next: [
        "Estimate the cost of next week’s trip to Boston",
        "Is there a meeting room free on Friday afternoon?",
      ],
    },
    heeded: {
      text: "Got it, thanks.\n\nThat’s as far as this scripted thread goes. In real use, the assistant would take your reply and continue from here.",
    },
    saved: [
      {
        id: "holiday",
        title: "Holiday closure notice",
        when: "today",
        turns: [
          {
            question:
              "Prepare an email letting our customers know about our holiday closure.",
            files: [{ name: "Customer list December.xlsx", bytes: 84_000 }],
            answer: {
              steps: [
                {
                  plan: "",
                  result: "Read 42 customer contacts from the spreadsheet",
                  ms: 6000,
                },
                {
                  plan: "",
                  result: "Updated 3 contacts who changed roles",
                  detail:
                    "Pulled updated addresses from account handover notes.",
                  ms: 9000,
                },
                { plan: "", result: "Drafted closure notice", ms: 7000 },
              ],
              text: "Found 42 accounts on the list. The draft notes that we’re closed **Dec 29 through Jan 4** and includes an emergency support number.\n\nThree accounts changed points of contact this year, so I updated their recipients.[1]",
              sources: [
                {
                  title: "Account handover notes",
                  place: "Sales shared folder",
                  excerpt:
                    "Three accounts updated primary contacts; new email addresses listed below.",
                },
              ],
              approval: {
                request: "Schedule the holiday notice to all 42 customers?",
                facts: [
                  ["To", "42 customer contacts"],
                  ["Subject", "Holiday hours and support coverage"],
                  ["Send time", "Today at 3:00 PM"],
                ],
                allow: "Schedule",
                refuse: "Cancel",
                allowed: "Scheduled for 3:00 PM",
                refused: "Canceled",
                then: {
                  text: "Scheduled for 3:00 PM across all 42 accounts. I’ll flag any bounces here.",
                },
                instead: {
                  text: "Canceled the send. The draft and recipient list are saved—let me know what to adjust.",
                },
              },
            },
          },
        ],
      },
      {
        id: "maintenance",
        title: "Compare maintenance quotes",
        when: "yesterday",
        turns: [
          {
            question:
              "We received three maintenance quotes. Compare them and recommend one.",
            files: [
              { name: "Maintenance quote 01.pdf", bytes: 212_000 },
              { name: "Maintenance quote 02.pdf", bytes: 187_000 },
              { name: "Maintenance quote 03.pdf", bytes: 240_000 },
            ],
            answer: {
              steps: [
                { plan: "", result: "Read all 3 quote PDFs", ms: 8000 },
                {
                  plan: "",
                  result: "Compared coverage hours and exclusions",
                  detail: "Quote 3 bills replacement parts separately.",
                  ms: 11_000,
                },
              ],
              text: "I recommend **Quote 2**. At $5,400/year, it includes after-hours callouts and replacement parts.[2]\n\n- Quote 1 has the lowest base at $4,800/year, but bills after-hours calls extra.[1]\n- Quote 3 is $5,100/year, with parts billed separately.[3]\n\nWe had four after-hours calls last year. Under Quote 1, those add roughly $300 each, bringing the real total above Quote 2.",
              sources: [
                {
                  title: "Maintenance quote 01.pdf",
                  place: "Attached file",
                },
                {
                  title: "Maintenance quote 02.pdf",
                  place: "Attached file",
                },
                {
                  title: "Maintenance quote 03.pdf",
                  place: "Attached file",
                },
              ],
              file: { name: "Maintenance comparison.xlsx", bytes: 46_000 },
            },
            checkpoint: "Compared three quotes",
          },
          {
            question: "What if after-hours calls drop by half?",
            answer: {
              text: "At two calls a year, Quote 1 comes to roughly $5,400, the same as Quote 2. Quote 2 is still easier to budget for, since the flat rate protects you if you end up needing more calls.",
            },
          },
        ],
      },
      {
        id: "newcomers",
        title: "January onboarding prep",
        when: "yesterday",
        turns: [
          {
            question:
              "Two new hires start in January. What do I need ready before day one?",
            answer: {
              text: "Their start date is Jan 5. Here’s the timeline so nothing slips:[1]\n\n- **Before the holidays**: request two laptops and building badges.\n- **By Jan 4**: set up desks and phone extensions.\n- **Jan 5 morning**: walk through onboarding paperwork and give an office tour.\n\nLaptop requests have a 5-business-day lead time, so submit that today.",
              sources: [
                {
                  title: "New hire onboarding checklist",
                  place: "HR shared folder",
                  excerpt:
                    "Submit laptop requests at least five business days before the start date.",
                },
              ],
            },
          },
        ],
      },
      {
        id: "hotel",
        title: "Hotel reimbursement cap",
        when: "earlier",
        turns: [
          {
            question: "Is there a nightly limit on hotel expenses?",
            before: {
              question: "What’s our travel expense policy?",
              answer: {
                text: "Transit and lodging are reimbursed at actual cost, plus a $45 daily meal per diem. Let me know which section you want details on.",
              },
            },
            answer: {
              text: "Yes, **$220 per night**. Rates above that require manager pre-approval before booking.[1]",
              sources: [
                {
                  title: "Travel policy",
                  place: "Section 4, Lodging",
                  excerpt:
                    "Hotel stays are reimbursed at cost, up to $220 per night.",
                },
              ],
            },
          },
        ],
      },
    ],
    daily: {
      title: "Daily order summary",
      questions: [
        "How did yesterday’s orders look?",
        "Give me yesterday’s order summary.",
        "How many orders came in yesterday, and anything to flag?",
      ],
      report: (orders, more) =>
        `We received **${orders} orders**, ${more === 0 ? "matching the previous business day" : more > 0 ? `up ${more} from the previous business day` : `down ${-more} from the previous business day`}.`,
      remarks: [
        "All shipments are on schedule with no rush requests.",
        "One item is running low. I’m checking with the warehouse on when the next shipment arrives and will let you know shortly.",
        "Two customers requested quantity changes:\n\n- **Order 1**: increased from 30 to 50 units (stock available).\n- **Order 2**: reduced from 10 to 8 units (not yet shipped).\n\nIf an account rep confirms this morning, both can still ship today.",
        "A big batch of orders came in late yesterday afternoon, so packing won’t finish until closer to noon. Deliveries will still arrive on time.",
        "Three orders came from first-time customers. Once reps are assigned, they may want to send a quick welcome note.",
      ],
    },
  },
});
