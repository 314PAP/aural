# MAPA.md — 5-4-3-2-1 Uzemnění

Přehled všech souborů, komponent, tříd a hlavních proměnných aplikace. Každý zdrojový soubor dodržuje limit maximálně 420 řádků.

## Soubory a moduly

| Soubor | Role |
| --- | --- |
| `index.html` | HTML kostra (`lang="cs"`, `viewport-fit=cover`), odkaz na SVG faviconu přes `%BASE_URL%favicon.svg`, načtení fontů `Plus Jakarta Sans` a `Manrope`. |
| `public/favicon.svg` | Světelná mandalová favicona ve vrstvách (křišťálové okvětní lístky a zářivé jádro). |
| `metadata.json` | Název a popis aplikace pro AI Studio. |
| `README.md` | Návod ke spuštění a bezpečnému nasazení na GitHub Pages (pravidla pro úpravy v AI Studio). |
| `vite.config.ts` | Konfigurace Vite s `base: '/uzemneni-54321/'` pro produkční build na GitHub Pages (a `/` při lokálním dev serveru). |
| `.github/workflows/deploy.yml` | GitHub Actions workflow pro automatický build (`dist`) a nasazení na GitHub Pages při každém pushi do `main`. |
| `src/index.css` | Tailwind v4, bezrámečkový liquid glass & dark glassmorphism (2026), animované tekuté sklo na tlačítkách (`.liquid-btn-primary`, `.liquid-btn-glass`, `.oct-liquid-btn`), pomalé barevné svícení tlačítek (`.oct-glow-breath`, `primary-glass-glow`), plynoucí barevné pozadí (`.aurora-blob-*`), bezrámečkový neonový odkaz (`.pipap-dev-neon`), typografie `clamp()`, bezpečná zóna notch (`.safe-shell`). |
| `src/main.tsx` | Vstupní bod React aplikace. |
| `src/App.tsx` | Hlavní orchestrátor stavů, synchronizace palety přes `useLayoutEffect`, automatické spuštění hudby po prvním klepnutí, ukázková melodie na konci a klávesové zkratky (`1–5`, šipky, `Escape`). |
| `src/data/groundingTypes.ts` | TypeScript typy včetně `StepPalette` pro monochromatické odstíny každého kroku. |
| `src/data/groundingSteps.ts` | Palety (`MENU_PALETTE`, `COMPLETE_PALETTE`, `GROUNDING_STEPS`), parametry mandaly, pentatonické tóny a věty s číslem přímo v textu. |
| `src/utils/groundingLogic.ts` | Čistá logika navigace, interpolace mandaly, časování závěrečné melodie (`getCompletionMelodySchedule`), URL parametrů a ukládání jazyka. |
| `src/utils/groundingLogic.test.ts` | Jednotkové testy čisté logiky včetně závěrečné melodie (`node:test`). |
| `src/utils/mandalaRenderer.ts` | Světelná mandala na Canvas 2D bez kruhového pozadí a vnitřní geometrie: průsvitné lístky s křišťálovým uzlem, vnější světelné body, smítka se světelnou stopou, dvojitá vlna ozvěny a vícevrstvé jádro. |
| `src/utils/ambientAudio.ts` | Web Audio syntezátor (`CalmAudioEngine` / `calmAudio`) s prostorovým dozvukem, ambientním padem a křišťálovými tóny. |
| `src/components/SacredGeometryBackdrop.tsx` | Živé pomalu plynoucí barevné tvary, posvátná geometrie s trojúhelníky, světelnými uzly, hvězdným prachem a lomovými oblouky pod matným tmavým sklem. |
| `src/components/MandalaStage.tsx` | Otevřená bezrámečková mandala bez kruhového ohraničení, vznášející se jako světlo pod sklem. |
| `src/components/NumberAnnouncement.tsx` | Plovoucí číslo v barvě aktuálního kroku, které při přechodu jemně přiletí a odletí. |
| `src/components/MusicalKeysBar.tsx` | Pět průhledných osmiúhelníkových tlačítek z tekutého skla s lomem světla, dvojitými odlesky, jemným barevným světelným pulzováním a animací pro melodii bez nápisů a čísel. |
| `src/components/HeaderBar.tsx` | Bezešvá horní lišta z tmavého tekutého skla (název, hudba, karty, `CS / EN`). |
| `src/components/StepMenuGrid.tsx` | Úsporné menu bez rámečku: krátká věta, tekutá skleněná tlačítka a sladěné `Začít`. |
| `src/components/StepPracticeView.tsx` | Krok s číslem přímo ve větě, skleněnými osmiúhelníky a `Zpět` / `Další`. |
| `src/components/CompletionView.tsx` | Závěrečná obrazovka s klidnou větou, ukázkovou melodií na osmiúhelnících a `Znovu` / `Karty`. |
| `src/components/PipapFooter.tsx` | Bezrámečkový neonový animovaný odkaz `PIPAP : DEV` směřující na Facebook (`pipap.tvorba`). |

## Hlavní proměnné (`src/App.tsx`)

- `locale` (`'cs' | 'en'`) — aktuální jazyk uložený v `localStorage`.
- `view` (`'menu' | 'step' | 'complete'`) — aktivní obrazovka.
- `stepIndex` (`0–4`) — index kroku (`0` = 5 Vidím … `4` = 1 Chutnám).
- `activePalette` (`StepPalette`) — odstíny aktuálního kroku aplikované přes `useLayoutEffect`.
- `musicEnabled` (`boolean`) — stav automaticky spuštěné / vypnuté ambientní hudby.
- `melodyNoteId` (`GroundingStepConfig['id'] | null`) — aktuálně rozsvícené tlačítko při závěrečné melodii.
- `ripple` (`RippleSignal | null`) — osmiúhelníková světelná vlna uvnitř mandaly po stisku tlačítka.
- `glide` (`GlideState | null`) — plovoucí číslo při přechodu kroku.

## Nasazení na GitHub Pages (NEMĚNIT bez důvodu)

Veřejná adresa: **https://314pap.github.io/uzemneni-54321/**

Aby budoucí úpravy a push z AI Studio nerozbily nasazení, dodržuj tyto pevné zásady:

1. **`vite.config.ts` — `base` pro build:** ponechat `base: command === 'serve' ? '/' : '/uzemneni-54321/'`. Bez prefixu `/uzemneni-54321/` se na GitHub Pages nenačtou JS/CSS soubory a zobrazí se bílá stránka.
2. **`.github/workflows/deploy.yml` — automatický build a deploy:** neměnit ani nemazat bez důvodu. Workflow při každém pushi do větve `main` spustí `npm install`, `npm run build`, vytvoří `dist/.nojekyll` a nasadí složku `dist` na GitHub Pages. Používá `npm install` (nikoli `npm ci`, protože v repozitáři není `package-lock.json`).
3. **`package.json` — kompatibilita `esbuild` a `vite@8`:** držet `esbuild` na `^0.27.0` (vyžaduje `vite@8` jako peerOptional `^0.27.0 || ^0.28.0` i `tsx@4.21.0` jako `~0.27.0`), aby `npm install` v CI prošel čistě bez `--force` a bez `--legacy-peer-deps`.
4. **Cesty k souborům:** nevkládat pevné kořenové cesty `/assets/...` ani `/src/...` — veškeré assety importovat přes ES moduly nebo nechat zpracovat Vite podle `base`.
5. **Nastavení na GitHubu (jednorázově):** v repozitáři nastavit **Settings → Pages → Build and deployment → Source: GitHub Actions**.

