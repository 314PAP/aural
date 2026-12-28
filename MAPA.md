# MAPA.md — 5-4-3-2-1 Uzemnění

Přehled všech souborů, komponent, tříd a hlavních proměnných aplikace. Každý zdrojový soubor dodržuje limit maximálně 420 řádků.

## Soubory a moduly

| Soubor | Role |
| --- | --- |
| `index.html` | HTML kostra (`lang="cs"`, `viewport-fit=cover`), PWA/iOS meta tagy, SVG favicona (`%BASE_URL%favicon.svg`) a PNG `apple-touch-icon.png` (`%BASE_URL%apple-touch-icon.png`). |
| `public/favicon.svg` | Víceodstínová mandalová favicona bez bílých ploch (safír, tyrkys, ametyst, starozlato). |
| `public/pwa-192x192.png` | PWA mandala ikona 192×192 (`purpose: any`). |
| `public/pwa-512x512.png` | PWA mandala ikona 512×512 (`purpose: any`). |
| `public/pwa-maskable-512x512.png` | Maskable mandala ikona 512×512 s bezpečnou zónou pro ořez na Androidu. |
| `public/apple-touch-icon.png` | Ikona 180×180 PNG pro iOS Safari (přidání na plochu). |
| `metadata.json` | Název a popis aplikace pro AI Studio. |
| `README.md` | Návod ke spuštění a bezpečnému nasazení na GitHub Pages (pravidla pro úpravy v AI Studio). |
| `vite.config.ts` | Konfigurace Vite s `base: '/uzemneni-54321/'` pro produkční build na GitHub Pages (a `/` při lokálním dev serveru) + `vite-plugin-pwa` (manifest, ikony, Workbox offline cache). |
| `.github/workflows/deploy.yml` | GitHub Actions workflow pro automatický build (`dist`) a nasazení na GitHub Pages při každém pushi do `main`. |
| `src/index.css` | Tailwind v4, import `src/styles/glassControls.css`, vrstva optického skla nad celou aplikací (`.under-glass-pane`), plynoucí barevné pozadí (`.aurora-blob-*`), modální skleněný povrch (`.glass-sheet-dialog`), bezrámečkový neonový odkaz (`.pipap-dev-neon`), typografie `clamp()`, bezpečná zóna notch (`.safe-shell`). |
| `src/styles/glassControls.css` | Zapuštěná tlačítka v skle (`.liquid-btn-primary`, `.liquid-btn-glass`), vyfrézované prohlubně osmiúhelníků (`.oct-well`, `.oct-liquid-btn`), fyzické zamačkávání dovnitř při stisku a jemné pomalé svícení (`.oct-glow-breath`, `primary-glass-glow`). |
| `src/main.tsx` | Vstupní bod React aplikace. |
| `src/App.tsx` | Hlavní orchestrátor stavů, synchronizace palety přes `useLayoutEffect`, automatické spuštění hudby po prvním klepnutí, ukázková melodie na konci, akce `Ukončit` (`window.close()` + `ExitOverlay`), vrstva `.under-glass-pane` a klávesové zkratky (`1–5`, šipky, `Escape`). |
| `src/hooks/usePWAInstall.ts` | Hook pro instalaci PWA (`beforeinstallprompt`, `appinstalled`, detekce `standalone` a iOS Safari). |
| `src/data/groundingTypes.ts` | TypeScript typy včetně rozšířené `MandalaConfig` (`accentAltRgb`, `deepRgb`) a `UiCopy` pro `Ukončit` i instalaci PWA. |
| `src/data/groundingSteps.ts` | Syté víceodstínové palety bez bílé pro všechny kroky (`MENU_PALETTE`, `COMPLETE_PALETTE`, `GROUNDING_STEPS`), parametry mandaly, pentatonické tóny a texty CS/EN. |
| `src/utils/groundingLogic.ts` | Čistá logika navigace, interpolace mandaly (včetně `accentAltRgb`, `deepRgb`), časování závěrečné melodie (`getCompletionMelodySchedule`), URL parametrů a ukládání jazyka. |
| `src/utils/groundingLogic.test.ts` | Jednotkové testy čisté logiky včetně závěrečné melodie (`node:test`). |
| `src/utils/mandalaRenderer.ts` | Sytá víceodstínová mandala pod sklem (`source-over` + jemný `screen`, ořez kanálů ≤ 234 proti přepalu do bílé), střídání barev lístků, barevné vlny ozvěny a vícevrstvé jádro. |
| `src/utils/ambientAudio.ts` | Web Audio syntezátor (`CalmAudioEngine` / `calmAudio`) s prostorovým dozvukem, ambientním padem a křišťálovými tóny. |
| `src/components/SacredGeometryBackdrop.tsx` | Živé pomalu plynoucí barevné tvary, posvátná geometrie s trojúhelníky, světelnými uzly, hvězdným prachem a lomovými oblouky pod matným tmavým sklem. |
| `src/components/MandalaStage.tsx` | Otevřená bezrámečková mandala bez kruhového ohraničení, vznášející se jako světlo pod sklem. |
| `src/components/NumberAnnouncement.tsx` | Plovoucí číslo v barvě aktuálního kroku, které při přechodu jemně přiletí a odletí. |
| `src/components/MusicalKeysBar.tsx` | Pět průhledných osmiúhelníkových tlačítek zasazených do prohlubní ve skle (`.oct-well`), které se při stisku i melodii fyzicky zamačkávají dovnitř. |
| `src/components/PWAInstallButton.tsx` | Skleněné tlačítko pro instalaci PWA v hlavičce (automaticky se skryje v `standalone` režimu, pro iOS zobrazí návod v češtině/angličtině). |
| `src/components/ExitOverlay.tsx` | Klidná skleněná obrazovka s možností návratu, pokud prohlížeč zablokuje `window.close()`. |
| `src/components/HeaderBar.tsx` | Horní lišta z tmavého tekutého skla (název, instalace PWA, hudba, `CS / EN` — bez tlačítek karet). |
| `src/components/StepMenuGrid.tsx` | Úsporné menu bez rámečku: krátká věta, zapuštěné osmiúhelníky a dvě tlačítka `Začít` a `Ukončit`. |
| `src/components/StepPracticeView.tsx` | Krok s číslem přímo ve větě, skleněnými osmiúhelníky a `Zpět` / `Další`. |
| `src/components/CompletionView.tsx` | Závěrečná obrazovka s klidnou větou, ukázkovou melodií na osmiúhelnících a dvěma tlačítky `Znovu` a `Ukončit`. |
| `src/components/PipapFooter.tsx` | Bezrámečkový neonový animovaný odkaz `PIPAP : DEV` směřující na Facebook (`pipap.tvorba`). |

