# The preview

Read before you change a demo, an example, a screen, a scene, a chat scene or the frame of the site. Texts and languages: [languages](languages.md).

## Demos

- `preview/demos/<name>.tsx` exports `meta = { title, group }` and a default component. The title is given in `ja`, `zh` and `en`; the group is one of `preview/src/groups.ts`, by what somebody wants to do with the part and not by how it looks, twelve parts at most and three at least. A new group gets its sign in `group-signs.ts`. The groups stand in `zones`, and the sidebar, the opening page and the catalogue have this one order; the topics of the screens are a side of their own.
- Every page has its purpose in `preview/purposes/<language>.ts`, in all languages: `use`, a few plain words on what one uses it for, and `words`, what somebody types who does not know our name, such as "dropdown" for `select`. English words are searched in every language and stand in `en.ts` alone.
- The default component returns `<Examples>` with one `<Example title={t.disabled} of={Disabled} />` for each thing a reader would look for: a plain title of a few words, a `note` of one sentence only where the example does not say it itself. `button.tsx` is the model.
- The order: the most ordinary use, variants, states, sizes, scenes, and last `<Advice>` with `DemoDo` and `DemoDont` in turn: every two share a frame, and its halves share their rows. Between them the examples show every size, tone and state.

## Examples

- An example is a function of its own in the demo file, and the build makes the code below it from exactly this function: imports from `./ui/…`, the texts written out in the language of the page, and any constant, type or function of the file it uses. So write it as one would in a project: state inside, values written out, no array and `.map` to save typing, no helper shared only for brevity, no `pv-` class, nothing from `../src` but `useTexts` and `Variants`. What it needs of layout is a short `style` with the tokens.
- The name of the function is its address and the name of its file: `WithIcon` is `#/button/with-icon`. Links lead there, so a name stays.
- Tones, sizes and the like stand in one `<Variants by="tone">`, one element after another, each with that prop written out. `wide` is for fields.
- The stage centres the example. `ground="desk"` is for what is a white surface itself, `flush` for what fills a window. A width is written as `style={{ width: 360 }}`; the page narrows it where there is less room. The button stands above what it changes, a composer at the foot of a fixed height, and the stage lays out from its upper edge.
- The code folds when it has more than 16 lines without its imports. Folded, it begins below the imports; unfolded, they open upwards and the rows in view stay where they are. No fold hides fewer than six lines, and copying takes the whole.
- Fields a password manager or the browser fills stand in a `Form` the example writes itself. All that stand in no form are filled as one, and a card number or a code is shared out among them. A `Form` with a single field always has an `onFormSubmit`, for Enter would load the page anew.
- What an example needs that the install command of its page does not bring is worked out by `preview/missing-parts.ts`; nobody writes it by hand.

## Screens

- The site shows two kinds of things: components, installed one by one, and whole screens put together from them, to be copied as the start of an app. Each has its list in the sidebar, its overview and its form of page, and the switch above the lists follows the address (`sideOf`); nothing else decides it.
- A file of the group `screens` shows whole screens and has no part of its own: `group: "screens"` and a `topic`, one of `screenTopics`. `connections.tsx` is the model. The chat is the one screen without a file here, and without a scene.
- One page is one task, such as connecting a service, and has one to four examples. The first is the screen with everything working (`flush`, `height: "100dvh"` as in an app, `Page` or `CenteredPage` around it): it is the page itself, large below the title, and stands alone in the window at `#/<name>/alone`. The others show its states, chosen by hand: loading, empty, failed. What the page says besides, its parts and its files, is read from the file. The files that `document-making` hands out are written by `mise run documents`, so run it when their texts change.
- On the page of a screen the live screen is as high as its content asks for, up to what the window leaves (`fitting-height.ts`). Tablet and phone are a window of their own (`screen-window.tsx`), for the parts of a screen ask the window how wide it is.
- The overview shows the real screens, drawn smaller, and never a scene: each is built once near the view, one after another and not while somebody scrolls, and then only its look is kept (`screen-picture.tsx`). It shows the first example, or the one that `screen-moments.ts` names because it says more.
- The command on npm knows the screens only after a release, so until then `isReleased` in `use-screen.tsx` keeps it off the site.
- Every screen works. One can press what looks as if one could, and what an app would ask a server for stands in one function with a short wait. One solid main button for a screen.
- Reuse first, then a variant of a part, and a new part only when neither does it. What several screens need goes into the part and not into a page. A page shares only small components of its own file, and imports nothing but parts, icons and `useTexts`, for each example is copied by itself.
- `preview/src/reviewed.ts` lists the screens the author of the kit has reviewed, which puts a mark on their tile and page. Only the author fills it: nobody else adds a name, and no agent does, however good the screen is.
- Its files: the demo, its purpose, `preview/scenes/<name>.tsx` with its sheet, `preview/texts/<language>/<name>.ts` and `scenes/<name>.ts` for each further language, and its name under `titles` in `preview/texts/<language>/frame.ts`. Look at it at 1280 and 390 px.

