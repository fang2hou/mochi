# mochi

Soft React 19 components on [Base UI](https://base-ui.com) and plain CSS, from buttons and dialogs to conversations with agents. This command copies them into your project; from then on the files are yours.

```sh
npx @fang2hou/mochi@latest add button dialog
```

`bunx`, `pnpm dlx` and `yarn dlx` start it as well. It needs Node.js 22 and an app with React 19, TypeScript and a bundler that takes CSS imports, such as Vite, Next.js or Bun. Tailwind CSS v4 is optional.

It copies the parts with all they need, installs the npm packages they use, connects the styles, and leaves a note for coding agents in `AGENTS.md` (`--no-agents` leaves it out). At the end it says where the parts are and what it changed. Then use them:

```tsx
import { Button } from "./ui/button";

export default function App() {
  return <Button tone="primary">Save</Button>;
}
```

Whole screens put together from the parts, such as `connections` or `checkout`, are added by their names too. Each is one file in `components/screens`, with sample texts and data to replace, and no update touches it:

```sh
npx @fang2hou/mochi@latest add connections
```

| Command        | What it does                                                             |
| -------------- | ------------------------------------------------------------------------ |
| `add <names…>` | Adds parts and screens by name, or all parts with `add all`              |
| `init`         | Connects the styles and writes the settings, without a part              |
| `update`       | Brings the parts up to date and keeps what you changed in them           |
| `check`        | Says what breaks the design in your code, and what to write instead      |
| `list`         | Shows the parts and the screens there are, and which are in your project |
| `--help`       | All options, such as `--dry-run`, which only shows what would happen     |

Every part with samples, props and tokens: **<https://mochi.fang2hou.com/>**. The source, and how to report a fault: [fang2hou/mochi](https://github.com/fang2hou/mochi).

## License

MIT. The marks of payment and point services among the parts belong to their owners, are examples only, and are not covered by it; see [the notices](https://github.com/fang2hou/mochi/blob/main/preview/public/THIRD_PARTY_NOTICES.md).
