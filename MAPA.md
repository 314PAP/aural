# MAPA.md — AURAL

Přehled všech souborů, komponent, tříd a hlavních proměnných aplikace **AURAL**. Každý zdrojový soubor dodržuje limit maximálně 420 řádků.

## Soubory a moduly

| Soubor | Role |
| --- | --- |
| `index.html` | HTML kostra (`lang="cs"`, `viewport-fit=cover`, titulek `AURAL`), PWA/iOS meta tagy, SVG favicona (`%BASE_URL%favicon.svg`) a PNG `apple-touch-icon.png` (`%BASE_URL%apple-touch-icon.png`). |
| `public/favicon.svg` | Pětibarevná mandalová favicona AURAL bez bílých ploch (azurová, smaragdová, fialová, jantarová, růžová). |
| `public/pwa-192x192.png` | PWA ikona AURAL s pětibarevnou mandalou 192×192 (`purpose: any`). |
| `public/pwa-512x512.png` | PWA ikona AURAL s pětibarevnou mandalou 512×512 (`purpose: any`). |
| `public/pwa-maskable-512x512.png` | Maskable ikona AURAL 512×512 s bezpečnou zónou pro ořez na Androidu. |
| `public/apple-touch-icon.png` | Ikona AURAL 180×180 PNG pro iOS Safari (přidání na plochu). |
| `metadata.json` | Název a popis aplikace pro AI Studio. |
| `README.md` | Návod ke spuštění a bezpečnému nasazení na GitHub Pages (pravidla pro úpravy v AI Studio). |
| `vite.config.ts` | Konfigurace Vite s `base: '/aural/'` pro produkční build na GitHub Pages (a `/` při lokálním dev serveru) + `vite-plugin-pwa` (`registerType: 'prompt'`, manifest, ikony, Workbox offline cache s vyloučením `assets/aistudio`). |
| `.github/workflows/deploy.yml` | GitHub Actions workflow pro automatický build (`dist`) a nasazení na GitHub Pages při každém pushi do `main`. |
| `src/index.css` | Tailwind v4, import `src/styles/glassControls.css`, jednolitá souvislá skleněná deska s projekcí barev mandaly a pozadí (`.under-glass-pane`, `.over-glass-glaze`), dvouvrstvá protiběžná rotace posvátné geometrie (`.sacred-orbit-slow`, `.sacred-orbit-counter`), plynoucí barevné tvary (`.aurora-blob-*`), modální sklo (`.glass-sheet-dialog`), bezrámečkový neonový odkaz (`.pipap-dev-neon`, `.footer-sub-link`), responzivní rozvržení pro výšku i šířku (`.stage-layout`, `.stage-controls`, `.mandala-frame`), typografie `clamp()`, bezpečná zóna notch (`.safe-shell`). |
| `src/styles/glassControls.css` | Skleněné kostky přímo v desce (`.glass-cube-btn`, `.glass-cube-primary`, `.glass-cube-key`, `.glass-cube-header`, `.glass-cube-action`) — poměrové rozměry pro mobil, tablet i počítač bez pevných pixelů, hranaté se zaoblenými rohy, průhledné, vnitřní barevná záře, neonový okraj, zamačknutí dovnitř a návrat (`glass-cube-rebound`). |
| `src/main.tsx` | Vstupní bod React aplikace. |
| `src/App.tsx` | Hlavní orchestrátor stavů, synchronizace palety přes `useLayoutEffect`, automatické spuštění hudby po prvním klepnutí, ukázková melodie na konci, akce `Ukončit` (`window.close()` + `ExitOverlay`), responzivní kontejner `.stage-layout`, jednolitá skleněná vrstva `.under-glass-pane` / `.over-glass-glaze` a klávesové zkratky (`1–5`, šipky, `Escape`). |
| `src/hooks/usePWAInstall.ts` | Hook pro instalaci PWA (`beforeinstallprompt`, `appinstalled`, detekce `standalone` a iOS Safari). |
| `src/hooks/useAppUpdates.ts` | Hook pro registraci Service Workeru (`virtual:pwa-register/react`), detekci nové verze (`needRefresh`), kontrolu při návratu do okna a ruční kontrolu aktualizací. |
| `src/hooks/usePressPulse.ts` | Taktilní zpětná vazba tlačítek (`pressedKey`, `triggerPress`) pro zamačknutí dovnitř do skla a návrat. |
| `src/data/groundingTypes.ts` | TypeScript typy včetně rozšířené `MandalaConfig` (`accentAltRgb`, `deepRgb`) a `UiCopy` pro `Ukončit`, instalaci PWA, rozcestník a aktualizace. |
| `src/data/groundingSteps.ts` | Syté víceodstínové palety bez bílé pro všechny kroky (`MENU_PALETTE`, `COMPLETE_PALETTE`, `GROUNDING_STEPS`), parametry mandaly, pentatonické tóny a texty CS/EN. |
| `src/data/releaseNotes.ts` | Aktuální verze aplikace (`APP_VERSION`) a dvojjazyčný seznam aktualizací (`APP_RELEASES`) v češtině i angličtině. |
| `src/utils/groundingLogic.ts` | Čistá logika navigace, interpolace mandaly, plynulý kubický přechod (`computeSmoothBlend`), časování závěrečné melodie (`getCompletionMelodySchedule`), URL parametrů a ukládání jazyka. |
| `src/utils/groundingLogic.test.ts` | Jednotkové testy čisté logiky včetně `computeSmoothBlend`, palet bez bílé a závěrečné melodie (`node:test`). |
| `src/utils/ambientFieldRenderer.ts` | Celoplošné světelné projekce, svatý prstenec světla, klidné světelné vlny, smítka se stopou a ozvěny šířící se z mandaly po celé ploše obrazovky. |
| `src/utils/mandalaRenderer.ts` | Sytá víceodstínová mandala s hladkým prolnutím mezi kroky (`drawPetalSet` crossfade), vnitřní krystalovou mřížkou a vícevrstvým jádrem bez bílých ploch. |
| `src/utils/ambientAudio.ts` | Web Audio syntezátor (`CalmAudioEngine` / `calmAudio`) s prostorovým dozvukem, ambientním padem a křišťálovými tóny. |
| `src/components/SacredGeometryBackdrop.tsx` | Živé barevné tvary a dvouvrstvá protiběžná svítící posvátná geometrie s průsečíkovými uzly, hvězdným prachem a lomovými oblouky. |
| `src/components/MandalaStage.tsx` | Celoplošné plátno za sklem kombinující celoplošné animace okolo mandaly, hladký přechod tvarů a vycentrovanou dotykovou plochu mandaly. |
| `src/components/NumberAnnouncement.tsx` | Plovoucí číslo v barvě aktuálního kroku, které při přechodu jemně přiletí a odletí. |
| `src/components/MusicalKeysBar.tsx` | Pět průhledných skleněných kostek se zaoblenými rohy přímo v desce (`.glass-cube-key`), s vnitřním krystalovým rytím, barevnou září, neonovým okrajem a zamačknutím dovnitř. |
| `src/components/PWAInstallButton.tsx` | Skleněné tlačítko (kostka) instalace PWA v horní liště bez obalového rámečku (v `standalone` se skryje, na iOS otevře návod). |
| `src/components/PWAUpdatePrompt.tsx` | Klidná skleněná nabídka v dolní části obrazovky při detekci nové verze Service Workeru (`Aktualizovat` / `Později`). |
| `src/components/UpdatesModal.tsx` | Skleněné dialogové okno verze, kontroly aktualizací a přehledu novinek (`APP_RELEASES`) v češtině i angličtině. |
| `src/components/ExitOverlay.tsx` | Klidná skleněná obrazovka se skleněnou kostkou návratu, pokud prohlížeč zablokuje `window.close()`. |
| `src/components/HeaderBar.tsx` | Bezrámečková horní lišta s větším ozdobným pětibarevným logem `AURAL` (`Cinzel Decorative`) vlevo nahoře a skleněnými kostkami pro PWA, hudbu a přepínač `CS / EN` vpravo. |
| `src/components/StepMenuGrid.tsx` | Úvodní obrazovka přímo pod sklem bez rámečků navíc, s pěti hudebními kostkami a kostkami `Začít` / `Ukončit`. |
| `src/components/StepPracticeView.tsx` | Krok s číslem ve větě, pěti hudebními kostkami a skleněnými kostkami `Zpět` / `Další` / `Dokončit` přímo na skle bez obalového rámečku. |
| `src/components/CompletionView.tsx` | Závěrečná obrazovka s melodií na hudebních kostkách a skleněnými kostkami `Znovu` / `Ukončit` přímo na desce. |
| `src/components/PipapFooter.tsx` | Bezrámečkový neonový odkaz `PIPAP : DEV` (Facebook `pipap.tvorba`), odkaz na rozcestník (`https://314pap.github.io/pipap-tvorba/`) a tlačítko verze / novinek (`UpdatesModal` + `PWAUpdatePrompt`). |