## Scenes of the opening page

- A tile shows `preview/scenes/<name>.tsx` with its sheet beside it, made for this one part: one moment, the most telling one, at natural size or larger, never a list of variants or a small page. It is centred with air or runs out over an edge on purpose, unlike the tiles beside it, with real words of office life in every language and one small detail that gives it a feeling.
- It returns `<Scene name ground>` with the real parts in it. Grounds are the four of `Scene`, and gold is on one tile in six at most. What opens in a portal stands open with the classes of the part, for the part itself would take the focus, listen to Escape and place itself by the window; in a tile no popup is drawn (`DisableOverlays`).
- A scene is still at rest. `useBeats(180, 700)` gives the beat it is in while it plays its moment once, 0.6 to 2 s, under the pointer, with the focus, or under a finger when all of it has come into view; everything between the beats is a transition in its sheet. What lives by moving has a slow animation, which the tile holds still out of view and after 30 s in which nobody has touched the page (`rest.ts`); what a clock or a script moves asks `useRestsSince` or `usePageRests`. Under reduced motion nothing plays.
- Where the tile is narrow, `@container pv-scene (width < 220px)` leaves something out or crops it on purpose. Below a page of 400 px a scene is laid out as in a wider tile and drawn smaller, by a transform and never by `zoom`, which Safari takes off the units of a container twice. Words that are longer in one language get a size of their own by `:lang()`.
- No text in a tile is cut, at rest or while its scene plays; what is meant to be is named in `tooling/cut-labels.ts`.

## Scenes of the agent chat

- A scene (`#/chat/expenses`) is a conversation from the request to the result, with a wait, a change of mind and an error, and only parts in it. No model is called. Its script and samples are `preview/src/<name>-texts.ts`, its further languages `preview/texts/<language>/chat-<name>.ts`, which `chatCode` in `app.tsx` loads; it takes its place in `chat-scenes.ts` and in `screens` of `check-site.ts`.
- What one works in is a component in `chat-works.tsx`, which its script names by `work`. Figures in an answer come from the work (`{sum}`), so they agree with what was decided there; `withFigures` gives no script while a value it names is missing. The names under which works go on (`sent`) hold in their scene alone. What a later work has to know of an earlier one stands in its script as `given`, and a work that only shows a result says `isResult`, so nobody is waited for. One that first goes on by itself says `goesOn`, and `waits` in what it keeps once the user is needed.
- A paper in it is printed clean: a doubt is two printed places that do not agree, both lit, and never drawn damage.
- A bar that stays in view at the end of a card is a `WorkFoot`: it rests above the fade of the thread and has a soft upper edge for as much as lies hidden beneath it.

## The frame

- A change of page answers at the press: `app.tsx` compares where the address points (`useRoute(pageName)`) with what is shown (`useShownRoute`), dims the old page by `data-leaving`, shows the skeleton of the page asked for (`page-skeletons.tsx`) once it takes longer, and builds the new one as a transition of React, so a later press wins. A page adds its kind to `pages.ts` and its skeleton, and no loading of its own.
- What lies below the window on a long page stands in `Later` with about the height it will have: it is built one piece in a frame, the nearest first, and what is read keeps its place. `Examples` does it for every example. What a script asks the page for, such as the colours of the tokens, it asks once for all (`coloursOf`).
- A change of side or theme goes over the page as one picture of the old look that fades (`look-passage.ts`): the choice moves at once, the control that was pressed is left out of the picture, and every element is worked out once. So nothing in that step adds an element or asks for a colour before the look is there, and the transitions it starts are ended.
- A side of the sidebar is built when it is asked for, after the switch has answered, and comes back as it was left: its page, its open groups and how far it was scrolled.
- In the sidebar all groups are closed at first; the one of the open page opens, and what somebody opens or folds is remembered (`open-groups.ts`). A row is one line at every width. `side-widths.ts` says the least width for each language, at which every row is read in full; the English name stands at the end of all rows or, where a language is too long for both, of none.
