import type { Script } from "./chat-script";
import type { Ask } from "./expense-texts";
import { defineTexts } from "./define-texts";

export type SupplierDocument = "certificate" | "bank" | "contract";

export interface SupplierField {
  readonly id: string;
  readonly label: string;
  readonly value: string;
  readonly document?: SupplierDocument;
  readonly before?: string;
  readonly ask?: Ask;
}

export interface SupplierSection {
  readonly title: string;
  readonly fields: readonly SupplierField[];
}

export interface SupplierPaper {
  readonly id: SupplierDocument;
  readonly name: string;
  readonly heading: string;
  readonly issuer: string;
  readonly intro: string;
  // The id of the field the value belongs to, the words before it and, where it differs, what is printed.
  readonly rows: readonly (readonly [
    field: string,
    label: string,
    printed?: string,
  ])[];
  // A value that stands on it a second time, just below, and not the same.
  readonly again?: readonly [field: string, printed: string];
  readonly foot: string;
}

export interface SupplierTexts {
  readonly title: string;
  readonly note: string;
  readonly ask: string;
  readonly sections: readonly SupplierSection[];
  readonly papers: readonly SupplierPaper[];
  readonly certain: (count: number) => string;
  readonly count: (count: number) => string;
  readonly overview: string;
  readonly register: string;
  readonly registering: string;
  readonly registerNote: string;
  readonly registered: string;
  readonly rejected: string;
  readonly rejectedNote: string;
  // The tax number was turned down on the way in and asks from then on.
  readonly rejectedAsk: Ask;
  readonly scripts: Readonly<Record<string, Script>>;
}

