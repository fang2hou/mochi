import { ExternalLink } from "lucide-react";
import { Fragment } from "react";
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
import { Code } from "./demo";
import { useTexts } from "./language";
import { propsColumns } from "./page-skeletons";
import type { PartEntry, PartProps, PassedOn, PropEntry } from "./part-entry";
import { frameTexts } from "./texts";

const isValue = (text: string) => /^("[^"]*"|\d+)$/.test(text);
const bare = (value: string) => value.replace(/^"(.*)"$/, "$1");

// A long name breaks before a capital and nowhere else.
const Name = ({ children }: { readonly children: string }) => (
  <code>
    {children.split(/(?=[A-Z])/).map((piece, index) => (
      <Fragment key={index}>
        {index > 0 && <wbr />}
        {piece}
      </Fragment>
    ))}
  </code>
);

// What stands between backticks is code.
const Said = ({ children }: { readonly children: string }) =>
  children
    .split("`")
    .map((piece, index) =>
      index % 2 === 0 ? piece : <code key={index}>{piece}</code>,
    );

function TypeOf({ type, shapes = {} }: PropEntry) {
  const values = type.split(" | ");
  if (!values.every(isValue))
    return (
      <span className="pv-type">
        <code className="pv-type-name">{type}</code>
        {Object.entries(shapes).map(([name, shape]) => (
          <code
            key={name}
            className="pv-type-name"
          >{`${name} = ${shape}`}</code>
        ))}
      </span>
    );
  return (
    <span className="pv-values">
      {values.map((value) => (
        <Code key={value}>{bare(value)}</Code>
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
        // The roles hold where a narrow column lays the rows out as blocks.
        <Table fixed role="table" className="pv-props">
          <colgroup>
            {propsColumns.map((width) => (
              <col key={width} style={{ width }} />
            ))}
          </colgroup>
          <TableHeader role="rowgroup">
            <TableRow role="row">
              <TableHead role="columnheader">{t.prop}</TableHead>
              <TableHead role="columnheader">{t.type}</TableHead>
              <TableHead role="columnheader">{t.fallback}</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody role="rowgroup">
            {part.props.map((prop) => (
              <TableRow key={prop.name} role="row">
                <TableHead scope="row" role="rowheader">
                  <Name>{prop.name}</Name>
                </TableHead>
                <TableCell role="cell">
                  <TypeOf {...prop} />
                  <p className="pv-prop-note">
                    <Said>{prop.note ?? ""}</Said>
                  </p>
                </TableCell>
                <TableCell role="cell">
                  {prop.required ? (
                    <Badge tone="info">{t.required}</Badge>
                  ) : prop.fallback === undefined ? null : (
                    <Code>{bare(prop.fallback)}</Code>
                  )}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      )}
    </section>
  );
}

export default function PropsView({ page }: { readonly page?: PartProps }) {
  const t = useTexts(frameTexts);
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
