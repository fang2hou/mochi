var e={texts:{basic:`하루 출장 일정`,basicNote:`각 일정의 길이가 실제 소요 시간에 비례합니다. 시작과 끝 시각만 넘기면 사이 간격은 알아서 계산됩니다.`,tight:`환승 시간이 촉박할 때`,tightNote:`일정 사이 간격이 tightMinutes보다 짧으면 연결선이 가늘어지고 다음 일정의 warning이 표시됩니다.`,choose:`제자리에서 열차 변경`,chooseNote:`일정의 children은 바로 아래에 펼쳐집니다. 시각이 바뀌어도 id를 유지하면 새 위치로 이동합니다.`,nights:`숙박이 낀 이틀 일정`,nightsNote:`opens를 쓰면 숙박 일정이 자정을 넘어 다음 날까지 이어집니다.`,day:`1월 20일 수요일`,nextDay:`1월 21일 목요일`,out:`부산행 열차`,outNote:`가온 122`,lateNote:`가온 126`,ride:`지하철로 해담식품 이동`,meeting:`해담식품 미팅`,home:`서울행 열차`,homeNote:`가온 175`,flight:`인천행 항공편`,flightNote:`나래항공 208편, 제1터미널`,connection:`삿포로행 항공편`,connectionNote:`나래항공 31편, 제2터미널`,warning:`제2터미널로 이동하는 데만 15분 걸립니다.`,other:`다음 항공편 보기`,trains:`부산행 열차`,earlier:`30분 일찍`,later:`30분 늦게`,same:`요금 동일`,price:`₩59,000`,hotel:`해빛 호텔`,hotelNote:`조식 포함`,hotelPrice:`₩165,000`,checkout:`체크아웃`},code:{"one-day":`import { Handshake, TrainFront, TramFront } from "lucide-react";
import { TripTimeline } from "./ui/trip-timeline";

const wednesday = new Date(2027, 0, 20).getTime();

const hour = 3_600_000;

export function OneDay() {
  return (
    <TripTimeline
      style={{ width: 360 }}
      days={[
        {
          id: "wednesday",
          label: "1월 20일 수요일",
          start: wednesday + 9 * hour,
          stops: [
            {
              id: "out",
              icon: TrainFront,
              start: wednesday + 9.5 * hour,
              end: wednesday + 12 * hour,
              title: "부산행 열차",
              note: "가온 122",
              price: "₩59,000",
            },
            {
              id: "ride",
              icon: TramFront,
              start: wednesday + 12 * hour,
              end: wednesday + 12.25 * hour,
              title: "지하철로 해담식품 이동",
            },
            {
              id: "meeting",
              icon: Handshake,
              start: wednesday + 13 * hour,
              end: wednesday + 16.5 * hour,
              title: "해담식품 미팅",
              main: true,
            },
            {
              id: "home",
              icon: TrainFront,
              start: wednesday + 18.5 * hour,
              end: wednesday + 21 * hour,
              title: "서울행 열차",
              note: "가온 175",
              price: "₩59,000",
            },
          ],
        },
      ]}
    />
  );
}`,"choose-in-place":`import { Handshake, TrainFront, TramFront } from "lucide-react";
import { useState } from "react";
import { RadioGroup, RadioTile } from "./ui/radio-group";
import { TripTimeline } from "./ui/trip-timeline";

const wednesday = new Date(2027, 0, 20).getTime();

const hour = 3_600_000;

export function ChooseInPlace() {
  const [train, setTrain] = useState("late");
  const isLate = train === "late";
  const leaves = wednesday + (isLate ? 10 : 9.5) * hour;
  return (
    <TripTimeline
      style={{ width: 360 }}
      days={[
        {
          id: "wednesday",
          label: "1월 20일 수요일",
          start: wednesday + 9 * hour,
          stops: [
            {
              id: "out",
              icon: TrainFront,
              start: leaves,
              end: leaves + 2.5 * hour,
              title: "부산행 열차",
              note: isLate ? "가온 126" : "가온 122",
              price: "₩59,000",
              children: (
                <RadioGroup
                  aria-label="부산행 열차"
                  value={train}
                  onValueChange={setTrain}
                >
                  <RadioTile
                    value="early"
                    differences={["30분 일찍", "요금 동일"]}
                  >
                    09:30
                  </RadioTile>
                  <RadioTile
                    value="late"
                    differences={["30분 늦게", "요금 동일"]}
                  >
                    10:00
                  </RadioTile>
                </RadioGroup>
              ),
            },
            {
              id: "ride",
              icon: TramFront,
              start: leaves + 2.5 * hour,
              end: leaves + 2.8 * hour,
              title: "지하철로 해담식품 이동",
            },
            {
              id: "meeting",
              icon: Handshake,
              start: wednesday + 13 * hour,
              end: wednesday + 15 * hour,
              title: "해담식품 미팅",
              main: true,
            },
          ],
        },
      ]}
    />
  );
}`,"tight-change":`import { Plane } from "lucide-react";
import { Button } from "./ui/button";
import { TripTimeline } from "./ui/trip-timeline";

const wednesday = new Date(2027, 0, 20).getTime();

const hour = 3_600_000;

export function TightChange() {
  return (
    <TripTimeline
      style={{ width: 360 }}
      tightMinutes={45}
      days={[
        {
          id: "wednesday",
          label: "1월 20일 수요일",
          start: wednesday + 8 * hour,
          stops: [
            {
              id: "flight",
              icon: Plane,
              start: wednesday + 8.25 * hour,
              end: wednesday + 9.75 * hour,
              title: "인천행 항공편",
              note: "나래항공 208편, 제1터미널",
            },
            {
              id: "connection",
              icon: Plane,
              start: wednesday + 10.25 * hour,
              end: wednesday + 12 * hour,
              title: "삿포로행 항공편",
              note: "나래항공 31편, 제2터미널",
              warning: (
                <>
                  제2터미널로 이동하는 데만 15분 걸립니다.
                  <Button tone="quiet" size="compact">
                    다음 항공편 보기
                  </Button>
                </>
              ),
            },
          ],
        },
      ]}
    />
  );
}`,"over-night":`import { Handshake, Hotel, TrainFront } from "lucide-react";
import { TripTimeline } from "./ui/trip-timeline";

const wednesday = new Date(2027, 0, 20).getTime();

const thursday = new Date(2027, 0, 21).getTime();

const hour = 3_600_000;

export function OverNight() {
  return (
    <TripTimeline
      style={{ width: 640 }}
      days={[
        {
          id: "wednesday",
          label: "1월 20일 수요일",
          start: wednesday + 13 * hour,
          stops: [
            {
              id: "meeting",
              icon: Handshake,
              start: wednesday + 13 * hour,
              end: wednesday + 16.5 * hour,
              title: "해담식품 미팅",
              main: true,
            },
            {
              id: "hotel",
              icon: Hotel,
              start: wednesday + 17 * hour,
              end: wednesday + 20 * hour,
              title: "해빛 호텔",
              note: "조식 포함",
              price: "₩165,000",
              opens: "end",
            },
          ],
        },
        {
          id: "thursday",
          label: "1월 21일 목요일",
          start: thursday + 8 * hour,
          stops: [
            {
              id: "night",
              icon: Hotel,
              start: thursday + 8 * hour,
              end: thursday + 9.5 * hour,
              title: "체크아웃",
              opens: "start",
            },
            {
              id: "home",
              icon: TrainFront,
              start: thursday + 10.5 * hour,
              end: thursday + 13 * hour,
              title: "서울행 열차",
              note: "가온 175",
              price: "₩59,000",
            },
          ],
        },
      ]}
    />
  );
}`}};export{e as default};