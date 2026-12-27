import { Pagination } from "../../registry/ui/pagination";
import { Scene, useBeats } from "../src/scene";
import "./pagination.css";

export default function PaginationScene() {
  const beat = useBeats(520, 520, 700);
  const page = [3, 4, 8, 9][beat] ?? 3;
  return (
    <Scene name="pagination" beat={beat} ground="desk">
      <Pagination form="full" page={page} pageCount={12} />
    </Scene>
  );
}
