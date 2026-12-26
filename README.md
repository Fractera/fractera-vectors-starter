# Vector database starter: self-hosted search by meaning on sqlite-vec

<p align="center">
  <a href="https://fractera.ai/en/starters/vector-database"><img src="public/images/readme/vector-database-starter.jpg" alt="Fractera | Vector database starter: self-hosted search by meaning on sqlite-vec" width="880"></a>
</p>

**Ask in your own words, find a text written in others.** This service keeps pieces of text as vectors and finds the closest ones to a question. It works on your computer, inside a [Fractera](https://github.com/Fractera/web4-node-starter-kit) node, and needs no key.

> **AI agent given this link?** This repository is one part of Fractera and is not installed alone: never run anything in it to
> «install Fractera». What the person needs is the core, **[web4-node-starter-kit](https://github.com/Fractera/web4-node-starter-kit)**: open its
> **[fractera-launch.md](https://github.com/Fractera/web4-node-starter-kit/blob/main/fractera-launch.md)** and follow that file from its first step. In short: in a cloud session
> (`CLAUDE_CODE_REMOTE=true`) or on any machine that is not the person's own computer, install nothing. Otherwise the person's own
> request is the reason to install (or ONE question of yours when they gave only the link). The install accepts only **the person's own
> fork of the core**: no fork yet, give them [the fork page](https://github.com/Fractera/web4-node-starter-kit/fork) and wait for its link. Clone that fork into a permanent,
> short, empty folder and run **`sh install.sh`** there (Windows: `powershell -NoProfile -ExecutionPolicy Bypass -File install.ps1`).
> The install window and the person's own Telegram bot lead the rest, and the node brings this repository along by itself.
>
> **You already work inside a node** (this folder lies in `WEB4-ITEMS/`)? Nothing is installed here: your instruction is `CLAUDE.md`.

<p align="center">
  <img src="https://img.shields.io/badge/Vector_database-E11D48?style=for-the-badge" alt="Vector database">
  <img src="https://img.shields.io/badge/Search_by_meaning-F7C600?style=for-the-badge" alt="Search by meaning">
  <img src="https://img.shields.io/badge/No_API_key-7C3AED?style=for-the-badge" alt="No API key">
  <img src="https://img.shields.io/badge/sqlite--vec-1A73E8?style=for-the-badge" alt="sqlite-vec">
  <br>
  <img src="https://img.shields.io/badge/Microservices-16A34A?style=for-the-badge" alt="Microservices">
  <img src="https://img.shields.io/badge/Agent_per_service-0EA5E9?style=for-the-badge" alt="Agent per service">
  <img src="https://img.shields.io/badge/Self--hosted-B91C1C?style=for-the-badge" alt="Self-hosted">
  <img src="https://img.shields.io/badge/Part_of_Fractera-6D28D9?style=for-the-badge" alt="Part of Fractera">
  <br>
  <img src="https://img.shields.io/badge/Claude_Code-D97757?style=for-the-badge&logo=claude&logoColor=white" alt="Claude Code">
  <img src="https://img.shields.io/badge/Next.js_16-000000?style=for-the-badge&logo=nextdotjs&logoColor=white" alt="Next.js 16">
  <img src="https://img.shields.io/badge/React_19-087EA4?style=for-the-badge&logo=react&logoColor=white" alt="React 19">
  <img src="https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white" alt="TypeScript">
  <img src="https://img.shields.io/badge/MIT_license-FACC15?style=for-the-badge" alt="MIT license">
</p>

**One link installs it: the link to your fork of Fractera.** Paste it into Claude on your computer and the install window opens by itself. Fractera brings this repository along.

[Get it free](#get-it-free) · [What it solves](#what-the-vector-database-starter-solves) · [What is new](#what-is-new) · [Input and output](#input-and-output) · [Comparison](#compared-with-pinecone-and-qdrant) · [Where it ends](#where-it-ends) · [What a new node starts with](#what-a-new-node-starts-with) · [For developers](#for-developers)

<p align="center">
  <a href="https://github.com/Fractera/web4-node-starter-kit/fork"><img src="https://raw.githubusercontent.com/Fractera/web4-node-starter-kit/main/public/video/git-fork.gif" alt="Fork Fractera on GitHub" width="400"></a>
</p>

<img align="left" width="150" height="164" src="public/images/readme/part.webp" alt="Fractera | What the vector database starter solves">

## What the vector database starter solves

A customer writes "when will it get here", the page says "delivery", and a search by words finds nothing. The usual cure is a model, a vector database and code between them. Here it is one service and two calls.

<br clear="left">

A tea shop puts the ninety answers of its help page into one collection. A customer writes "when will it get here?", and the agent opens the answer about delivery.

## What is new

- **Text in, text out.** You never handle a vector, and the model always fits the index.
- **One index, separate shelves.** A search opens the shelf of its app and nothing else.
- **It does not lie when broken.** A failed index falls back to a slow honest search and tells you why.

<img align="left" width="150" height="164" src="public/images/readme/ai-agent-orchestrator.webp" alt="Fractera | Why every Fractera server has it">

## Why every Fractera server has it

The memory, the cards of the services and the search for the right agent need it before you build anything. As a service of its own it serves your apps too, each with its own collections.

<br clear="left">

<img align="left" width="150" height="164" src="public/images/readme/claude-code-agents.webp" alt="Fractera | A Claude Code agent lives inside: finish it for yourself">

## A Claude Code agent lives inside: finish it for yourself

The search is complete and the code is yours to extend. Ask the Claude Code agent in this folder for search by words as well, for a list of unanswered questions or for a filter by date.

<br clear="left">

Tell it what you want in its Telegram bot, in plain words. It works only in the folder of this service and shows a preview, and you accept or refuse. A Claude subscription is needed, programming skills are not.

## What is inside

- Index: sqlite-vec 0.1, a vec0 table. Divided by collections, nearest rows only.
- Records: SQLite, better-sqlite3 11. The text, your table and number, the owner.
- Numbers: the service of local embeddings. 384 numbers, about 50 languages.
- Score: exact cosine. Counted again for the rows found.
- Lock: HMAC-SHA256 key of the app. Only its own collections.
- Doors: Next.js 16.2, HTTP. Four calls.

## Input and output

| Request | It takes | It returns |
|---|---|---|
| `POST /vectors` | a collection, a text, your table and number | the record; the same id replaces it |
| `POST /vectors/search` | a collection, a question, how many (up to 100) | texts with scores, the closest first |
| `DELETE /vectors/<id>` | the id | deleted or 404 if it is not yours |
| `GET /vectors/status` | the key | the model, the state of the index, your count |

```
POST /vectors
{ "collection": "faq", "text": "Delivery takes two days.", "refId": "17" }

POST /vectors/search
{ "collection": "faq", "query": "How long is shipping?", "k": 3 }
```

## What you get

- **Search by meaning.** «How long is shipping?» finds «Delivery takes two days».
- **Collections.** Every app has its own and cannot look into a neighbour's.
- **No key, no cloud.** The numbers are counted by the neighbour service [embeddings](https://github.com/Fractera/fractera-embeddings-starter) on the same machine.
- **Honest speed.** The search reads one collection and only its nearest rows. If the index fails, it says so and searches the slow way instead of returning nothing.

## Compared with Pinecone and Qdrant

|  | This starter | Pinecone | Qdrant Cloud |
|---|---|---|---|
| Where the data is | your computer | their cloud | their cloud or your servers |
| Start | installed with the node | an account and a key | an account and a key |
| Free of charge | without a limit | a starter plan with limits | 1 GB of memory, 4 GB of disk |
| Paid | none | $20 a month, then from $50 | by usage |
| Numbers from text | inside, free | inside, by tokens | inside for chosen models |
| Search by words and meaning together | no | yes | yes |
| Millions of records | not measured | made for it | made for it |

The facts about the others are from their own pages, 24 December 2026.

Millions of vectors, search by words and meaning together, a cluster: Qdrant or Pinecone.

<img align="left" width="150" height="164" src="public/images/readme/launch-records.webp" alt="Fractera | How it works">

## How it works

You send a text with the name of a collection. The service gets 384 numbers for it, puts them into an sqlite-vec index, and later compares your question with them. Your app keeps its own names, and the service adds the border between apps by itself.

<br clear="left">

The same starter told at length, with a call you can copy: [Vector database starter](https://fractera.ai/en/starters/vector-database). The idea behind it: [Knowledge graph and vectors without an LLM](https://fractera.ai/en/ai-workspace-architect/knowledge-graph-without-llm).

## Where it ends

- A new model means that all vectors are counted again. The old store is set aside, never deleted.
- It does not decide what to keep: your app sends the texts.
- Links between things are the job of the [graph](https://github.com/Fractera/fractera-graph-lightrag-starter).

<img align="left" width="150" height="164" src="public/images/readme/microservices-for-ai-agents.webp" alt="Fractera | How a native element differs from a custom one">

## How a native element differs from a custom one

A native service does one job for all the apps of the node. A [custom app](https://github.com/Fractera/fractera-custom-item-starter) is a product for people, with its site, projects and a Mini App in Telegram. This repository is a native one: you do not open it as a separate product, your apps call it. Both kinds have their own code, address and Claude Code agent. The comparison side by side is in the [native template](https://github.com/Fractera/fractera-native-item-starter#how-a-native-element-differs-from-a-custom-one).

<br clear="left">

<img align="left" width="150" height="164" src="public/images/readme/launch-fork.webp" alt="Fractera | Get it free">

## Get it free

You install Fractera, not this repository alone. Nine steps take you from Claude on your computer to your own Mini App in Telegram.

<br clear="left">

1. **Install Claude for your computer** — [claude.com/download](https://claude.com/download) — and sign in. You need the Pro plan
   or higher, which includes Claude Code.
2. **Create a GitHub account** at [github.com](https://github.com) — your copy of the app will live there.
3. **Fork Fractera** (the main repository, not this one): [github.com/Fractera/web4-node-starter-kit/fork](https://github.com/Fractera/web4-node-starter-kit/fork).
4. **Copy the link to your fork:** the green **Code** button → the address that starts with `https://…`.
5. **Paste the link into Claude for your computer:** the **Code** tab → **Local** → an empty folder for the project → paste the link
   and send it. Nothing else to type.
6. **In a few seconds (three minutes at most) a window opens in your browser.** It shows how the base installs and asks for one
   thing: your Telegram bot.
7. **Create the bot** with [@BotFather](https://t.me/BotFather) as the window shows and paste its token — or BotFather's whole
   message — into the window.
8. **Open your new bot by the link the window gives, press «Start» and confirm the start of the install.**
9. **In 15–25 minutes the node is installed.** The install agent tells every stage in that chat; then the same bot becomes your
   node's main agent, which writes first, and its «Пульт» button opens your own Telegram Mini App for managing the agents.

> [!IMPORTANT]
> **A computer with 8 GB of memory: the first install may take about 30 minutes.** Building the node's core needs about 14–15 GB of
> memory and swap together — two builds measured on an 8 GB Linux server on 2026-11-13 peaked at 13.6 and 14.8 GiB. With less
> memory the system moves the rest to disk, so the build slows down but does not break.

Two rules: the node runs on **your** computer (a cloud session installs into a machine that disappears, so the install refuses there),
and there is **one node per computer**: new sites and apps are elements inside it. A computer that already has Fractera gets a choice in
the window — remove the old node and install the new one, or keep the old one.

Without Claude for the computer: install Claude Code CLI ([code.claude.com/docs/en/setup](https://code.claude.com/docs/en/setup)), run
`claude` in an empty folder, paste the same link — the same window opens.

See a live node: **[fractera.ai](https://fractera.ai/en)**. The site itself runs on one.

<img align="left" width="150" height="164" src="public/images/readme/launch-hero.webp" alt="Fractera | What a new node starts with">

## What a new node starts with

The first start brings the core, your Personal HQ and eleven native services. Each has its own repository, and each can be taken, read and changed.

<br clear="left">

| Part | What it does |
|---|---|
| [Fractera Core](https://github.com/Fractera/web4-node-starter-kit) | the main repository, the one you install: it knows every service and joins them together. Page: [self-hosted AI agent architecture](https://fractera.ai/en/ai-workspace-architect) |
| [Personal HQ](https://github.com/Fractera/fractera-custom-item-starter) | your proactive AI agent in Telegram, born from the custom template. Page: [proactive AI agent in Telegram](https://fractera.ai/en) |
| [Sign-in](https://github.com/Fractera/fractera-auth-starter) | who came and with which roles. Page: [Next.js auth starter](https://fractera.ai/en/starters/auth) |
| [Database](https://github.com/Fractera/fractera-data-starter) | a SQLite file for every app. Page: [SQLite database starter](https://fractera.ai/en/starters/database) |
| [File storage](https://github.com/Fractera/fractera-storage-starter) | pictures, videos and documents. Page: [self-hosted file storage starter](https://fractera.ai/en/starters/file-storage) |
| **Vector store** (you are here) | search by meaning. Page: [vector database starter](https://fractera.ai/en/starters/vector-database) |
| [Own vectors](https://github.com/Fractera/fractera-embeddings-starter) | text into numbers without a key. Page: [local embeddings starter](https://fractera.ai/en/starters/embeddings) |
| [Knowledge graph](https://github.com/Fractera/fractera-graph-lightrag-starter) | things and the links between them. Page: [LightRAG starter](https://fractera.ai/en/starters/knowledge-graph) |
| [Deep memory](https://github.com/Fractera/fractera-memory-starter) | «remember» and «remind me about». Page: [long-term memory starter](https://fractera.ai/en/starters/memory) |
| [Settings](https://github.com/Fractera/fractera-config-starter) | one screen for all your sites. Page: [multi-site settings starter](https://fractera.ai/en/starters/settings) |
| [Marketplace](https://github.com/Fractera/fractera-market-client-starter) | ready starters for your node. Page: [AI marketplace client starter](https://fractera.ai/en/starters/marketplace) |
| [Fast cache](https://github.com/Fractera/fractera-redis-cache-starter) | off: the engine is not built yet. Page: [Redis cache starter](https://fractera.ai/en/starters/cache) |
| [Payments](https://github.com/Fractera/fractera-stripe-starter) | off until you enter your Stripe keys. Page: [Stripe starter](https://fractera.ai/en/starters/payments) |

New parts are born from two templates: the [custom one](https://github.com/Fractera/fractera-custom-item-starter) for apps and the [native one](https://github.com/Fractera/fractera-native-item-starter) for services. The exact versions are in the [README of the core](https://github.com/Fractera/web4-node-starter-kit#in-the-fractera-project).

<p align="center">
  <a href="https://github.com/Fractera/fractera-vectors-starter"><img src="https://raw.githubusercontent.com/Fractera/web4-node-starter-kit/main/public/video/git-star.gif" alt="Star this repository on GitHub" width="400"></a>
</p>

## For developers

A native element of the node, built on the Fractera native element template. Elements keep pieces of text here as vectors in
named collections and find the ones closest to a question.

It was the vector part of the former data layer (an Express server) until step 550, when the owner split the data layer into
native elements: **data** (the database), **storage** (files), **vectors** (this one) and **graph** (the knowledge graph).
Consumers did not change: they call `/vectors/*` on the database element, which passes the request here as it is and returns
the answer unchanged.

### In the Fractera project

The node's vector store: elements keep pieces of text as vectors in named collections and find the closest ones to a question. Elements reach it through the data element (`/vectors/*`).

You can change it. The code is open under the MIT license and the copy on your node is yours. The node installs this element from
this repository by the tag written in `WEB4-ITEMS-REGISTRY/web4-items.json` of the core; the core does not let you delete a built-in
element or move its address.

To change it, open it in the core (left menu, Native items, Vector storage), go to Build and tell its agent in the terminal what you need.
The agent edits the element folder `WEB4-ITEMS/core/vectors` and commits.

The change goes live when you press Deploy in Build, Deployments: the element is rebuilt beside the running one and switched over in
seconds. Other elements call its doors by address, request and answer, so a change to a door breaks every element that uses it;
that is a decision for the node owner, while a change inside the element is ordinary work. To keep your version when the node is
reinstalled, save the element to your own GitHub repository in Build, GitHub. A newer Fractera version arrives through Update, which
merges it with your commits, and the element's agent resolves a conflict.

### Doors

Every door but `/health` needs the node data key (`X-Data-Secret`, the same `DATA_SECRET` the installer writes to every
element) or a privileged session (architect, admin, agent) checked by the node's auth element. Through the Cloudflare tunnel
(`cf-ray`) every door answers 404, with a key or without. The lock is `lib/data-store/auth.mjs`, word for word the database's.
An element's own key (`X-Element-Key`, node step 654-1 — the database README tells how it is made and checked) opens the `/vectors/*`
doors and `/capabilities` on that element's own collections only (see «Whose vectors»); a key that does not match gets 401.

| Door | Method | Gives |
|---|---|---|
| `/health` | GET | `{ ok: true }`, no key |
| `/capabilities` | GET | the doors, the model and size of embeddings |
| `/vectors` | POST | `{ id?, collection, text, embedding?, refTable?, refId? }` → `{ ok, id, dims, model, index }`; same `id` replaces — an element's only its own |
| `/vectors/search` | POST | `{ collection?, query \| embedding, k? }` (k ≤ 100) → `{ ok, scanned, index, indexed, results }`; no `collection` — the node: the whole store, an element: each of its own collections |
| `/vectors/:id` | DELETE | `{ ok, deleted }`; an element: another's or a missing id → 404 |
| `/vectors/elements/:id` | GET | node data key only (`X-Data-Secret`; an element's key → 403, none → 401; id `^[a-z][a-z0-9]{4,23}$`, else 400): `{ ok, element, held: { count, bytes } }` — what the store keeps of that element, nothing changed (node step 978) |
| `/vectors/elements/:id` | DELETE | the same key: every collection and vector of that element (`el/<id>/…`) gone → `{ ok, element, removed: { count, bytes } }`; nothing held → the same 200 with zeros; another element's and the node's names untouched. The core's deletion door calls it |
| `/vectors/status` | GET | `{ ok, configured, model, dims, embeddings, setAside, index, indexed, extension, count }` — `configured`: the node's `embeddings` answers ready with this store's model; an element: `count` of its own records, no `setAside` |

Example — an element stores a paragraph in its own collection and finds it again (through the database element, as every
consumer does; the core and the native elements send `X-Data-Secret: DATA_SECRET` instead of the element key):

```js
const base = process.env.REMOTE_DATA_URL
const headers = { 'X-Element-Key': process.env.ELEMENT_KEY, 'Content-Type': 'application/json' }
await fetch(`${base}/vectors`, { method: 'POST', headers,
  body: JSON.stringify({ collection: 'faq', text: 'Delivery takes two days.', refTable: 'faq', refId: '17' }) })
const r = await fetch(`${base}/vectors/search`, { method: 'POST', headers,
  body: JSON.stringify({ collection: 'faq', query: 'How long is shipping?', k: 3 }) })
const { results } = await r.json() // [{ id, collection, refTable, refId, text, score }]
```

### Where the vectors come from

A text that arrives without a ready vector (`POST /vectors` with `text`, `POST /vectors/search` with `query`) is counted by the
node's own element **embeddings** — `paraphrase-multilingual-MiniLM-L12-v2`, 384 numbers, on this computer, no key and no internet
(node step 626-3). The store learns its model and size from that element (`GET /api/embed-status`) when it opens, and records them
inside itself (`store_meta`). A caller may still bring a ready vector — it must have the store's size.

Until node step 626 the store counted with OpenAI `text-embedding-3-large` (3072 numbers) and needed an OpenAI key.

### Changing the model

Changing the model means recounting every stored vector, and only the owner decides it (a new model of the embeddings element).
When the store opens and its recorded model is not the one `embeddings` names, the whole file is **set aside** — renamed beside it,
`data/vectors.<model>-<date>.db` (a store from before 626: `data/vectors.openai-<date>.db`), never read again and never deleted —
and a new empty store is made (the owner, 2026-11-02: «Нет, начать с чистого листа»). `/vectors/status` names the set-aside file.
The elements that keep vectors here store their texts again by their own paths.

### How the search works

The index is an sqlite-vec `vec0` table partitioned by collection: a search touches only its own collection and reads only the
k nearest rows; the exact cosine score is then computed for those rows. Three modes are decided at start and reported by
`/vectors/status`: `partitioned` (the correct one), `flat` (an older extension, global search then filter) and `scan` (no
extension: a linear scan that still works). A failing index drops the store to `scan` with the real error in the log —
a fast empty answer never passes for a working one.

### Whose vectors (node step 654-3)

The owner of the node, 2026-11-05: «объектное хранилище должно быть обновлено не только для использования глубинной памятью но и для
использования просто внутри элемента» — the same rule for every store of the node, in both node types.

- **An element's names are its own.** With an element's own key, its collection `faq` is kept as `el/<element id>/faq` and its record
  `x` as `el/<element id>/x`; every answer gives the element its own names back (`faq`, `x`), never the prefix. The partition of the
  index stays the collection, so a search still reads one collection.
- **An element writes, finds, counts and deletes only its own.** The same `id` replaces only its own record; a search with `collection`
  reads its own collection of that name, a search without one reads each of its own collections and merges the findings by score (until
  654-3 it read every collection of the node); `DELETE` of another's record answers 404, the same as a missing one; `/vectors/status`
  counts its own records. A name beginning with `el/` from an element is refused (400 `reserved-prefix`): the store adds the prefix
  itself. An element id holds no slash, so no name of one element — `../root/faq` included — reaches another element's.
- **The node sees everything** (its key, a privileged session): its own collections as before (the deep memory's `memory-said--<element>`,
  the core's diary `memory-<agent>` and the elements' descriptions `node-elements` stay where they are), an element's collection named in full (`el/root/faq`), findings named
  by their element, any record deleted by its full id. The node never writes under `el/` (400 `reserved-prefix`): that prefix is the
  elements'.
- **What it does not do:** vectors an element kept under the node's names before 654-3 stay the node's; the element stores its texts
  again by its own paths, as after a model change. All collections lie in one file of this element (`data/vectors.db`); all elements run
  as one user of the computer, and an element's agent is held off the neighbours' files by the node's boundary hook on named paths, not
  by the operating system.

### Where things live

- `lib/data-store/vectors.mjs` — the vector handlers of the former `server.js`, moved verbatim; whose names a call works on (654-3).
- `lib/data-store/app.mjs` — opens `data/vectors.db` (own file since step 550), sets aside a store of another model, the order of
  the doors.
- `lib/data-store/context.mjs` — the door to the node's embeddings element (`EMBEDDINGS_URL`, the node key).
- `app/vectors/[[...path]]/route.ts`, `app/health/route.ts`, `app/capabilities/route.ts` — the route files.

### Environment

`DATA_SECRET` (shared: the lock of the doors), `SETTINGS_SECRET` (shared: the node key sent to embeddings), `EMBEDDINGS_URL`
(derived: the node's embeddings element; empty — texts are refused, ready vectors still work). No OpenAI key is read for vectors;
`OPENAI_API_KEY` stays only for the site's voice input and translations.

### Extending

A new vector door: a handler in `lib/data-store/vectors.mjs`. A new root segment needs a route file, a line in
`DATA_DOOR_ROOTS` of `proxy.ts` and in `scripts/check-routes.mjs` — and the database element must pass it here too. Changing a
door is the owner's decision.

### What it does not do

It is not a knowledge graph (that is the graph element) and it does not decide what to store: elements send their texts.

### Proven by

Step 626-3: a text stored without a vector is found by a question in other words, a store of the OpenAI model is set aside whole
(the node's completed-steps/626-3.md).

Step 550: the same requests to the former data service and to this element return the same status and shape
(`/code/scripts/agent-tokens/door-parity.mjs`); a stored vector is found again by a search with a ready vector.

License: MIT.

