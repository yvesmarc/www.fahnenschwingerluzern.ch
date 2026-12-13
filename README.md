# Homepage Fahnenschwinger-Vereinigung Luzern und Umgebung

Statische Homepage (Eleventy) mit Dashboard (Decap CMS) unter `/admin/`.

## Inhalte bearbeiten
- **Dashboard:** `https://www.fahnenschwingerluzern.ch/admin/` (nach dem Veröffentlichen)
- Seiten-Texte: `src/*.md`
- Programm: `src/_data/termine.json`
- Mitglieder & Vorstand: `src/_data/mitglieder.json`
- Kontakt: `src/_data/kontakt.json`
- News: `src/news/*.md` (ein Beitrag pro Datei)
- Fotoalben: `src/fotos/*.md`, Fotos in `src/assets/img/alben/<album>/`
- Videos, Links, Radio/TV/Zeitung: `src/_data/videos.json`, `links.json`, `zeitungsartikel.json`
- Titel, Logo, Menü, Musik: `src/_data/site.json`
- Hochgeladene Bilder/Dateien: `src/assets/uploads/`

## Lokal starten
```
npm install
npm start          # Homepage auf http://localhost:8080
npm run cms        # zusätzlich: Dashboard lokal unter http://localhost:8080/admin/
```

## Veröffentlichung
- Hosting: Netlify (Projekt `www-fahnenschwingerluzern-ch`), baut bei jedem Push auf `main` neu.
- Domain: fahnenschwingerluzern.ch (registriert bei Swizzonic, Nameserver bei Netlify DNS).
- Dashboard-Anmeldung: GitHub-OAuth-App „Fahnenschwinger Dashboard“, in Netlify unter Security › OAuth hinterlegt.
- Kontaktformular: Netlify Forms (Formular `kontakt`).
