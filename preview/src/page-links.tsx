import { Button } from "../../registry/ui/button";
import type { Demo } from "./demos";
import { textsIn, useLanguage } from "./language";
import { loadsAhead } from "./loading";
import "./page-links.css";

// Other pages of the site, side by side.
export function PageLinks({ pages }: { readonly pages: readonly Demo[] }) {
  const language = useLanguage();
  return (
    <ul className="pv-page-links">
      {pages.map(({ name, title, code }) => (
        <li key={name}>
          <Button
            tone="quiet"
            size="compact"
            nativeButton={false}
            role="link"
            render={<a href={`#/${name}`} {...loadsAhead(code)} />}
          >
            {textsIn(title, language)}
          </Button>
        </li>
      ))}
    </ul>
  );
}
