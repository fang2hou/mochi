var e={texts:{card:`카드 안`,dialog:`다이얼로그 안`,words:`안내 문구 지정`,dialogNote:`다이얼로그 안 콘텐츠에서 오류가 나면 토스트를 띄우며 닫히고, 다음에 다시 열 때 재시도합니다.`,message:`이용 내역을 불러올 수 없습니다`,again:`새로고침`,kept:`영역 단위 복구`,keptNote:`바운더리 안에서 오류가 나도 나머지 화면은 그대로 동작하며, 다시 시도를 누르면 해당 영역만 다시 그립니다.`,usage:`이용 내역`,usageText:`이번 달 문서 128건`,raise:`오류 발생시키기`,custom:`커스텀 프레임`},code:{basic:`import { useState } from "react";
import { Button } from "./ui/button";
import { ErrorBoundary } from "./ui/error-boundary";

function Usage({ broken }: { readonly broken: boolean }) {
  if (broken) throw new Error("The usage has no total");
  return <p>이번 달 문서 128건</p>;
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
        오류 발생시키기
      </Button>
      <ErrorBoundary
        id="usage"
        name="이용 내역"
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
  return <p>이번 달 문서 128건</p>;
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
        오류 발생시키기
      </Button>
      <ErrorBoundary
        id="usage"
        name="이용 내역"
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
  return <p>이번 달 문서 128건</p>;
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
        오류 발생시키기
      </Button>
      <ErrorBoundary
        id="usage"
        name="이용 내역"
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
  return <p>이번 달 문서 128건</p>;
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
        오류 발생시키기
      </Button>
      <ErrorBoundary
        id="usage"
        name="이용 내역"
        frame="bar"
        message="이용 내역을 불러올 수 없습니다"
        retryLabel="새로고침"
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
  return <p>이번 달 문서 128건</p>;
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
        오류 발생시키기
      </Button>
      <ErrorBoundary
        id="usage"
        name="이용 내역"
        frame={(notice) => (
          <Card>
            <CardHeader>
              <CardTitle>이용 내역</CardTitle>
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