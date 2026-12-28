# AURAL

Klidná relaxační webová aplikace **AURAL** pro ztišení mysli a smyslů v češtině a angličtině (`CS / EN`). Využívá jednotnou skleněnou desku, průhledné skleněné kostky s neonovým okrajem, světelnou mandalu nad dvouvrstvou posvátnou geometrií a jemné ambientní tóny přes Web Audio.

- **Produkční adresa (GitHub Pages):** https://314pap.github.io/uzemneni-54321/
- **Mapa souborů a proměnných:** [`MAPA.md`](./MAPA.md)

## Lokální spuštění a build

```bash
npm install
npm run dev      # vývojový server na portu 3000
npm run lint     # kontrola typů (tsc --noEmit)
npm run build    # produkční build do složky dist/
```

## Nasazení na GitHub Pages — důležitá pravidla

Aplikace se nasazuje automaticky přes **GitHub Actions** při každém pushi do větve `main`. Aby budoucí úpravy a pushování z AI Studio nasazení nerozbily, **neměň bez důvodu** následující soubory a nastavení:

1. **Vite `base` ve [`vite.config.ts`](./vite.config.ts)**
   - Musí zůstat nastaveno `basePath = command === 'serve' ? '/' : '/uzemneni-54321/'` jak pro Vite `base`, tak pro `VitePWA` (`base`, `id`, `start_url`, `scope`, `navigateFallback`).
   - V lokálním režimu (`npm run dev`) běží aplikace na `/`, při produkčním buildu (`npm run build`) se všechny cesty včetně PWA manifestu a ikon správně přepíší na `/uzemneni-54321/...`.
   - Odstranění prefixu `/uzemneni-54321/` způsobí na GitHub Pages **bílou obrazovku** (chyby 404 na JS/CSS/manifest).

2. **Workflow [`.github/workflows/deploy.yml`](./.github/workflows/deploy.yml)**
   - Spouští se při pushi do větve `main` (a ručně přes `workflow_dispatch`).
   - Provádí `npm install` (nikoli `npm ci`, protože v projektu není `package-lock.json`), `npm run build`, vytvoří `dist/.nojekyll` a nasadí složku `dist` na GitHub Pages.
   - Nemazat ani nepřepisovat bez vážného důvodu.

3. **Závislosti v [`package.json`](./package.json) (`esbuild`, `vite@8`, `vite-plugin-pwa@2`)**
   - Ponechat `"esbuild": "^0.27.0"` v `devDependencies`. Verze `vite@8` vyžaduje peerOptional `esbuild` `^0.27.0 || ^0.28.0` a `tsx@4.21.0` vyžaduje `~0.27.0`; díky tomu `npm install` v CI projde čistě bez `--force` a bez `--legacy-peer-deps`.

4. **Nastavení repozitáře na GitHubu**
   - **Settings → Pages → Build and deployment → Source:** musí být vybráno **GitHub Actions**.

5. **Nové assety a úpravy z AI Studio**
   - Nepoužívat napevno zapsané kořenové cesty jako `/obrazek.png` nebo `/assets/...`. Obrázky a soubory importovat přímo v kódu (ES `import`), v `index.html` používat `%BASE_URL%` a v PWA manifestu relativní cesty (`pwa-192x192.png`, `pwa-512x512.png`, `pwa-maskable-512x512.png`).
   - Před pushnutím větší úpravy stačí ověřit `npm run build` a zkontrolovat, že `dist/index.html` obsahuje odkazy začínající `/uzemneni-54321/`.
   - Dodržovat pravidlo projektu: každý zdrojový soubor maximálně **420 řádků** a udržovat aktualizovanou [`MAPA.md`](./MAPA.md).

## Rychlý postup při problému s nasazením

- **Bílá stránka na GitHub Pages:** zkontroluj `base` ve `vite.config.ts` a že `dist/index.html` odkazuje na `/uzemneni-54321/assets/...`.
- **Chyba `ERESOLVE` na `esbuild` při `npm install`:** ujisti se, že `package.json` drží `"esbuild": "^0.27.0"` (nikoli `^0.25.0`), aby vyhovoval `vite@8` i `tsx@4.21.0`.
- **Workflow selže při instalaci:** ujisti se, že v `.github/workflows/deploy.yml` zůstává `npm install` (nebo pokud se přidá `package-lock.json`, lze použít `npm ci`).
- **Stránka se po pushi neaktualizuje:** zkontroluj záložku **Actions** v repozitáři a nastavení **Settings → Pages → Source: GitHub Actions**.
