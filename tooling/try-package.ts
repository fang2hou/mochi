import { $ } from "bun";
import { mkdtemp, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { packageName } from "../registry/setup/command";
import { writePackage } from "./setup-package";

// Packs the package, adds parts from the packed file to a new Vite app as somebody else would, and builds it.
const page = `import { Button } from "./ui/button";
import { Dialog, DialogContent, DialogTitle, DialogTrigger } from "./ui/dialog";

export default function App() {
  return (
    <Dialog>
      <DialogTrigger render={<Button tone="primary" />}>Open</DialogTrigger>
      <DialogContent>
        <DialogTitle>Hello</DialogTitle>
      </DialogContent>
    </Dialog>
  );
}
`;

const scratch = await mkdtemp(join(tmpdir(), "mochi-try-"));
try {
  await writePackage(join(scratch, "package"));
  await $`npm pack ./package --silent`.cwd(scratch);
  const [packed = ""] = [...new Bun.Glob("*.tgz").scanSync(scratch)];
  await $`npx --yes create-vite@latest app --template react-ts --no-interactive`.cwd(
    scratch,
  );
  const app = join(scratch, "app");
  const mochi = (...given: readonly string[]) =>
    $`npx --yes --package=${join(scratch, packed)} mochi ${given}`.cwd(app);
  await $`npm install`.cwd(app);
  await mochi("add", "button", "dialog");
  await Bun.write(join(app, "src/App.tsx"), page);
  await $`npm run build`.cwd(app);
  const sheets = await Array.fromAsync(
    new Bun.Glob("dist/**/*.css").scan({ cwd: app, absolute: true }),
    (path) => Bun.file(path).text(),
  );
  for (const wanted of [".ui-button", ".ui-dialog", "--color-surface"])
    if (!sheets.some((sheet) => sheet.includes(wanted)))
      throw new Error(`The built app has no ${wanted}.`);
  const again = await mochi("update").text();
  if (!again.includes("up to date"))
    throw new Error(`A second run changed something:\n${again}`);
  console.log(`${packageName} works in a new app.`);
} finally {
  await rm(scratch, { recursive: true, force: true });
}
