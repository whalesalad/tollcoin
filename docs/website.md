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
npx wrangler d1 migrations apply UPDATES_DB --local
npm run dev
```

Open the local address printed by Wrangler. The homepage is at `/` and the full proposal at `/proposal/`. Run `npm run build` in a separate terminal after edits to refresh the preview.

## Production deployments

`npm run deploy:check` prepares a Wrangler dry run. It does not publish anything or validate ownership of the domain. The production zone and Worker belong to the WHALESALAD account specified in the Wrangler configuration. To publish an update, authenticate Wrangler with access to that account and run `npm run deploy`. Review existing DNS and site hosting first. The custom domain in `wrangler.jsonc` points the root hostname at this Worker. There is no www alias configured.

### Project updates list

The Get updates link takes visitors to the email form on the homepage. The Worker saves requests to the private D1 database named `tollcoin-updates`. It stores the address, request time, consent copy version, and a random unsubscribe key. Duplicate requests do not create a second entry. The form does not send mail or verify ownership of a mailbox. There is no public list or export endpoint.

To check interest without accessing addresses, run:

```sh
npx wrangler d1 execute UPDATES_DB --remote --command 'SELECT COUNT(*) AS signup_requests FROM subscribers'
```

To publish database changes, apply migrations with `npx wrangler d1 migrations apply UPDATES_DB --remote` before deploying the Worker. Keep subscriber data and leave keys out of source control and logs. The current consent copy is in `site/signup.html`; the recorded version is `project-updates-v1`.

Before the first mailing, select a sender and set up domain authentication and address confirmation. Treat these records as unverified signup requests. Use only for the promised project updates. Include each recipient’s personal `https://tollcoin.org/updates/leave?key=LEAVE_KEY` link and honor removals before each send. Opening that link shows a confirmation form. Submitting it deletes the row from the active list. No mailing provider or automated campaign is configured.

If new asset paths return a local 404 after a rebuild, restart Wrangler so it indexes the added files. The [visual asset notes](visuals.md) record the illustration sources and prompts.

### Initial deployment

On December 8, 2026, Wrangler uploaded site commit `4f17f8c` and attached `tollcoin.org` as its custom domain. The initial Worker version is `9783c046-54f1-400d-8f38-f92fec136fb8`.
