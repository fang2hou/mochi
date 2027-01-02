import { ExternalLink } from "lucide-react";
import { parts } from "virtual:preview-parts";
import { Badge } from "../../registry/ui/badge";
import { Icon } from "../../registry/ui/icon";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "../../registry/ui/table";
import { Code, Wide } from "./demo";
import { useTexts } from "./language";
import { propsColumns } from "./page-skeletons";
import type { PartEntry, PassedOn, PropEntry } from "./part-entry";
import { frameTexts } from "./texts";

const isValue = (text: string) => /^"[^"]*"$/.test(text);

function TypeOf({ type }: { readonly type: string }) {
  const values = type.split(" | ");
  if (!values.every(isValue))
    return <code className="pv-type-name">{type}</code>;
  return (
    <span className="pv-values">
      {values.map((value) => (
        <Code key={value}>{value.slice(1, -1)}</Code>
      ))}
    </span>
  );
}

function DocsLink({ name, address }: PassedOn) {
  const t = useTexts(frameTexts);
  return address === undefined ? (
    <Code>{name}</Code>
  ) : (
    <a className="ui-touch" href={address} target="_blank" rel="noopener">
      <code className="pv-code">
        {name}
        <Icon icon={ExternalLink} size={12} />
      </code>
      <span className="ui-spoken">{` (${t.newTab})`}</span>
    </a>
  );
}

// What a prop of Base UI does, by its name. A `value` nobody is told about is that of an item among others.
function NoteOf({ prop, part }: { prop: PropEntry; part: PartEntry }) {
  const { commonProps } = useTexts(frameTexts);
  const notes: Readonly<Record<string, string>> = commonProps;
  const isItem =
    prop.name === "value" &&
    !prop.type.startsWith("number") &&
    !part.props.some(({ name }) => name === "onValueChange");
  return (
    <p className="pv-prop-note">{notes[isItem ? "itemValue" : prop.name]}</p>
  );
}

function Part({ part }: { readonly part: PartEntry }) {
  const t = useTexts(frameTexts);
  return (
    <section className="pv-part">
      <header className="pv-part__head">
        <div>
          <h2>
            <code>{part.name}</code>
          </h2>
          {part.also.length === 0 ? null : (
            <p>
              {t.alsoTakes}
              {part.also.map((each) => (
                <DocsLink key={each.name} {...each} />
              ))}
            </p>
          )}
        </div>
      </header>
      {part.props.length === 0 ? null : (
        <Wide>
          <Table fixed className="pv-props">
            <colgroup>
              {propsColumns.map((width) => (
                <col key={width} style={{ width }} />
              ))}
            </colgroup>
            <TableHeader>
              <TableRow>
                <TableHead>{t.prop}</TableHead>
                <TableHead>{t.type}</TableHead>
                <TableHead>{t.fallback}</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {part.props.map((prop) => (
                <TableRow key={prop.name}>
                  <TableHead scope="row">
                    <code>{prop.name}</code>
                  </TableHead>
                  <TableCell>
                    <TypeOf type={prop.type} />
                    {prop.from === undefined ? null : (
                      <NoteOf prop={prop} part={part} />
                    )}
                  </TableCell>
                  <TableCell>
                    {prop.required ? (
                      <Badge tone="info">{t.required}</Badge>
                    ) : prop.fallback === undefined ? null : (
                      <Code>{prop.fallback.replace(/^"(.*)"$/, "$1")}</Code>
                    )}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </Wide>
      )}
    </section>
  );
}

export default function PropsView({ name }: { readonly name: string }) {
  const t = useTexts(frameTexts);
  const page = parts[name];
  return (
    <>
      {page?.basis === undefined ? null : (
        <p className="pv-basis">
          {t.builtOn}
          <DocsLink {...page.basis} name={`Base UI ${page.basis.name}`} />
        </p>
      )}
      {page?.parts.map((part) => (
        <Part key={part.name} part={part} />
      ))}
    </>
  );
}
