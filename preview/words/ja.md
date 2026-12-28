# 日本語の用語と表記ルール

mochi のドキュメント・デモ・内蔵 UI テキスト（`ja`）を執筆・編集するときに守る基準です。日本のフロントエンド開発者（React 公式ドキュメント、MDN Web Docs、SmartHR Design System、デジタル庁デザインシステムなど）で定着している用語を使います。

- **文体**: 説明文・注釈は「です・ます」調、コンポーネント名は体言止め（名詞句）にします。サンプルの見出しは、名詞が続いて読みにくいときは「アイコン表示に折りたたむ」のように動詞で書きます。
- **簡潔さ**: 「〜することができます」は「〜できます」に縮め、`の` の連続（3 回以上）や比喩的な言い回しを避けます。`良い例`・`避けたい例`（Do / Don't）はコードレビューのようにルールを先に書きます。
- **スペースと記号**: 英数字の識別子（`React 19`、`label prop`）の前後には半角スペースを 1 つ入れ、数字と単位の間は空けません（`36px`、`25MB`）。単位付きの数字・日本語の助数詞・日時・割合（`36px`、`3件`、`12月28日`、`15時`、`12%`）には入れません。並列の情報を `・` や `/` や `|` で区切らないでください。

| Term                                   | 使う言葉                                          | 書かない言葉                                                       |
| -------------------------------------- | ------------------------------------------------- | ------------------------------------------------------------------ |
| component / part                       | コンポーネント                                    | 部品、パーツ                                                       |
| sub-component                          | サブコンポーネント                                | 各部品、子部品                                                     |
| control                                | コントロール                                      | 部品、操作部                                                       |
| props / property                       | Props / prop                                      | プロパティ（タブ名）、属性（React Props の意味で）                 |
| default value                          | デフォルト値                                      | 既定値、初期設定値                                                 |
| design token                           | トークン                                          | 設計変数                                                           |
| appearance (light / dark)              | 外観                                              | 明るさ                                                             |
| main / accent colour                   | メインカラー / アクセントカラー                   | 主色、目を引く色                                                   |
| surface / background                   | サーフェス（コンポーネント名・トークン名） / 背景 | 面、白い面、地、地の色                                             |
| tone / variant                         | トーン / バリアント                               | 色調、種類                                                         |
| typography / font weight               | タイポグラフィ / フォントウェイト                 | 書体（サイズ等を含む見出し）、文字の太さ                           |
| spacing / padding, inset               | 余白                                              | スペーシング、間隔（トークン見出し）、隙間                         |
| border radius / squircle               | 角丸 / squircle                                   | 角の丸み、丸み                                                     |
| shadow                                 | シャドウ                                          | 影（トークン見出し）                                               |
| easing / duration                      | イージング / 時間                                 | デュレーション、曲線、動きの長さ                                   |
| focus ring / overlay / portal          | フォーカスリング / オーバーレイ / ポータル        | フォーカスの枠、浮き層、別枠                                       |
| do / don't                             | 良い例 / 避けたい例                               | 推奨 / 非推奨（「非推奨」は deprecated と読まれる）                |
| group: `agents`                        | AI エージェント                                   | AIエージェント（スペースなし）                                     |
| `ui-text`                              | 内蔵テキスト                                      | UI テキスト（画面の文言すべてを指す）、部品の文言                  |
| `input` / input box in prose           | テキストフィールド / 入力欄                       | テキスト入力                                                       |
| `textarea`                             | テキストエリア                                    | 複数行テキスト                                                     |
| `field`                                | フォームフィールド                                | フォーム項目                                                       |
| `inline-edit`                          | インライン編集                                    | その場で編集                                                       |
| `search-field` / `number-field`        | 検索フィールド / 数値フィールド                   | 検索欄、数値入力                                                   |
| `select` / `simple-select`             | セレクト / シンプルセレクト                       | 選択枠、表形式のセレクト                                           |
| `combobox`                             | コンボボックス                                    | 組み合わせ入力                                                     |
| `radio-group`                          | ラジオグループ                                    | ラジオボタン（グループ全体のコンポーネント名として）               |
| `segmented-control`                    | セグメントコントロール                            | セグメント切り替え、切り替え                                       |
| `toggle` / `toggle-group`              | トグルボタン / トグルグループ                     | 切り替えボタン                                                     |
| `dialog` / `alert-dialog`              | ダイアログ / アラートダイアログ                   | 確認ダイアログ（コンポーネント名として）                           |
| `popover` / `tooltip`                  | ポップオーバー / ツールチップ                     | 吹き出し、ヒント                                                   |
| `toast` / `drawer`                     | トースト / ドロワー                               | 通知ポップアップ、引き出し                                         |
| `portal-host`                          | ポータル描画先                                    | ポータルホスト、別ウィンドウ                                       |
| `stable-width-text`                    | 幅を保つテキスト                                  | 固定幅テキスト（等幅フォントと読まれる）                           |
| `progress` / `meter`                   | プログレスバー / メーター                         | 進捗バー                                                           |
| `spinner`                              | スピナー                                          | 回る印、回転マーク                                                 |
| `skeleton` / `skeleton-shape`          | スケルトン / 定型スケルトン                       | スケルトンシェイプ、骨組み、読み込み中の形                         |
| `kbd`                                  | キー表記                                          | キーボードの鍵                                                     |
| `separator`                            | セパレーター                                      | 区切り棒                                                           |
| `feedback`                             | フィードバック                                    | 操作の応答                                                         |
| `metadata`                             | メタデータ                                        | 並ぶ情報                                                           |
| `scroll-area`                          | スクロールエリア                                  | スクロール領域                                                     |
| `button-pair`                          | ボタンペア                                        | ボタンのペア                                                       |
| `collapsible` / `accordion`            | 折りたたみ / アコーディオン                       | コラプシブル                                                       |
| `notice`                               | コールアウト                                      | インライン通知（通知はプッシュ通知やトーストと読まれる）、お知らせ |
| `stat-tile`                            | 数値タイル                                        | 統計タイル（統計は分析の意味になる）                               |
| `empty-state`                          | 空の状態                                          | エンプティステート                                                 |
| `resizable`                            | リサイズパネル                                    | 可変枠                                                             |
| `resizable-frame`                      | リサイズフレーム、ハンドル                        | 可変枠、つまみ                                                     |
| `date-picker` / `time-range-picker`    | 日付ピッカー / 時間帯ピッカー                     | 日付の選択、時間帯の選択                                           |
| `presence`                             | 表示アニメーション                                | プレゼンス（在席状況と読まれる）、表示と退場                       |
| `use-scale-correction`                 | スケール補正                                      | 角丸の維持、変わらない角丸                                         |
| `caret`                                | キャレット                                        | 文字カーソル                                                       |
| `content-transition`                   | コンテンツ切り替え                                | コンテンツトランジション、内容の入れ替え                           |
| `text-morph`                           | テキストモーフィング                              | テキスト遷移、変わる文字                                           |
| `lazy-module`                          | 遅延読み込み                                      | あとから読み込むコード                                             |
| `shimmer-text` / shimmer               | シマーテキスト / シマー                           | 光る文字、光が通る                                                 |
| `selection-indicator`                  | 選択インジケーター                                | 選択の背景                                                         |
| `list-highlight`                       | リストハイライト                                  | 追従ハイライト、追いかける背景                                     |
| `chat-thread`                          | チャットスレッド                                  | 会話のスレッド                                                     |
| `composer`                             | メッセージ入力欄                                  | コンポーザー（作曲家や PHP のツールと読まれる）                    |
| `model-picker`                         | モデルピッカー                                    | モデルの選択                                                       |
| `context-meter`                        | コンテキストメーター                              | 会話の残り容量                                                     |
| `agent-steps`                          | エージェントステップ                              | 実行ステップ、作業の手順                                           |
| `reasoning`                            | 思考過程                                          | 考えの過程                                                         |
| `tool-call` / `terminal`               | ツール呼び出し / ターミナル                       | ツールの利用、コマンドの実行                                       |
| `plan` / `approval`                    | 実行計画 / 実行許可                               | 進め方、実行承認（社内の承認手続きと読まれる）                     |
| `questionnaire`                        | 質問フォーム                                      | 確認の質問                                                         |
| `file-changes`                         | ファイル変更                                      | 変更したファイル                                                   |
| `checkpoint`                           | チェックポイント                                  | 戻れる地点                                                         |
| `code-block`                           | コードブロック                                    | コード（コンポーネント名として）                                   |
| `suggestion` / `marker`                | プロンプト候補 / マーカー                         | 質問の候補、会話の区切り                                           |
| `dictation` / `read-aloud`             | 音声入力 / 読み上げ                               | 口述入力                                                           |
| `voice-conversation`                   | 音声会話                                          | 音声での会話                                                       |
| `audio-visualizer` / `voice-avatar`    | オーディオビジュアライザー / 音声アバター         | 声の大きさ、声の顔                                                 |
| `message-queue` / `message-editor`     | メッセージキュー / メッセージ編集                 | 送信待ち、メッセージの編集                                         |
| `agent-icons`                          | エージェントアイコン                              | エージェントのアイコン                                             |
| states: disabled / read-only / loading | 無効 / 読み取り専用 / 読み込み中                  | 使用不可、閲覧のみ（prop 状態名として）                            |
| interaction: hover / focus             | ホバー / フォーカス                               | ポインターを重ねる、焦点を当てる                                   |
| action: expand / collapse / dismiss    | 展開・折りたたむ / 閉じる                         | 開き広げる、たたむ、消す                                           |
| `error-banner` / `error-boundary`      | エラーバナー / エラーバウンダリ                   | エラーバー、ペイン                                                 |
| `timeline` / `page-contents`           | タイムライン / ページ目次                         |                                                                    |
| `action-bar` / `anchored-popover`      | アクションバー / アンカーポップオーバー           | フローティングバー、フローティングパネル                           |
| `date-label` / `citation`              | 日付ラベル / 出典                                 | 引用元                                                             |
| open point of a meeting                | タスク                                            | 宿題                                                               |