## Hlavní proměnné (`src/App.tsx`)

- `locale` (`'cs' | 'en'`) — aktuální jazyk uložený v `localStorage`.
- `view` (`'menu' | 'step' | 'complete'`) — aktivní obrazovka.
- `stepIndex` (`0–4`) — index kroku (`0` = 5 Vidím … `4` = 1 Chutnám).
- `activePalette` (`StepPalette`) — odstíny aktuálního kroku aplikované přes `useLayoutEffect`.
- `musicEnabled` (`boolean`) — stav automaticky spuštěné / vypnuté ambientní hudby.
- `melodyNoteId` (`GroundingStepConfig['id'] | null`) — aktuálně rozsvícené tlačítko při závěrečné melodii.
- `ripple` (`RippleSignal | null`) — barevná vlna ozvěny šířící se po celé ploše ze středu mandaly.
- `glide` (`GlideState | null`) — plovoucí číslo při přechodu kroku.
- `exitRequested` (`boolean`) — zobrazí `ExitOverlay`, pokud prohlížeč zablokuje `window.close()`.

## Nasazení na GitHub Pages (NEMĚNIT bez důvodu)

Repozitář: **314PAP/aural**  
Veřejná adresa: **https://314pap.github.io/aural/**

Aby budoucí úpravy a push z AI Studio nerozbily nasazení, dodržuj tyto pevné zásady:

