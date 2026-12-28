import {
  Carousel,
  CarouselContent,
  CarouselControls,
  CarouselCount,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
  CarouselThumbs,
} from "../../../registry/ui/carousel";
import { Card, CardHeader, CardTitle } from "../../../registry/ui/card";
import { describePart } from "../description";

const rooms = ["Harbor room", "Alder room", "Loft", "Library"];

export default describePart({
  component: "Carousel",
  code: "<Carousel label={label}><CarouselContent><CarouselItem>…</CarouselItem></CarouselContent><CarouselControls /></Carousel>",
  root: ".ui-carousel",
  variants: { controls: ["dots", "count", "thumbs"] },
  width: 360,
  restsAfter: 800,
  about:
    "A row that scrolls and rests at an item. The next one shows at the edge, so one sees there is more.",
  // The room for shadows and rings goes out and in by as much, which a layer cannot say.
  sheet: `
    [data-cell] .ui-carousel__frame { margin: 0 !important; }
    [data-cell] .ui-carousel__view { padding: 0 !important; }
    /* The space before the slash, as a gap a row can hold. */
    [data-cell] .ui-carousel__count { display: inline-flex !important; align-items: baseline; gap: 0.22em; }`,
  recognise: (element) => ({
    controls: element.querySelector(".ui-carousel__count")
      ? "count"
      : element.querySelector(".ui-carousel__thumbs")
        ? "thumbs"
        : "dots",
  }),
  render: ({ controls }) => (
    <Carousel label="Meeting rooms" itemWidth={200} peek={16}>
      <CarouselContent>
        {rooms.map((room) => (
          <CarouselItem key={room}>
            <Card>
              <CardHeader>
                <CardTitle>{room}</CardTitle>
              </CardHeader>
            </Card>
          </CarouselItem>
        ))}
      </CarouselContent>
      {controls === "dots" && <CarouselControls />}
      {controls === "thumbs" && (
        <CarouselThumbs>
          {rooms.map((room) => (
            <span key={room} />
          ))}
        </CarouselThumbs>
      )}
      {controls === "count" && (
        <CarouselControls>
          <CarouselPrevious />
          <CarouselCount />
          <CarouselNext />
        </CarouselControls>
      )}
    </Carousel>
  ),
  layers: {
    ".ui-carousel": { width: "fixed" },
    ".ui-carousel__view": { name: "items", slot: "children" },
    ".ui-carousel__frame, .ui-carousel__view": { height: "hug" },
    ".ui-carousel__item": { width: "fixed", height: "hug" },
    ".ui-carousel__item > .ui-card": { inPlace: true },
    ".ui-card__title": { width: "fixed" },
    ".ui-carousel__thumb": { width: "fixed", height: "fixed" },
    ".ui-carousel__dot": { width: "fixed", height: "fixed" },
  },
});
