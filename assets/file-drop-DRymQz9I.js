var e={texts:{basic:`Utilisation de base`,limits:`Limites de format et de taille`,limitsNote:`Les fichiers qui ne respectent pas accept ou maxBytes s’affichent avec le motif du refus et ne sont jamais transmis à onFiles.`,single:`Fichier unique`,disabled:`Désactivé`,claim:`Envoi de justificatifs`,receipts:`Justificatifs`,photo:`Photo de badge`,hotel:`Facture hôtel.pdf`,train:`Billet de train.jpg`},code:{basic:`import { useState } from "react";
import { Attachment } from "./ui/attachment";
import { FileDrop } from "./ui/file-drop";

export function Basic() {
  const [files, setFiles] = useState<readonly File[]>([]);
  return (
    <FileDrop
      multiple
      onFiles={(added) => setFiles([...files, ...added])}
      style={{ width: 400 }}
    >
      {files.map((file, index) => (
        <Attachment
          key={\`\${file.name} \${index}\`}
          name={file.name}
          bytes={file.size}
          onRemove={() => setFiles(files.filter((each) => each !== file))}
        />
      ))}
    </FileDrop>
  );
}`,limits:`import { useState } from "react";
import { Attachment } from "./ui/attachment";
import { FileDrop } from "./ui/file-drop";

export function Limits() {
  const [files, setFiles] = useState<readonly File[]>([]);
  return (
    <FileDrop
      multiple
      accept="image/*, .pdf"
      maxBytes={10_000_000}
      onFiles={(added) => setFiles([...files, ...added])}
      style={{ width: 400 }}
    >
      {files.map((file, index) => (
        <Attachment
          key={\`\${file.name} \${index}\`}
          name={file.name}
          bytes={file.size}
          onRemove={() => setFiles(files.filter((each) => each !== file))}
        />
      ))}
    </FileDrop>
  );
}`,single:`import { useState } from "react";
import { Attachment } from "./ui/attachment";
import { Field, FieldLabel } from "./ui/field";
import { FileDrop } from "./ui/file-drop";

export function Single() {
  const [photo, setPhoto] = useState<File>();
  return (
    <Field style={{ width: 400 }}>
      <FieldLabel>Photo de badge</FieldLabel>
      <FileDrop
        accept=".jpg, .png"
        maxBytes={5_000_000}
        onFiles={([file]) => setPhoto(file)}
      >
        {photo !== undefined && (
          <Attachment
            key={photo.name}
            name={photo.name}
            bytes={photo.size}
            onRemove={() => setPhoto(undefined)}
          />
        )}
      </FileDrop>
    </Field>
  );
}`,disabled:`import { FileDrop } from "./ui/file-drop";

export function Disabled() {
  return (
    <FileDrop
      multiple
      disabled
      onFiles={() => undefined}
      style={{ width: 400 }}
    />
  );
}`,receipts:`import { useEffect, useState } from "react";
import { Attachment } from "./ui/attachment";
import { Field, FieldLabel } from "./ui/field";
import { FileDrop } from "./ui/file-drop";

interface Receipt {
  readonly id: number;
  readonly name: string;
  readonly bytes: number;
  readonly sent: number;
}

export function Receipts() {
  const [receipts, setReceipts] = useState<readonly Receipt[]>([
    { id: 1, name: "Facture hôtel.pdf", bytes: 248_000, sent: 100 },
    { id: 2, name: "Billet de train.jpg", bytes: 1_900_000, sent: 40 },
  ]);
  const isSending = receipts.some(({ sent }) => sent > 40 && sent < 100);
  useEffect(() => {
    if (!isSending) return undefined;
    const timer = window.setInterval(
      () =>
        setReceipts((now) =>
          now.map((each) =>
            each.sent > 40
              ? { ...each, sent: Math.min(each.sent + 12, 100) }
              : each,
          ),
        ),
      300,
    );
    return () => window.clearInterval(timer);
  }, [isSending]);
  return (
    <Field style={{ width: 400 }}>
      <FieldLabel>Justificatifs</FieldLabel>
      <FileDrop
        multiple
        accept="image/*, .pdf"
        maxBytes={10_000_000}
        onFiles={(files) =>
          setReceipts([
            ...receipts,
            ...files.map((file) => ({
              id: Math.random(),
              name: file.name,
              bytes: file.size,
              sent: 41,
            })),
          ])
        }
      >
        {receipts.map(({ id, name, bytes, sent }) => (
          <Attachment
            key={id}
            name={name}
            bytes={bytes}
            progress={sent < 100 ? sent : undefined}
            onRemove={() =>
              setReceipts((now) => now.filter((each) => each.id !== id))
            }
          />
        ))}
      </FileDrop>
    </Field>
  );
}`}};export{e as default};