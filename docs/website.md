# Working on tollcoin.org

The site uses Markdown, a small Node build script, and plain CSS. Cloudflare Workers serves the generated static HTML. The proposal uses a small JavaScript module for the interactive access diagram. Its SVG source also renders in the repository README.

## Edit the words

- Edit `docs/homepage-draft.md` for the scrolling homepage. Its title, introduction, section headings, and paragraphs are the source for the live copy. The build turns section headings into the page index.
- Edit `README.md` for the working proposal. The build publishes its numbered research sections and omits the internal landing-page brief.
- Edit `docs/pricing-research.md` for pricing models and pilot questions. It appears within the public proposal.
- Edit `site/style.css` for typography and layout. Rebuild after editing source files. Do not edit the generated `dist/` folder.

## Preview and check

Use Node 22.12 or newer and run these commands from the project directory.

```sh
npm ci
npm test
npm run dev
```

Open the local address printed by Wrangler. The homepage is at `/` and the full proposal at `/proposal/`. Run `npm run build` in a separate terminal after edits to refresh the preview.

## Deploy when ready

`npm run deploy:check` prepares a Wrangler dry run. It does not publish anything or validate ownership of the domain. To publish, authenticate Wrangler with an account that controls the active Cloudflare zone for tollcoin.org and run `npm run deploy`. Review existing DNS and site hosting first. The custom domain in `wrangler.jsonc` points the root hostname at this Worker. There is no www alias configured.

The public site lets people share the proposal through their own mail app. It has no signup form, contact inbox, or payment collection.

If new asset paths return a local 404 after a rebuild, restart Wrangler so it indexes the added files. The [visual asset notes](visuals.md) record the illustration sources and prompts.
