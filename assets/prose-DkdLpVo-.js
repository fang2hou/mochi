var e={texts:{article:`글`,articleNote:`일반 HTML 요소에 Prose가 스타일을 적용하므로 Markdown 렌더러의 출력에 클래스를 붙일 필요가 없습니다.`,answer:`채팅 답변`,answerNote:`MessageContent는 size="compact"와 같은 모양으로 표시됩니다.`,blocks:`표와 코드`,blocksNote:`넓은 표가 들어갈 자리가 부족하면 ProseTable이 가로로 스크롤됩니다.`,notes:`각주`,notesNote:`번호를 누르면 해당 각주로 이동해 강조되고, 화살표를 누르면 원래 위치로 돌아갑니다.`,sizes:`크기`,title:`제시간에 끝나는 회의`,lead:`회의가 길어지는 가장 큰 이유는 무엇을 정할지 미리 정하지 않았기 때문입니다.`,h1:`초대하기 전에 목적부터 정하기`,p1:`회의가 끝난 뒤 무엇이 달라져야 하는지 한 문장으로 적어 보세요. 적을 수 없다면 회의 대신 메시지를 보내면 됩니다.`,listTitle:`모든 회의 초대에 담을 내용`,points:[`무엇을 결정하는지`,`누가 결정하는지`,`미리 읽어 둘 자료`],quote:`주간 회의를 60분에서 20분으로 줄였지만 아쉬워하는 사람은 아무도 없었습니다.`,quoteBy:`김서연, 운영 총괄`,h2:`가장 어려운 안건부터 시작하기`,p2Start:`처음 10분은 `,p2Strong:`모두의 집중력이 가장 높은 시간`,p2End:`이므로 전원이 함께 논의할 문제를 맨 먼저 다룹니다. 두 사람만 이야기해도 되는 사안은 다른 참석자가 나간 뒤로 미룹니다.`,steps:[`해결할 질문을 명확히 밝힙니다.`,`모두가 한 번씩 의견을 말합니다.`,`결정 사항을 담당자 이름과 날짜와 함께 적습니다.`],figure:`주간 회의 평균 시간(분)`,months:[`1월`,`2월`,`3월`],answerStart:`다음 주에는 `,answerStrong:`비어 있는 오후가 세 번`,answerEnd:` 있습니다. 모두에게 가장 잘 맞는 요일은 화요일입니다.`,answerPoints:[`화요일 오후 2시부터 4시, 6명 전원 참석 가능`,`목요일 오후 3시부터 5시, 1명 부재`],answerLast:`화요일로 회의실을 예약할까요?`,tableIntro:`요금제마다 제공 한도가 다릅니다.`,plan:`요금제`,people:`멤버`,storage:`저장 공간`,price:`월 요금`,plans:[`스타터`,`팀`,`컴퍼니`],counts:[`5`,`50`,`무제한`],space:[`10 GB`,`200 GB`,`2 TB`],prices:[`0원`,`12,000원`,`29,000원`],codeIntro:`스크립트에서 한도를 설정하려면 다음과 같이 작성합니다.`,notesText:`50분마다 짧게 쉬면 집중력을 유지하는 데 도움이 되며`,notesMore:`, 커피보다 가벼운 산책이 더 효과적입니다`,note1:`2026년 봄 직원 214명 대상 설문 조사.`,note2:`6주간의 자체 측정 결과.`,back:`본문으로 돌아가기`,sources:`출처 표기`,sourcesNote:`ProseCitations가 본문의 [1]을 출처 표시로 바꿉니다. Markdown 렌더러의 결과에도 쓸 수 있습니다.`,place:`사내 포털`},code:{article:`import { BarChart } from "./ui/chart";
import { Prose } from "./ui/prose";

export function Article() {
  return (
    <Prose>
      <h1>제시간에 끝나는 회의</h1>
      <p>
        회의가 길어지는 가장 큰 이유는 무엇을 정할지 미리 정하지 않았기
        때문입니다.
      </p>
      <h2>초대하기 전에 목적부터 정하기</h2>
      <p>
        회의가 끝난 뒤 무엇이 달라져야 하는지 한 문장으로 적어 보세요. 적을 수
        없다면 회의 대신 메시지를 보내면 됩니다.
      </p>
      <h3>모든 회의 초대에 담을 내용</h3>
      <ul>
        <li>무엇을 결정하는지</li>
        <li>누가 결정하는지</li>
        <li>미리 읽어 둘 자료</li>
      </ul>
      <blockquote>
        <p>
          주간 회의를 60분에서 20분으로 줄였지만 아쉬워하는 사람은 아무도
          없었습니다.
        </p>
        <footer>김서연, 운영 총괄</footer>
      </blockquote>
      <h2>가장 어려운 안건부터 시작하기</h2>
      <p>
        {"처음 10분은 "}
        <em>모두의 집중력이 가장 높은 시간</em>
        이므로 전원이 함께 논의할 문제를 맨 먼저 다룹니다. 두 사람만 이야기해도
        되는 사안은 다른 참석자가 나간 뒤로 미룹니다.
      </p>
      <ol>
        <li>해결할 질문을 명확히 밝힙니다.</li>
        <li>모두가 한 번씩 의견을 말합니다.</li>
        <li>결정 사항을 담당자 이름과 날짜와 함께 적습니다.</li>
      </ol>
      <figure>
        <BarChart
          label="주간 회의 평균 시간(분)"
          height={180}
          xKey="month"
          xFormat={{ month: "long" }}
          config={{ minutes: { label: "주간 회의 평균 시간(분)" } }}
          data={[
            { month: new Date(2026, 0), minutes: 60 },
            { month: new Date(2026, 1), minutes: 38 },
            { month: new Date(2026, 2), minutes: 20 },
          ]}
        />
        <figcaption>주간 회의 평균 시간(분)</figcaption>
      </figure>
    </Prose>
  );
}`,"answer-in-chat":`import { Message, MessageContent } from "./ui/message";

export function AnswerInChat() {
  return (
    <Message from="agent" style={{ width: 440 }}>
      <MessageContent>
        <p>
          {"다음 주에는 "}
          <strong>비어 있는 오후가 세 번</strong>
          {" 있습니다. 모두에게 가장 잘 맞는 요일은 화요일입니다."}
        </p>
        <ul>
          <li>화요일 오후 2시부터 4시, 6명 전원 참석 가능</li>
          <li>목요일 오후 3시부터 5시, 1명 부재</li>
        </ul>
        <p>화요일로 회의실을 예약할까요?</p>
      </MessageContent>
    </Message>
  );
}`,"table-and-code":`import { CodeBlock } from "./ui/code-block";
import { Prose, ProseTable } from "./ui/prose";

export function TableAndCode() {
  return (
    <Prose>
      <p>요금제마다 제공 한도가 다릅니다.</p>
      <ProseTable>
        <thead>
          <tr>
            <th>요금제</th>
            <th>멤버</th>
            <th>저장 공간</th>
            <th>월 요금</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <th scope="row">스타터</th>
            <td>5</td>
            <td>10 GB</td>
            <td>0원</td>
          </tr>
          <tr>
            <th scope="row">팀</th>
            <td>50</td>
            <td>200 GB</td>
            <td>12,000원</td>
          </tr>
          <tr>
            <th scope="row">컴퍼니</th>
            <td>무제한</td>
            <td>2 TB</td>
            <td>29,000원</td>
          </tr>
        </tbody>
      </ProseTable>
      <p>스크립트에서 한도를 설정하려면 다음과 같이 작성합니다.</p>
      <CodeBlock
        fileName="limits.ts"
        code={\`import { setLimit } from "./plans";

await setLimit("team", { members: 50 });\`}
      />
    </Prose>
  );
}`,footnotes:`import { Prose } from "./ui/prose";

export function Footnotes() {
  return (
    <Prose>
      <p>
        50분마다 짧게 쉬면 집중력을 유지하는 데 도움이 되며
        <sup>
          <a id="ref-1" href="#note-1">
            1
          </a>
        </sup>
        , 커피보다 가벼운 산책이 더 효과적입니다
        <sup>
          <a id="ref-2" href="#note-2">
            2
          </a>
        </sup>
      </p>
      <section data-footnotes>
        <ol>
          <li id="note-1">
            2026년 봄 직원 214명 대상 설문 조사.{" "}
            <a href="#ref-1" aria-label="본문으로 돌아가기">
              ↩
            </a>
          </li>
          <li id="note-2">
            6주간의 자체 측정 결과.{" "}
            <a href="#ref-2" aria-label="본문으로 돌아가기">
              ↩
            </a>
          </li>
        </ol>
      </section>
    </Prose>
  );
}`,"with-citations":`import { Prose, ProseCitations } from "./ui/prose";

export function WithCitations() {
  return (
    <Prose>
      <ProseCitations
        sources={[
          { title: "2026년 봄 직원 214명 대상 설문 조사.", place: "사내 포털" },
          { title: "6주간의 자체 측정 결과.", place: "사내 포털" },
        ]}
      >
        <p>
          50분마다 짧게 쉬면 집중력을 유지하는 데 도움이 되며[1] , 커피보다
          가벼운 산책이 더 효과적입니다[2]
        </p>
      </ProseCitations>
    </Prose>
  );
}`,sizes:`import { Prose } from "./ui/prose";

export function Sizes() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <Prose size="regular">
        <h2>초대하기 전에 목적부터 정하기</h2>
        <p>
          회의가 끝난 뒤 무엇이 달라져야 하는지 한 문장으로 적어 보세요. 적을 수
          없다면 회의 대신 메시지를 보내면 됩니다.
        </p>
      </Prose>
      <Prose size="compact">
        <h2>초대하기 전에 목적부터 정하기</h2>
        <p>
          회의가 끝난 뒤 무엇이 달라져야 하는지 한 문장으로 적어 보세요. 적을 수
          없다면 회의 대신 메시지를 보내면 됩니다.
        </p>
      </Prose>
    </div>
  );
}`}};export{e as default};