## Hlavní proměnné (`src/App.tsx`)

- `locale` (`'cs' | 'en'`) — aktuální jazyk uložený v `localStorage`.
- `view` (`'menu' | 'step' | 'complete'`) — aktivní obrazovka.
- `stepIndex` (`0–4`) — index kroku (`0` = 5 Vidím … `4` = 1 Chutnám).
- `activePalette` (`StepPalette`) — odstíny aktuálního kroku aplikované přes `useLayoutEffect`.
- `musicEnabled` (`boolean`) — stav automaticky spuštěné / vypnuté ambientní hudby.
- `melodyNoteId` (`GroundingStepConfig['id'] | null`) — aktuálně rozsvícené tlačítko při závěrečné melodii.
- `ripple` (`RippleSignal | null`) — barevná vlna ozvěny uvnitř mandaly po stisku tlačítka.
- `glide` (`GlideState | null`) — plovoucí číslo při přechodu kroku.
- `exitRequested` (`boolean`) — zobrazí `ExitOverlay`, pokud prohlížeč nenechá kartu zavřít přes `window.close()`.

## Nasazení na GitHub Pages (NEMĚNIT bez důvodu)

Veřejná adresa: **https://314pap.github.io/uzemneni-54321/**

Aby budoucí úpravy a push z AI Studio nerozbily nasazení, dodržuj tyto pevné zásady:

1. **`vite.config.ts` — `base` pro build:** ponechat `basePath = command === 'serve' ? '/' : '/uzemneni-54321/'` jak pro Vite `base`, tak pro `VitePWA` (`base`, `id`, `start_url`, `scope`, `navigateFallback`). Bez prefixu `/uzemneni-54321/` se na GitHub Pages nenačtou JS/CSS soubory ani PWA manifest a zobrazí se bílá stránka.
2. **`.github/workflows/deploy.yml` — automatický build a deploy:** neměnit ani nemazat bez důvodu. Workflow při každém pushi do větve `main` spustí `npm install`, `npm run build`, vytvoří `dist/.nojekyll` a nasadí složku `dist` na GitHub Pages. Používá `npm install` (nikoli `npm ci`, protože v repozitáři není `package-lock.json`).
3. **`package.json` — kompatibilita `esbuild`, `vite@8` a `vite-plugin-pwa@2`:** držet `esbuild` na `^0.27.0` (vyžaduje `vite@8` jako peerOptional `^0.27.0 || ^0.28.0` i `tsx@4.21.0` jako `~0.27.0`), aby `npm install` v CI prošel čistě bez `--force` a bez `--legacy-peer-deps`.
4. **Cesty k souborům:** nevkládat pevné kořenové cesty `/assets/...` ani `/src/...` — veškeré assety importovat přes ES moduly nebo v `index.html` přes `%BASE_URL%`; ikony v PWA manifestu zapisovat relativně (`pwa-192x192.png`, `pwa-512x512.png`, `pwa-maskable-512x512.png`).
5. **Nastavení na GitHubu (jednorázově):** v repozitáři nastavit **Settings → Pages → Build and deployment → Source: GitHub Actions**.
