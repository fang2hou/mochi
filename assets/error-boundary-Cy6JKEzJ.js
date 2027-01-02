var e={texts:{card:`放入卡片`,dialog:`放入對話方塊`,words:`自訂錯誤訊息`,dialogNote:`對話方塊內的元件發生錯誤時會自動關閉並顯示 Toast 通知，下次開啟時重新嘗試渲染。`,message:`目前無法載入用量資料`,again:`重新載入`,kept:`區塊內錯誤攔截`,keptNote:`邊界內的元件發生錯誤時不影響頁面其餘部分，點擊重試只會重新渲染該區塊。`,usage:`本月用量`,usageText:`本月共建立 128 份文件。`,raise:`觸發錯誤`,custom:`自訂外框`},code:{basic:`import { useState } from "react";
import { Button } from "./ui/button";
import { ErrorBoundary } from "./ui/error-boundary";

function Usage({ broken }: { readonly broken: boolean }) {
  if (broken) throw new Error("The usage has no total");
  return <p>本月共建立 128 份文件。</p>;
}

const column = {
  display: "grid",
  justifyItems: "start",
  gap: "var(--space-6)",
  width: 480,
} as const;

export function Basic() {
  const [broken, setBroken] = useState(false);
  return (
    <div style={column}>
      <Button tone="danger-soft" size="small" onClick={() => setBroken(true)}>
        觸發錯誤
      </Button>
      <ErrorBoundary
        id="usage"
        name="本月用量"
        frame="bar"
        onRetry={() => setBroken(false)}
      >
        {() => <Usage broken={broken} />}
      </ErrorBoundary>
    </div>
  );
}`,"as-card":`import { useState } from "react";
import { Button } from "./ui/button";
import { ErrorBoundary } from "./ui/error-boundary";

function Usage({ broken }: { readonly broken: boolean }) {
  if (broken) throw new Error("The usage has no total");
  return <p>本月共建立 128 份文件。</p>;
}

const column = {
  display: "grid",
  justifyItems: "start",
  gap: "var(--space-6)",
  width: 480,
} as const;

export function AsCard() {
  const [broken, setBroken] = useState(false);
  return (
    <div style={column}>
      <Button tone="danger-soft" size="small" onClick={() => setBroken(true)}>
        觸發錯誤
      </Button>
      <ErrorBoundary
        id="usage"
        name="本月用量"
        frame="card"
        onRetry={() => setBroken(false)}
      >
        {() => <Usage broken={broken} />}
      </ErrorBoundary>
    </div>
  );
}`,"from-dialog":`import { useState } from "react";
import { Button } from "./ui/button";
import { ErrorBoundary } from "./ui/error-boundary";

function Usage({ broken }: { readonly broken: boolean }) {
  if (broken) throw new Error("The usage has no total");
  return <p>本月共建立 128 份文件。</p>;
}

const column = {
  display: "grid",
  justifyItems: "start",
  gap: "var(--space-6)",
  width: 480,
} as const;

export function FromDialog() {
  const [broken, setBroken] = useState(false);
  return (
    <div style={column}>
      <Button tone="danger-soft" size="small" onClick={() => setBroken(true)}>
        觸發錯誤
      </Button>
      <ErrorBoundary
        id="usage"
        name="本月用量"
        frame="dialog"
        onRetry={() => setBroken(false)}
      >
        {() => <Usage broken={broken} />}
      </ErrorBoundary>
    </div>
  );
}`,"own-words":`import { useState } from "react";
import { Button } from "./ui/button";
import { ErrorBoundary } from "./ui/error-boundary";

function Usage({ broken }: { readonly broken: boolean }) {
  if (broken) throw new Error("The usage has no total");
  return <p>本月共建立 128 份文件。</p>;
}

const column = {
  display: "grid",
  justifyItems: "start",
  gap: "var(--space-6)",
  width: 480,
} as const;

export function OwnWords() {
  const [broken, setBroken] = useState(false);
  return (
    <div style={column}>
      <Button tone="danger-soft" size="small" onClick={() => setBroken(true)}>
        觸發錯誤
      </Button>
      <ErrorBoundary
        id="usage"
        name="本月用量"
        frame="bar"
        message="目前無法載入用量資料"
        retryLabel="重新載入"
        onRetry={() => setBroken(false)}
      >
        {() => <Usage broken={broken} />}
      </ErrorBoundary>
    </div>
  );
}`,"own-frame":`import { useState } from "react";
import { Button } from "./ui/button";
import { Card, CardHeader, CardTitle } from "./ui/card";
import { ErrorBoundary } from "./ui/error-boundary";

function Usage({ broken }: { readonly broken: boolean }) {
  if (broken) throw new Error("The usage has no total");
  return <p>本月共建立 128 份文件。</p>;
}

const column = {
  display: "grid",
  justifyItems: "start",
  gap: "var(--space-6)",
  width: 480,
} as const;

export function OwnFrame() {
  const [broken, setBroken] = useState(false);
  return (
    <div style={column}>
      <Button tone="danger-soft" size="small" onClick={() => setBroken(true)}>
        觸發錯誤
      </Button>
      <ErrorBoundary
        id="usage"
        name="本月用量"
        frame={(notice) => (
          <Card>
            <CardHeader>
              <CardTitle>本月用量</CardTitle>
            </CardHeader>
            {notice}
          </Card>
        )}
        onRetry={() => setBroken(false)}
      >
        {() => <Usage broken={broken} />}
      </ErrorBoundary>
    </div>
  );
}`}};export{e as default};