export const supplierTexts = defineTexts<SupplierTexts>({
  ja: {
    title: "取引先登録",
    note: "3つの書類から36項目を自動入力します。確認するのは判断が迷う5項目だけです。",
    ask: "この書類から青葉紙業の取引先登録フォームを埋めてください",
    sections: [
      {
        title: "基本情報",
        fields: [
          {
            id: "name",
            label: "正式名称",
            value: "株式会社青葉紙業",
            document: "certificate",
          },
          {
            id: "trade",
            label: "取引先呼称",
            value: "青葉紙業",
            document: "contract",
          },
          {
            id: "form",
            label: "法人格",
            value: "株式会社",
            document: "certificate",
          },
          {
            id: "register",
            label: "会社法人等番号",
            value: "0200-01-062418",
            document: "certificate",
          },
          {
            id: "founded",
            label: "設立年月日",
            value: "2009年4月3日",
            document: "certificate",
          },
          {
            id: "state",
            label: "都道府県",
            value: "愛知県",
            document: "certificate",
          },
          {
            id: "business",
            label: "事業内容",
            value: "洋紙および包装資材の販売",
            document: "contract",
          },
          {
            id: "website",
            label: "Webサイト",
            value: "aobashigyo.example",
            document: "contract",
          },
        ],
      },
      {
        title: "所在地・連絡先",
        fields: [
          {
            id: "country",
            label: "国",
            value: "日本",
            document: "certificate",
          },
          {
            id: "street",
            label: "番地・建物名",
            value: "錦2-14-8 錦ビル5F",
            document: "certificate",
            before: "栄3-8-12 栄南ビル3F",
            ask: {
              flag: "変更あり",
              why: "6月に移転しています。2023年の登録データでは旧住所のままです。",
            },
          },
          {
            id: "city",
            label: "市区町村",
            value: "名古屋市中区",
            document: "certificate",
          },
          {
            id: "zip",
            label: "郵便番号",
            value: "460-0003",
            document: "certificate",
          },
          {
            id: "phone",
            label: "代表電話",
            value: "052-010-4148",
            document: "contract",
            ask: {
              flag: "不一致",
              why: "契約書の表とフッターで末尾の数字が異なります。どちらが正しいですか？",
              readings: [
                { value: "052-010-4148", note: "契約書の表" },
                { value: "052-010-4143", note: "契約書のフッター" },
              ],
            },
          },
          {
            id: "mail",
            label: "代表メール",
            value: "info@aobashigyo.example",
            document: "contract",
          },
        ],
      },
      {
        title: "担当者",
        fields: [
          {
            id: "contact",
            label: "担当者名",
            value: "佐々木 美咲",
            document: "contract",
            before: "高橋 健一",
            ask: {
              flag: "変更あり",
              why: "今回の契約書は佐々木 美咲さんの記名です。以前は高橋 健一さんが窓口でした。",
            },
          },
          {
            id: "role",
            label: "役職・部署",
            value: "法人営業部 主任",
            document: "contract",
          },
          {
            id: "direct",
            label: "直通電話",
            value: "052-010-4178",
            document: "contract",
          },
          {
            id: "contactMail",
            label: "担当者メール",
            value: "m.sasaki@aobashigyo.example",
            document: "contract",
          },
          {
            id: "orders",
            label: "発注先メール",
            value: "order@aobashigyo.example",
            document: "contract",
          },
        ],
      },
      {
        title: "税務・インボイス",
        fields: [
          {
            id: "tax",
            label: "登録番号",
            value: "T8180001062418",
            document: "certificate",
          },
          { id: "w9", label: "適格請求書発行事業者", value: "登録あり" },
          { id: "exempt", label: "免税事業者区分", value: "課税事業者" },
          { id: "report", label: "源泉徴収対象", value: "対象外" },
        ],
      },
      {
        title: "振込先口座",
        fields: [
          {
            id: "bank",
            label: "銀行・支店",
            value: "名城銀行 本店営業部",
            document: "bank",
          },
          {
            id: "routing",
            label: "金融機関・支店コード",
            value: "0599-001",
            document: "bank",
          },
          {
            id: "kind",
            label: "預金種別",
            value: "普通預金",
            document: "bank",
          },
          {
            id: "account",
            label: "口座番号",
            value: "4471092",
            document: "bank",
            before: "2208531",
            ask: {
              flag: "変更あり",
              why: "これまでの振込先口座から変わっています。確定する前に、既存の登録電話番号へ架電して確認してください。",
            },
          },
          {
            id: "holder",
            label: "口座名義",
            value: "カ）アオバシギョウ",
            document: "bank",
          },
          {
            id: "since",
            label: "適用開始日",
            value: "2027年1月1日",
            document: "bank",
          },
        ],
      },
      {
        title: "取引条件",
        fields: [
          {
            id: "currency",
            label: "取引通貨",
            value: "日本円（JPY）",
            document: "contract",
          },
          {
            id: "terms",
            label: "支払サイト",
            value: "月末締め翌月末払い",
            document: "contract",
            ask: {
              flag: "不一致",
              why: "契約書は翌月末払いですが、直近のメールでは翌々月15日払いと提示されています。",
              readings: [
                { value: "月末締め翌月末払い", note: "契約書の記載" },
                { value: "月末締め翌々月15日払い", note: "メールの記載" },
              ],
            },
          },
          {
            id: "method",
            label: "支払方法",
            value: "銀行振込",
            document: "contract",
          },
          {
            id: "freight",
            label: "送料条件",
            value: "30,000円以上で送料無料",
            document: "contract",
          },
          {
            id: "start",
            label: "取引開始日",
            value: "2027年1月1日",
            document: "contract",
          },
          {
            id: "renewal",
            label: "契約更新",
            value: "1年ごとの自動更新",
            document: "contract",
          },
          { id: "owner", label: "担当部門", value: "購買部" },
        ],
      },
    ],
    papers: [
      {
        id: "certificate",
        name: "登記簿証明書",
        heading: "履歴事項全部証明書",
        issuer: "名古屋法務局",
        intro: "当庁の商業登記簿に記録されている事項は以下のとおりである。",
        rows: [
          ["name", "商号"],
          ["form", "会社の種類"],
          ["register", "会社法人等番号"],
          ["founded", "会社成立の年月日"],
          ["state", "本店都道府県"],
          ["street", "本店所在地"],
          ["city", "市区町村"],
          ["zip", "郵便番号"],
          ["country", "国名"],
          ["tax", "登録番号（参考記載）"],
        ],
        again: ["tax", "T3180001062418"],
        foot: "2026年11月30日 交付",
      },
      {
        id: "bank",
        name: "口座通知書",
        heading: "お振込先口座のご案内",
        issuer: "名城銀行 本店営業部",
        intro: "下記の口座が当行に開設されていることを証明いたします。",
        rows: [
          ["holder", "口座名義"],
          ["bank", "金融機関・支店名"],
          ["routing", "銀行・支店コード"],
          ["kind", "預金種目"],
          ["account", "口座番号"],
          ["since", "お振込適用開始日"],
        ],
        foot: "2026年12月8日",
      },
      {
        id: "contract",
        name: "基本契約書",
        heading: "継続的売買基本契約書",
        issuer: "株式会社青葉紙業",
        intro: "当事者双方は、以下の取引条件につき合意した。",
        rows: [
          ["trade", "売主呼称"],
          ["business", "取扱品目"],
          ["contact", "担当者"],
          ["role", "部署・役職"],
          ["direct", "直通番号"],
          ["contactMail", "連絡先メール"],
          ["orders", "発注窓口"],
          ["mail", "代表窓口"],
          ["website", "Webサイト"],
          ["currency", "決済通貨"],
          ["terms", "支払条件"],
          ["method", "支払方法"],
          ["freight", "配送料"],
          ["start", "契約開始日"],
          ["renewal", "更新条件"],
          ["phone", "代表電話"],
        ],
        again: ["phone", "052-010-4143"],
        foot: "2026年12月14日 締結",
      },
    ],
    certain: (count) => `ほか${count}項目は書類と一致しています`,
    count: (count) => `全${count}項目`,
    overview: "フォーム全体を見る",
    register: "青葉紙業を登録する",
    registering: "登録中",
    registerNote:
      "取引先マスタを作成し、新しい振込口座の承認依頼を経理部へ送ります。",
    registered: "登録済み",
    rejected: "登録できませんでした",
    rejectedNote:
      "国税庁の適格請求書発行事業者公表サイトにこの登録番号が見当たりません。保存は中断されました。",
    rejectedAsk: {
      flag: "照合エラー",
      why: "公表サイトのデータに該当する番号がありません。同じ証明書のフッターでは、表の「8」が「3」と印字されています。",
      readings: [
        {
          value: "T3180001062418",
          note: "該当あり：株式会社青葉紙業",
          source: "証明書のフッター",
          fits: true,
        },
        {
          value: "T8180001062418",
          note: "該当なし",
          source: "証明書の表",
          fits: false,
        },
      ],
    },
    scripts: {
      この書類から青葉紙業の取引先登録フォームを埋めてください: {
        sends: [
          { name: "certificate.pdf", bytes: 412000 },
          { name: "bank-letter.pdf", bytes: 158000 },
          { name: "supply-agreement.pdf", bytes: 1240000 },
        ],
        steps: [
          {
            plan: "3件の書類を読み取り中",
            result: "3件の書類を読み取り完了",
            ms: 1800,
          },
          {
            plan: "過去の登録データを検索中",
            result: "2023年の登録データを発見",
            detail: "青葉紙業とは2024年春まで取引がありました。",
            ms: 1400,
          },
          { plan: "36項目を入力中", result: "36項目の入力完了", ms: 1700 },
        ],
        text: "フォームへの入力が終わりました。36項目のうち31項目は書類どおりです。残りの5項目だけ確認をお願いします。2023年からの変更が3件、2通りに印字された電話番号が1件、書類間の食い違いが1件あります。",
        work: { kind: "supplier" },
      },
      registered: {
        text: "青葉紙業の登録が完了しました。新しい振込先口座については経理部へ承認依頼を回しています。承認が下りるまでこの口座への支払いは保留されます。",
        next: ["支払サイトはやっぱり月末締め翌々月末払いにしてください"],
      },
      支払サイトはやっぱり月末締め翌々月末払いにしてください: {
        text: "締結済みの契約書と条件が変わるため、先に青葉紙業側の合意が必要です。変更依頼のメッセージを下書きしました。",
        approval: {
          request:
            "支払サイトを「{terms}」から「月末締め翌々月末払い」へ変更打診しますか？",
          facts: [
            ["宛先", "佐々木 美咲"],
            ["変更内容", "「{terms}」から月末締め翌々月末払いへ"],
            ["合意までの扱い", "「{terms}」のまま維持"],
          ],
          allow: "打診メールを送る",
          refuse: "送らない",
          allowed: "送信しました",
          refused: "送信を取りやめました",
          then: {
            steps: [
              {
                plan: "変更依頼を送信中",
                result: "変更依頼の送信完了",
                ms: 1100,
              },
            ],
            text: "佐々木 美咲さんに打診メールを送りました。先方の了承が取れ次第、マスタを更新します。",
          },
          instead: { text: "承知しました。「{terms}」のままにしておきます。" },
        },
      },
    },
  },
  zh: {
    title: "供应商登记表",
    note: "Agent 从 3 份材料中提取 36 项信息，只需核对拿不准的 5 项。",
    ask: "请根据这几份材料填一下青禾纸业的供应商登记表",
    sections: [
      {
        title: "企业信息",
        fields: [
          {
            id: "name",
            label: "企业名称",
            value: "青禾纸业有限公司",
            document: "certificate",
          },
          {
            id: "trade",
            label: "简称",
            value: "青禾纸业",
            document: "contract",
          },
          {
            id: "form",
            label: "企业类型",
            value: "有限责任公司",
            document: "certificate",
          },
          {
            id: "register",
            label: "注册号",
            value: "330402000162044",
            document: "certificate",
          },
          {
            id: "founded",
            label: "成立日期",
            value: "2009年4月3日",
            document: "certificate",
          },
          {
            id: "state",
            label: "省份",
            value: "浙江省",
            document: "certificate",
          },
          {
            id: "business",
            label: "主营业务",
            value: "纸品及包装材料",
            document: "contract",
          },
          {
            id: "website",
            label: "网站",
            value: "qinghepaper.example",
            document: "contract",
          },
        ],
      },
      {
        title: "地址与联系",
        fields: [
          {
            id: "country",
            label: "国家",
            value: "中国",
            document: "certificate",
          },
          {
            id: "street",
            label: "详细地址",
            value: "南湖区凌公塘路 215 号",
            document: "certificate",
            before: "秀洲区洪兴路 88 号",
            ask: {
              flag: "已变更",
              why: "对方今年 6 月搬迁了，系统里 2023 年的记录还是旧地址。",
            },
          },
          {
            id: "city",
            label: "城市",
            value: "嘉兴市",
            document: "certificate",
          },
          {
            id: "zip",
            label: "邮政编码",
            value: "314001",
            document: "certificate",
          },
          {
            id: "phone",
            label: "总机电话",
            value: "0573-85550148",
            document: "contract",
            ask: {
              flag: "不一致",
              why: "供货协议表格与页脚的最后一位数字不一致，哪一个是正确的？",
              readings: [
                { value: "0573-85550148", note: "协议表格" },
                { value: "0573-85550143", note: "协议页脚" },
              ],
            },
          },
          {
            id: "mail",
            label: "企业邮箱",
            value: "office@qinghepaper.example",
            document: "contract",
          },
        ],
      },
      {
        title: "联系人",
        fields: [
          {
            id: "contact",
            label: "联系人",
            value: "林舒雅",
            document: "contract",
            before: "周明远",
            ask: {
              flag: "已变更",
              why: "新合同由林舒雅签署，此前的对接人是周明远。",
            },
          },
          {
            id: "role",
            label: "职务",
            value: "大客户经理",
            document: "contract",
          },
          {
            id: "direct",
            label: "直线电话",
            value: "0573-85550178",
            document: "contract",
          },
          {
            id: "contactMail",
            label: "工作邮箱",
            value: "s.lin@qinghepaper.example",
            document: "contract",
          },
          {
            id: "orders",
            label: "接单邮箱",
            value: "orders@qinghepaper.example",
            document: "contract",
          },
        ],
      },
      {
        title: "税务信息",
        fields: [
          {
            id: "tax",
            label: "纳税人识别号",
            value: "913304026971418275",
            document: "certificate",
          },
          { id: "w9", label: "开票资料归档", value: "是" },
          { id: "exempt", label: "免税资格", value: "否" },
          { id: "report", label: "代扣代缴项", value: "否" },
        ],
      },
      {
        title: "银行账户",
        fields: [
          {
            id: "bank",
            label: "开户银行",
            value: "清溪商业银行",
            document: "bank",
          },
          {
            id: "routing",
            label: "联行号",
            value: "3133 3500 4182",
            document: "bank",
          },
          {
            id: "kind",
            label: "账户类型",
            value: "基本存款账户",
            document: "bank",
          },
          {
            id: "account",
            label: "银行账号",
            value: "3304 4471 0926 58",
            document: "bank",
            before: "3304 2208 5310 74",
            ask: {
              flag: "已变更",
              why: "收款账号与此前付款的账号不同。确认前请先拨打已知电话核实。",
            },
          },
          {
            id: "holder",
            label: "开户名称",
            value: "青禾纸业有限公司",
            document: "bank",
          },
          {
            id: "since",
            label: "启用日期",
            value: "2027年1月1日",
            document: "bank",
          },
        ],
      },
      {
        title: "合作条款",
        fields: [
          {
            id: "currency",
            label: "结算币种",
            value: "人民币",
            document: "contract",
          },
          {
            id: "terms",
            label: "付款账期",
            value: "30 天",
            document: "contract",
            ask: {
              flag: "不一致",
              why: "合同写的是 30 天，对方最近一封邮件同意给 45 天。",
              readings: [
                { value: "30 天", note: "按合同条款" },
                { value: "45 天", note: "按最新邮件" },
              ],
            },
          },
          {
            id: "method",
            label: "付款方式",
            value: "银行转账",
            document: "contract",
          },
          {
            id: "freight",
            label: "运费条款",
            value: "满 3,000 元免运费",
            document: "contract",
          },
          {
            id: "start",
            label: "生效日期",
            value: "2027年1月1日",
            document: "contract",
          },
          {
            id: "renewal",
            label: "续约方式",
            value: "按年续签",
            document: "contract",
          },
          { id: "owner", label: "负责部门", value: "采购部" },
        ],
      },
    ],
    papers: [
      {
        id: "certificate",
        name: "营业执照",
        heading: "营业执照登记信息",
        issuer: "市场监督管理局",
        intro: "经核准，该市场主体登记事项如下",
        rows: [
          ["name", "名称"],
          ["form", "类型"],
          ["register", "注册号"],
          ["founded", "成立日期"],
          ["state", "省份"],
          ["street", "住所"],
          ["city", "城市"],
          ["zip", "邮政编码"],
          ["country", "国家"],
          ["tax", "纳税人识别号"],
        ],
        again: ["tax", "913304026971413275"],
        foot: "核发日期 2026年11月30日",
      },
      {
        id: "bank",
        name: "开户证明",
        heading: "银行账户确认函",
        issuer: "清溪商业银行",
        intro: "兹证明我行客户开立结算账户信息如下",
        rows: [
          ["holder", "开户名称"],
          ["bank", "开户银行"],
          ["routing", "联行号"],
          ["kind", "账户类型"],
          ["account", "银行账号"],
          ["since", "收款启用日期"],
        ],
        foot: "2026年12月8日",
      },
      {
        id: "contract",
        name: "供货合同",
        heading: "采购供货协议",
        issuer: "青禾纸业",
        intro: "双方经协商一致，确认以下合作条款",
        rows: [
          ["trade", "供方"],
          ["business", "供应品类"],
          ["contact", "联系人"],
          ["role", "职务"],
          ["direct", "直线电话"],
          ["contactMail", "工作邮箱"],
          ["orders", "接单邮箱"],
          ["mail", "企业邮箱"],
          ["website", "网站"],
          ["currency", "结算币种"],
          ["terms", "付款账期"],
          ["method", "付款方式"],
          ["freight", "运费条款"],
          ["start", "生效日期"],
          ["renewal", "续约方式"],
          ["phone", "总机电话"],
        ],
        again: ["phone", "0573-85550143"],
        foot: "签署日期 2026年12月14日",
      },
    ],
    certain: (count) => `其余 ${count} 项与材料一致`,
    count: (count) => `共 ${count} 项`,
    overview: "查看完整表单",
    register: "登记青禾纸业",
    registering: "正在登记",
    registerNote: "创建供应商档案，并将新银行账户提交财务部审批。",
    registered: "已登记",
    rejected: "暂未完成登记",
    rejectedNote: "税务登记名录中查不到该纳税人识别号，尚未保存任何内容。",
    rejectedAsk: {
      flag: "未通过",
      why: "税务局登记名录中没有这个号码对应的企业。同一份证明的页脚中，表格里的 8 印为 3。",
      readings: [
        {
          value: "913304026971413275",
          note: "查到企业为青禾纸业有限公司",
          source: "营业执照页脚",
          fits: true,
        },
        {
          value: "913304026971418275",
          note: "未查到对应企业",
          source: "营业执照表格",
          fits: false,
        },
      ],
    },
    scripts: {
      请根据这几份材料填一下青禾纸业的供应商登记表: {
        sends: [
          { name: "certificate.pdf", bytes: 412000 },
          { name: "bank-letter.pdf", bytes: 158000 },
          { name: "supply-agreement.pdf", bytes: 1240000 },
        ],
        steps: [
          { plan: "正在读取 3 份材料", result: "已读取 3 份材料", ms: 1800 },
          {
            plan: "正在查找历史档案",
            result: "找到一条 2023 年的记录",
            detail: "青禾纸业曾合作至 2024 年春。",
            ms: 1400,
          },
          { plan: "正在填写 36 个字段", result: "已填写 36 个字段", ms: 1700 },
        ],
        text: "登记表已经填好了。36 项里有 31 项与材料完全一致，还有 5 项需要你确认，其中 3 项自 2023 年以来有变更，1 项电话号码印有两个版本，1 项在两份材料里不一致。",
        work: { kind: "supplier" },
      },
      registered: {
        text: "青禾纸业已完成登记。新银行账户已转交财务部审批，审批通过前暂不会向该账户付款。",
        next: ["账期还是改成 60 天吧"],
      },
      "账期还是改成 60 天吧": {
        text: "这与已签署的供货协议不一致，需要先征得青禾纸业同意。我已经拟好了申请。",
        approval: {
          request: "向青禾纸业申请将账期由 {terms}改为 60 天？",
          facts: [
            ["收件人", "林舒雅"],
            ["付款账期", "由 {terms}改为 60 天"],
            ["对方同意前", "仍按 {terms}执行"],
          ],
          allow: "发送申请",
          refuse: "暂不发送",
          allowed: "已发送申请",
          refused: "未发送",
          then: {
            steps: [{ plan: "正在发送申请", result: "已发送申请", ms: 1100 }],
            text: "申请已发给林舒雅，等她确认同意后我再更新登记表。",
          },
          instead: { text: "好的，账期继续保持 {terms}。" },
        },
      },
    },
  },
  en: {
    title: "New supplier",
    note: "The agent fills out 36 fields from three documents and only flags the five that need a call from you.",
    ask: "Can you fill out the supplier form for Alder Paper from these documents?",
    sections: [
      {
        title: "Company",
        fields: [
          {
            id: "name",
            label: "Legal name",
            value: "Alder Paper Co.",
            document: "certificate",
          },
          {
            id: "trade",
            label: "DBA name",
            value: "Alder Paper",
            document: "contract",
          },
          {
            id: "form",
            label: "Entity type",
            value: "Corporation",
            document: "certificate",
          },
          {
            id: "register",
            label: "Registry no.",
            value: "6204418",
            document: "certificate",
          },
          {
            id: "founded",
            label: "Incorporated",
            value: "April 3, 2009",
            document: "certificate",
          },
          {
            id: "state",
            label: "State",
            value: "Oregon",
            document: "certificate",
          },
          {
            id: "business",
            label: "Business",
            value: "Paper and packaging",
            document: "contract",
          },
          {
            id: "website",
            label: "Website",
            value: "alderpaper.example",
            document: "contract",
          },
        ],
      },
      {
        title: "Address",
        fields: [
          {
            id: "country",
            label: "Country",
            value: "United States",
            document: "certificate",
          },
          {
            id: "street",
            label: "Street",
            value: "2150 Mill Street",
            document: "certificate",
            before: "88 Harbor Road",
            ask: {
              flag: "Changed",
              why: "They relocated in June 2026. Our 2023 record still lists the old address.",
            },
          },
          {
            id: "city",
            label: "City",
            value: "Salem",
            document: "certificate",
          },
          {
            id: "zip",
            label: "ZIP code",
            value: "97301",
            document: "certificate",
          },
          {
            id: "phone",
            label: "Main phone",
            value: "(503) 555-0148",
            document: "contract",
            ask: {
              flag: "Conflict",
              why: "The last digit differs between the table and the footer of the agreement. Which one is right?",
              readings: [
                { value: "(503) 555-0148", note: "Agreement table" },
                { value: "(503) 555-0143", note: "Agreement footer" },
              ],
            },
          },
          {
            id: "mail",
            label: "Email",
            value: "office@alderpaper.example",
            document: "contract",
          },
        ],
      },
      {
        title: "Contact",
        fields: [
          {
            id: "contact",
            label: "Contact",
            value: "Rachel Ortiz",
            document: "contract",
            before: "Mark Dunn",
            ask: {
              flag: "Changed",
              why: "Rachel Ortiz signed the new agreement. Mark Dunn was our prior contact.",
            },
          },
          {
            id: "role",
            label: "Role",
            value: "Account manager",
            document: "contract",
          },
          {
            id: "direct",
            label: "Direct line",
            value: "(503) 555-0178",
            document: "contract",
          },
          {
            id: "contactMail",
            label: "Email",
            value: "r.ortiz@alderpaper.example",
            document: "contract",
          },
          {
            id: "orders",
            label: "Order email",
            value: "orders@alderpaper.example",
            document: "contract",
          },
        ],
      },
      {
        title: "Tax",
        fields: [
          {
            id: "tax",
            label: "EIN",
            value: "93-0418276",
            document: "certificate",
          },
          { id: "w9", label: "W-9 on file", value: "Yes" },
          { id: "exempt", label: "Tax exempt", value: "No" },
          { id: "report", label: "1099 required", value: "No" },
        ],
      },
      {
        title: "Bank account",
        fields: [
          {
            id: "bank",
            label: "Bank",
            value: "Cascade Community Bank",
            document: "bank",
          },
          {
            id: "routing",
            label: "Routing no.",
            value: "000 418 226",
            document: "bank",
          },
          {
            id: "kind",
            label: "Account type",
            value: "Checking",
            document: "bank",
          },
          {
            id: "account",
            label: "Account no.",
            value: "4471 0926 58",
            document: "bank",
            before: "2208 5310 74",
            ask: {
              flag: "Changed",
              why: "Differs from the account we paid previously. Verify by calling a number already on file before accepting.",
            },
          },
          {
            id: "holder",
            label: "Account holder",
            value: "Alder Paper Co.",
            document: "bank",
          },
          {
            id: "since",
            label: "Effective date",
            value: "January 1, 2027",
            document: "bank",
          },
        ],
      },
      {
        title: "Terms",
        fields: [
          {
            id: "currency",
            label: "Currency",
            value: "US dollars",
            document: "contract",
          },
          {
            id: "terms",
            label: "Payment terms",
            value: "Net 30",
            document: "contract",
            ask: {
              flag: "Conflict",
              why: "The signed agreement says Net 30, while their latest email offers Net 45.",
              readings: [
                { value: "Net 30", note: "Per signed agreement" },
                { value: "Net 45", note: "Per latest email" },
              ],
            },
          },
          {
            id: "method",
            label: "Payment method",
            value: "ACH transfer",
            document: "contract",
          },
          {
            id: "freight",
            label: "Shipping",
            value: "Free over $500",
            document: "contract",
          },
          {
            id: "start",
            label: "Start date",
            value: "January 1, 2027",
            document: "contract",
          },
          {
            id: "renewal",
            label: "Renewal",
            value: "Annual",
            document: "contract",
          },
          { id: "owner", label: "Owner", value: "Procurement" },
        ],
      },
    ],
    papers: [
      {
        id: "certificate",
        name: "Articles",
        heading: "Articles of incorporation",
        issuer: "State Corporation Division",
        intro: "This office certifies the following record on file:",
        rows: [
          ["name", "Entity name"],
          ["form", "Entity type"],
          ["register", "Registry number"],
          ["founded", "Date of incorporation"],
          ["state", "State"],
          ["street", "Principal office"],
          ["city", "City"],
          ["zip", "ZIP code"],
          ["country", "Country"],
          ["tax", "EIN"],
        ],
        again: ["tax", "93-0413276"],
        foot: "Issued November 30, 2026",
      },
      {
        id: "bank",
        name: "Bank letter",
        heading: "Account verification letter",
        issuer: "Cascade Community Bank",
        intro:
          "This confirms that the customer below maintains the following account with us:",
        rows: [
          ["holder", "Account holder"],
          ["bank", "Bank"],
          ["routing", "ABA routing number"],
          ["kind", "Account type"],
          ["account", "Account number"],
          ["since", "Effective for payments"],
        ],
        foot: "December 8, 2026",
      },
      {
        id: "contract",
        name: "Agreement",
        heading: "Supply agreement",
        issuer: "Alder Paper",
        intro: "The parties agree to the commercial terms below:",
        rows: [
          ["trade", "Supplier"],
          ["business", "Products"],
          ["contact", "Account contact"],
          ["role", "Title"],
          ["direct", "Direct phone"],
          ["contactMail", "Contact email"],
          ["orders", "Purchase orders"],
          ["mail", "General email"],
          ["website", "Website"],
          ["currency", "Currency"],
          ["terms", "Payment terms"],
          ["method", "Payment method"],
          ["freight", "Shipping"],
          ["start", "Effective date"],
          ["renewal", "Renewal"],
          ["phone", "Main phone"],
        ],
        again: ["phone", "(503) 555-0143"],
        foot: "Signed December 14, 2026",
      },
    ],
    certain: (count) => `${count} other fields match the documents`,
    count: (count) => `${count} fields`,
    overview: "Show full form",
    register: "Register Alder Paper",
    registering: "Registering",
    registerNote:
      "Creates the supplier record and routes the new bank account to Accounting for approval.",
    registered: "Registered",
    rejected: "Registration blocked",
    rejectedNote: "This EIN doesn't match IRS TIN records. Nothing was saved.",
    rejectedAsk: {
      flag: "Rejected",
      why: "IRS TIN matching has no record of a company under this EIN. The footer of the same certificate prints a 3 where the table has an 8.",
      readings: [
        {
          value: "93-0413276",
          note: "Match: Alder Paper Co.",
          source: "Certificate footer",
          fits: true,
        },
        {
          value: "93-0418276",
          note: "No match",
          source: "Certificate table",
          fits: false,
        },
      ],
    },
    scripts: {
      "Can you fill out the supplier form for Alder Paper from these documents?":
        {
          sends: [
            { name: "certificate.pdf", bytes: 412000 },
            { name: "bank-letter.pdf", bytes: 158000 },
            { name: "supply-agreement.pdf", bytes: 1240000 },
          ],
          steps: [
            {
              plan: "Reading 3 documents",
              result: "Read 3 documents",
              ms: 1800,
            },
            {
              plan: "Checking prior vendor records",
              result: "Found a record from 2023",
              detail: "Alder Paper was an active supplier through spring 2024.",
              ms: 1400,
            },
            {
              plan: "Filling out 36 fields",
              result: "Filled out 36 fields",
              ms: 1700,
            },
          ],
          text: "I've filled out the form. 31 of the 36 fields match the documents cleanly. Five need your call: three changed since 2023, one phone number is printed in two versions, and one conflicts across documents.",
          work: { kind: "supplier" },
        },
      registered: {
        text: "Alder Paper is registered. Accounting has the new bank account queued for verification, and payouts stay on hold until they approve it.",
        next: ["Let's make the payment terms Net 60 instead"],
      },
      "Let's make the payment terms Net 60 instead": {
        text: "Since the signed agreement isn't Net 60, Alder Paper needs to sign off on that change first. I drafted a request for you.",
        approval: {
          request: "Ask Alder Paper for Net 60 instead of {terms}?",
          facts: [
            ["To", "Rachel Ortiz"],
            ["Requested terms", "Net 60 instead of {terms}"],
            ["Until confirmed", "{terms} remains in effect"],
          ],
          allow: "Send request",
          refuse: "Don't send",
          allowed: "Request sent",
          refused: "Not sent",
          then: {
            steps: [
              {
                plan: "Sending terms request",
                result: "Sent terms request",
                ms: 1100,
              },
            ],
            text: "Sent to Rachel Ortiz. Once she confirms in writing, I'll update the record.",
          },
          instead: { text: "Sounds good, keeping {terms}." },
        },
      },
    },
  },
});
