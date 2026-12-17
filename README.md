# Beyonder Pathway Codex

Build "Beyonder's Codex" from this PRD. Read all of it before writing code.



## 1. Product

Beyonder's Codex is a free, unofficial web companion for LOTMCraft, a Minecraft mod based on the novel Lord of the Mysteries. Players pick a "pathway" and advance from Sequence 9 (weakest) to Sequence 0 (strongest), unlocking abilities at each Sequence. The Codex lets a player look up any ability in seconds on a phone beside the game, see what each Sequence unlocks, compare two pathways and track their own progress.



## 2. Problem

The mod has 11 pathways and about 500 abilities, documented as one long wiki page per pathway. There is no search across pathways and the wiki is slow on a phone.



## 3. Users

- New player: wants to choose a first pathway.

- Active player: looks up an ability mid-game; must find it in under 10 seconds on a phone.

- Planner: compares two pathways side by side.

- Mod helpers: want to answer a question with a link.



## 4. Scope

MUST: (1) Pathway catalogue: a card per pathway with name and main ability themes. (2) Pathway page: Sequences 9 down to 0, each with name, spirituality value, passives and abilities including sub-notes. (3) Global search across ability name, description and notes; each result shows pathway and Sequence and links to it. (4) Progress tracker: user picks their current Sequence on a pathway page; unreached Sequences are dimmed and a count of unlocked abilities is shown; saved in the browser. (5) Phone-first responsive layout.

SHOULD: (6) Compare page. (7) Shareable URLs. (8) Keyboard accessible, visible focus, WCAG AA contrast.

WILL NOT HAVE (do not build, do not suggest): accounts, login, database or any back end; comments or ratings; payments, ads or tracking analytics; any content that is not in the data file.



## 5. Pages and routes

- / Home: title, one-line explanation, large search box, grid of pathway cards. Cards for tracked pathways show "Sequence N".

- /pathway/:name Pathway: header with name and theme chips, "My progress" selector, then one section per Sequence (9 first, 0 last).

- /search?q= Search results: result count, ability cards with pathway and Sequence badges, empty state with example searches.

- /compare?a=&b= Compare: two pathway pickers and a ten-row table (Sequence name, spirituality, ability names).

- /about About: what this is, data source and licence, unofficial fan project statement.

Persistent header: site name (links home), search box, Compare link. Footer on every page with the attribution text in section 8.



## 6. Data

All content comes from the attached file codex-data.json. Bundle it as a static import. Do not invent, summarise or rewrite ability text. Do not call any external API.

type Ability = { name: string; desc: string; notes: string[] };

type Sequence = { n: number; name: string; passives: Ability[]; abilities: Ability[] };

type Pathway = { name: string; source: string; main: string[]; spirituality: Record<string, string>; sequences: Sequence[] }; // spirituality key is the Sequence number as a string; sequences ordered 9 down to 0

codex-data.json is Pathway[].

Rules: a Sequence may have no abilities or passives: show "Not documented yet". A pathway may have no spirituality values: hide that label. Progress is stored in localStorage under key codex.progress as { [pathwayName]: sequenceNumber }.



## 7. Design

Mood: Victorian occult ledger. Dark, quiet, readable. Not neon, not gamer.

Colours: background #12100E, panels #1C1916, borders #3A332B, text #E9E1D3, muted text #A99D8A, accent gold #C9A25A, passive badge red #B5533C.

Type: serif headings (Cormorant Garamond or Georgia), clean sans-serif body.

Ability card: name in gold, small "Ability" or "Passive" badge, description, then notes as a muted bulleted list.

Phone first at 375px with no horizontal scrolling. On desktop the pathway list becomes a left sidebar.

No stock images, no AI-generated art, no emoji.



## 8. Constraints

React, TypeScript, Vite, Tailwind, shadcn/ui, React Router. Front end only: no Supabase, no auth, no secrets. Search runs in the browser and must feel instant.

Footer text, exactly: "Fan-made and unofficial. Ability text from the LOTMCraft community wiki (CC BY-SA). Not affiliated with the author or publisher of Lord of the Mysteries. Your progress is stored only in this browser."



## First build step

Using the attached codex-data.json as the only content source: set up the app shell with routing for the five routes, the persistent header and footer, and the colour and type system from section 7. Build the Home page with the pathway card grid, and the Pathway page at /pathway/:name showing Sequences 9 to 0 with name and spirituality, then passives and abilities as cards including the notes list, with the "Not documented yet" state. Search, Compare and About can be placeholders for now. Do not add login, a database or any feature not listed in section 4.

This project was built with [Lovable](https://lovable.dev).

**Live app**: https://beyonder-pathway-codex.lovable.app

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/e9128191-e8e9-40c5-bf40-4e0dc3858512).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
