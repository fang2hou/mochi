# 中文前端术语表（`zh`）

**开发者文档**用前端惯用词写清操作、条件和结果。简体和台湾繁体的开发者标题及说明统一保留 `Agent`，如「Agent 执行记录」「子 Agent」。台湾繁体词汇和句式见独立的 `zh-Hant.md`。组件标题和分类以预览站为准，不在术语表另抄一份。

**产品界面**用用户在当前任务里熟悉的词。按钮说下一步，如「使用优惠码」；状态写结果，如「已保存」。把礼品卡金额存入账户才叫「兑换」。在日历和结算里，「没空」「还需支付」比后台字段名自然。读屏名称要说清对象。

本表只约定 mochi 的简体中文（`zh`）。

标题、说明和组件描述要清楚自然，像好的中文产品文档，不要像聊天：「配好」「装好」「连好」「弄」「搞定」这类口语不用在标题和说明里，写「配置」「安装」「连接」「完成」。例如「让 Agent 帮你配置」，不写「让 Agent 帮你配好」。示例对话里的人照常说话，不受这条限制。

| Term                                          | Our word                                        | What not to write                                                              |
| --------------------------------------------- | ----------------------------------------------- | ------------------------------------------------------------------------------ |
| component / subcomponent                      | 组件 / 子组件                                   | 零件、部件                                                                     |
| design token                                  | 设计 Token / Token                              | 设计变量、设计令牌                                                             |
| theme / preset                                | 主题 / 预设配色                                 | 皮肤                                                                           |
| prop                                          | 属性（代码标识符保持原样）                      | 特性、参数（指代 JSX prop 时）                                                 |
| controlled / uncontrolled                     | 受控（由应用传值） / 非受控（组件自行维护状态） | —                                                                              |
| slot (`leading` / `trailing`)                 | 前置内容 / 后置内容                             | 前导位、尾巴                                                                   |
| render / mount                                | 渲染 / 挂载                                     | 画出、描出、放进文档                                                           |
| Portal / `PortalHost`                         | Portal / Portal 容器                            | 传送门、另一个窗口                                                             |
| Provider                                      | Provider                                        | 提供者、供应器                                                                 |
| lazy load / preload                           | 懒加载 / 预加载                                 | 延迟读取、按需加载（作 `lazy-module` 组件名）                                  |
| `ErrorBoundary`                               | 错误边界                                        | 窗格                                                                           |
| overlay (group)                               | 浮层                                            | 覆盖层、叠层                                                                   |
| motion (group)                                | 动效                                            | 动作、运动                                                                     |
| AI agent / sub-agent                          | Agent / 子 Agent                                | 智能体、代理、代理程式、机器人                                                 |
| `UiText`                                      | 组件文案                                        | 组件文字                                                                       |
| `Input` / `Textarea`                          | 输入框 / 多行输入框                             | 文字栏、多行输入                                                               |
| `NumberField` / `SearchField`                 | 数字输入框 / 搜索框                             | 数字输入、检索栏                                                               |
| `Field` / `Fieldset`                          | 表单项 / 表单分组                               | 字段框、项目                                                                   |
| `InlineEdit`                                  | 行内编辑                                        | 就地编辑、原地输入                                                             |
| `Select`                                      | 选择器                                          | 选择框、选择菜单                                                               |
| `Combobox`                                    | 可搜索选择框（ARIA：组合框）                    | 不区分搜索和选择用途的名称                                                     |
| `Checkbox` / indeterminate                    | 复选框 / 半选                                   | 勾选框、部分选中                                                               |
| `RadioGroup`                                  | 单选框组（单个称单选框）                        | 单选、单选按钮组                                                               |
| `Switch`                                      | 开关                                            | 切换器                                                                         |
| `Slider`                                      | 滑块                                            | 拉杆、滑动条                                                                   |
| `SegmentedControl`                            | 分段控制器                                      | 分段选择、分段切换                                                             |
| `Tabs`                                        | 标签页                                          | 选项卡、页签                                                                   |
| `Toggle` / `ToggleGroup`                      | 切换按钮 / 切换按钮组                           | 开关按钮、切换组                                                               |
| `Dialog` / `AlertDialog`                      | 对话框 / 确认对话框                             | 弹窗（作正式组件名）、警告框                                                   |
| `Popover`                                     | 气泡卡片                                        | 气泡（易与消息气泡混淆）、浮窗                                                 |
| `ActionBar`                                   | 操作栏                                          | 悬浮栏                                                                         |
| `Tooltip`                                     | 文字提示                                        | 工具提示、小提示                                                               |
| `Menu` / `ContextMenu`                        | 菜单 / 右键菜单                                 | 上下文菜单                                                                     |
| `PreviewCard`                                 | 预览卡片                                        | 悬停卡                                                                         |
| `Toast`                                       | Toast                                           | 轻提示、吐司                                                                   |
| `Drawer`                                      | 抽屉                                            | 侧滑层                                                                         |
| `Badge` / `Chip`                              | 徽标 / 标签                                     | 徽章（混用）、芯片、纸片                                                       |
| `Progress` / `Meter`                          | 进度条 / 用量条                                 | 计量器                                                                         |
| `Spinner`                                     | 加载指示器                                      | 加载指示、转圈                                                                 |
| `Skeleton`                                    | 骨架屏                                          | 骨架图形、加载中的形状、占位图                                                 |
| `Separator`                                   | 分割线                                          | 分隔线（不混用）                                                               |
| `ErrorBanner` / `Notice`                      | 错误提示条 / 页内提示                           | 内联提示、错误条、提示框、提示栏                                               |
| `InlineMeta` / `DescriptionList`              | 元信息 / 描述列表                               | 信息项、并列信息                                                               |
| `Surface`                                     | 容器                                            | 表面（直译，看不出是容器）、底面                                               |
| `ScrollArea`                                  | 滚动区域                                        | 滚动框                                                                         |
| `ButtonPair`                                  | 双按钮组                                        | 按钮对                                                                         |
| `Collapsible` / `Accordion`                   | 折叠面板 / 手风琴                               | 折叠（单独动词作组件名）                                                       |
| `Page` / `PageHeader`                         | 页面布局 / 页头                                 | 页面（泛指不清）、页面标题栏                                                   |
| `StatTile`                                    | 数据卡片                                        | 统计数值、数据块、数字砖                                                       |
| `EmptyState`                                  | 空状态                                          | 空白状态                                                                       |
| `Resizable`                                   | 分割面板                                        | 可调面板、伸缩板                                                               |
| `resizable-frame`                             | 可调尺寸框、手柄                                | 拉角                                                                           |
| `Calendar` / `DatePicker`                     | 日历 / 日期选择器                               | 月历、日期选择                                                                 |
| `TimePicker` / `ElapsedTime`                  | 时间段选择器 / 已用时间                         | 时间段选择、计时器（真正的计时器除外）                                         |
| `Presence` / `ContentTransition`              | 出入场过渡 / 内容过渡                           | 显隐过渡、出场与退场、内容调换                                                 |
| `useScaleCorrection`                          | 缩放补偿                                        | 缩放校正、保形圆角、稳定的圆角                                                 |
| `Caret`                                       | 输入光标                                        | 文字光标                                                                       |
| `TextMorph` / with `variants` / `ShimmerText` | 字符过渡 / 宽度稳定文本 / 流光文本              | 文本变形（像是把字拉变形）、动态文本、定宽文本（会被理解为等宽字体）、流光文字 |
| `SelectionIndicator` / `ListHighlight`        | 选中高亮 / 列表高亮                             | 滑动底色、跟随底色、选中滑块                                                   |
| `ModelPicker` / `ContextMeter`                | 模型选择器 / 上下文用量                         | 模型选择、对话空间                                                             |
| `Questionnaire` / `Suggestion`                | 追问表单 / 推荐提问                             | 提问表单、提问确认、提问建议                                                   |
| `FileChanges`                                 | 文件变更                                        | 文件改动                                                                       |
| `MessageQueue` / `MessageEditor`              | 待发队列 / 消息编辑                             | 待发消息、编辑消息（动词短语作标题）                                           |
| `ReadAloud`                                   | 语音朗读                                        | 朗读（作组件名偏短）                                                           |
| tone / variant / size                         | 色调 / 变体 / 尺寸                              | 语气、款式、大小（指 `size` 属性时）                                           |
| default / hover / pressed                     | 默认 / 悬停 / 按下                              | 平时、鼠标放上去、按住                                                         |
| focus / focus ring                            | 焦点 / 焦点环                                   | 对焦、高亮外框                                                                 |
| disabled / read-only / invalid                | 禁用 / 只读 / 校验未通过                        | 无效、只看、不合法                                                             |
| border-radius / squircle                      | 圆角 / squircle（连续曲率圆角）                 | 超椭圆角、方圆                                                                 |
| layout shift / viewport / clip                | 布局偏移 / 视口 / 裁切                          | 窗口范围、切掉                                                                 |
| transition / easing / spring                  | 过渡 / 缓动曲线 / 弹簧曲线                      | 变化过程、快慢线                                                               |
| `leading` / `trailing` edge (motion)          | 直接说明动作，如「一端先到位」                  | 前缘、后缘、前沿、后沿、先到与后到的边                                         |
| `prefers-reduced-motion`                      | 减弱动态效果                                    | 减少动画设置                                                                   |
| open / close / expand / collapse              | 打开 / 关闭 / 展开 / 收起                       | 弹开、消掉、叠起来                                                             |
| drag / swipe / undo / redo                    | 拖拽 / 滑动 / 撤销 / 重做                       | 拉动、划走、反悔                                                               |
| `AgentSteps` / `Terminal`                     | Agent 步骤 / 终端                               | 执行步骤、命令执行                                                             |
| `AudioVisualizer` / `VoiceAvatar`             | 音频可视化 / 语音形象                           | 音量波形、声音的脸                                                             |
| `DateLabel` / `Citation`                      | 日期标签 / 引用来源                             | 出处                                                                           |
