import { ElapsedTime } from "../../../registry/ui/elapsed-time";
import { describePart } from "../description";

export default describePart({
  component: "ElapsedTime",
  code: "<ElapsedTime since={since} />",
  root: ".kit-elapsed",
  variants: {},
  about:
    "A clock of work that goes on, in digits of one width. It takes the text style and ink of its place.",
  render: () => (
    <ElapsedTime className="kit-elapsed" since={0} until={83_000} />
  ),
  layers: { ".kit-elapsed": { text: "time" } },
});
