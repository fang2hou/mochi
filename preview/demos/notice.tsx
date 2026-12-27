import { WifiOff } from "lucide-react";
import { useState } from "react";
import { Button } from "../../registry/ui/button";
import { Card, CardHeader, CardTitle } from "../../registry/ui/card";
import { Notice } from "../../registry/ui/notice";
import {
  type DemoMeta,
  defineTexts,
  Example,
  Examples,
  useTexts,
  Variants,
} from "../src/demo";

export const meta: DemoMeta = {
  title: { ja: "コールアウト", zh: "页内提示", en: "Notice" },
  group: "layout",
  order: 12,
};

export const texts = defineTexts({
  ja: {
    basic: "基本",
    titled: "タイトル付き",
    ownIcon: "カスタムアイコン",
    noIcon: "アイコンなし",
    narrow: "幅が狭いとき",
    again: "もう一度表示",
    tones: "トーン",
    tonesNote: "tone に応じて、アイコンと読み上げの優先度も変わります。",
    readOnly2: "この文書は閲覧専用です",
    prices: "明日から新しい料金プランが適用されます",
    drafted: "下書きを作成しました。内容をご確認ください",
    allSaved: "すべての変更を保存しました",
    notSaved: "別の画面で更新されたため、この変更は保存されていません",
    payment: "お支払いを確認できませんでした",
    withActions: "アクション付き",
    withActionsNote: "幅に収まらないとき、ボタンは本文の下に移ります。",
    offline: "オフラインです",
    offlineText: "接続が戻り次第、変更は自動で保存されます。",
    close: "閉じる",
    reconnect: "再接続",
    scene: "編集の競合",
    minutes: "議事録",
    latest: "最新版を表示",
    keep: "この内容で上書き",
    elsewhere: "別の画面で更新されました",
    agreed: "公開日は3月10日とし、説明会を2月中に2回開くことで合意しました。",
  },
  zh: {
    basic: "基本用法",
    titled: "带标题",
    ownIcon: "自定义图标",
    noIcon: "不带图标",
    narrow: "窄容器换行",
    again: "再显示一次",
    tones: "色调",
    tonesNote: "切换色调会自动匹配对应图标和屏幕阅读器播报方式。",
    readOnly2: "此文档仅供查看",
    prices: "新的价格方案从明天起生效",
    drafted: "草稿已生成，请确认内容",
    allSaved: "所有更改都已保存",
    notSaved: "文档已在其他地方更新，当前修改尚未保存",
    payment: "扣款未成功",
    withActions: "带操作",
    withActionsNote: "空间不足时，操作按钮自动换到下方。",
    offline: "当前离线",
    offlineText: "恢复连接后，更改会自动保存。",
    close: "关闭",
    reconnect: "重新连接",
    scene: "内容冲突",
    minutes: "会议纪要",
    latest: "切换到最新版本",
    keep: "用当前内容覆盖",
    elsewhere: "已在别处更新",
    agreed: "双方商定 3 月 10 日正式上线，2 月份办两场说明会。",
  },
  en: {
    basic: "Basic",
    titled: "With a title",
    ownIcon: "Custom icon",
    noIcon: "Without an icon",
    narrow: "Narrow container",
    again: "Show again",
    tones: "Tones",
    tonesNote:
      "Each tone picks a matching icon and announces itself appropriately to screen readers.",
    readOnly2: "This document is read-only",
    prices: "New pricing takes effect tomorrow",
    drafted: "A draft is ready for review",
    allSaved: "All changes saved",
    notSaved: "Updated in another session, so your changes weren’t saved",
    payment: "We couldn’t verify your payment",
    withActions: "With actions",
    withActionsNote: "",
    offline: "You’re offline",
    offlineText: "Changes save automatically once you’re back online.",
    close: "Close",
    reconnect: "Reconnect",
    scene: "Version conflict",
    minutes: "Meeting notes",
    latest: "Use latest",
    keep: "Keep this one",
    elsewhere: "Edited in another tab",
    agreed:
      "We agreed to launch on Mar 10 and run two customer briefings in February.",
  },
});

function Basic() {
  const t = useTexts(texts);
  return <Notice style={{ width: 640 }}>{t.readOnly2}</Notice>;
}

function Tones() {
  const t = useTexts(texts);
  return (
    <Variants by="tone" wide>
      <Notice tone="neutral">{t.readOnly2}</Notice>
      <Notice tone="accent">{t.prices}</Notice>
      <Notice tone="ai">{t.drafted}</Notice>
      <Notice tone="success">{t.allSaved}</Notice>
      <Notice tone="warning">{t.notSaved}</Notice>
      <Notice tone="danger">{t.payment}</Notice>
    </Variants>
  );
}

function WithTitle() {
  const t = useTexts(texts);
  return (
    <Notice tone="warning" title={t.offline} style={{ width: 640 }}>
      {t.offlineText}
    </Notice>
  );
}

function OwnIcon() {
  const t = useTexts(texts);
  return (
    <Notice tone="warning" icon={WifiOff} style={{ width: 640 }}>
      {t.offlineText}
    </Notice>
  );
}

function NoIcon() {
  const t = useTexts(texts);
  return (
    <Notice tone="accent" icon={null} style={{ width: 640 }}>
      {t.prices}
    </Notice>
  );
}

function WithActions() {
  const t = useTexts(texts);
  return (
    <Notice
      tone="warning"
      title={t.offline}
      icon={WifiOff}
      style={{ width: 640 }}
      actions={
        <>
          <Button tone="ghost" size="compact">
            {t.close}
          </Button>
          <Button tone="ghost" size="compact">
            {t.reconnect}
          </Button>
        </>
      }
    >
      {t.offlineText}
    </Notice>
  );
}

function Narrow() {
  const t = useTexts(texts);
  return (
    <Notice
      tone="warning"
      title={t.offline}
      icon={WifiOff}
      style={{ width: 340 }}
      actions={
        <>
          <Button tone="ghost" size="compact">
            {t.close}
          </Button>
          <Button tone="ghost" size="compact">
            {t.reconnect}
          </Button>
        </>
      }
    >
      {t.offlineText}
    </Notice>
  );
}

function Conflict() {
  const t = useTexts(texts);
  const [conflict, setConflict] = useState(true);
  return (
    <Card style={{ width: 720 }}>
      <CardHeader>
        <CardTitle>{t.minutes}</CardTitle>
      </CardHeader>
      {conflict && (
        <Notice
          tone="warning"
          actions={
            <>
              <Button
                tone="ghost"
                size="compact"
                onClick={() => setConflict(false)}
              >
                {t.latest}
              </Button>
              <Button
                tone="ghost"
                size="compact"
                onClick={() => setConflict(false)}
              >
                {t.keep}
              </Button>
            </>
          }
        >
          {t.elsewhere}
        </Notice>
      )}
      {t.agreed}
      {!conflict && (
        <Button tone="ghost" size="small" onClick={() => setConflict(true)}>
          {t.again}
        </Button>
      )}
    </Card>
  );
}

export default function NoticeDemo() {
  const t = useTexts(texts);
  return (
    <Examples>
      <Example title={t.basic} of={Basic} />
      <Example title={t.tones} note={t.tonesNote} of={Tones} />
      <Example title={t.titled} of={WithTitle} />
      <Example title={t.ownIcon} of={OwnIcon} />
      <Example title={t.noIcon} of={NoIcon} />
      <Example title={t.withActions} of={WithActions} />
      <Example title={t.narrow} note={t.withActionsNote} of={Narrow} />
      <Example title={t.scene} ground="desk" of={Conflict} />
    </Examples>
  );
}