1. **`vite.config.ts` — `base` pro build:** ponechat `basePath = command === 'serve' ? '/' : '/aural/'` jak pro Vite `base`, tak pro `VitePWA` (`base`, `id`, `start_url`, `scope`, `navigateFallback`). Bez prefixu `/aural/` se na GitHub Pages nenačtou JS/CSS soubory ani PWA manifest a zobrazí se bílá stránka.
2. **`.github/workflows/deploy.yml` — automatický build a deploy:** neměnit ani nemazat bez důvodu. Workflow při každém pushi do větve `main` spustí `npm install`, `npm run build`, vytvoří `dist/.nojekyll` a nasadí složku `dist` na GitHub Pages. Používá `npm install` (nikoli `npm ci`, protože v repozitáři není `package-lock.json`).
3. **`package.json` — kompatibilita `esbuild`, `vite@8` a `vite-plugin-pwa@2`:** držet `esbuild` na `^0.27.0` (vyžaduje `vite@8` jako peerOptional `^0.27.0 || ^0.28.0` i `tsx@4.21.0` jako `~0.27.0`), aby `npm install` v CI prošel čistě bez `--force` a bez `--legacy-peer-deps`.
4. **Cesty k souborům:** nevkládat pevné kořenové cesty `/assets/...` ani `/src/...` — veškeré assety importovat přes ES moduly nebo v `index.html` přes `%BASE_URL%`; ikony v PWA manifestu zapisovat relativně (`pwa-192x192.png`, `pwa-512x512.png`, `pwa-maskable-512x512.png`).
5. **Nastavení na GitHubu (jednorázově):** v repozitáři nastavit **Settings → Pages → Build and deployment → Source: GitHub Actions**.
