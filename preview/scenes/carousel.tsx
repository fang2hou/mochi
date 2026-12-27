import type { CSSProperties } from "react";
import { defineTexts, useTexts } from "../src/language";
import { Scene, useBeats } from "../src/scene";
import "../../registry/ui/carousel.css";
import "./carousel.css";

export const texts = defineTexts({
  ja: { rooms: ["けやき", "さくら", "かえで"], seats: ["8席", "4席", "12席"] },
  zh: { rooms: ["听涛", "栖霞", "云杉"], seats: ["8 座", "4 座", "12 座"] },
  en: {
    rooms: ["Harbor", "Maple", "Atlas"],
    seats: ["8 seats", "4 seats", "12 seats"],
  },
});

export default function CarouselScene() {
  const t = useTexts(texts);
  const beat = useBeats(900);
  return (
    <Scene name="carousel" beat={beat} ground="sunken">
      <div className="pv-rooms">
        {t.rooms.map((room, index) => (
          <div key={room} className="pv-rooms__card">
            <strong>{room}</strong>
            <span>{t.seats[index]}</span>
          </div>
        ))}
      </div>
      <div className="ui-carousel__dots">
        {t.rooms.map((room, index) => (
          <span
            key={room}
            className="ui-carousel__dot"
            style={{ "--carousel-dot": index } as CSSProperties}
          />
        ))}
      </div>
    </Scene>
  );
}
