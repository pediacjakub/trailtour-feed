# Trailtour Feed

Jednoduchý feed behov z Trailtour 2026 SK, automaticky aktualizovaný cez Vercel.

## Štruktúra projektu

```
trailtour-app/
├── api/
│   └── data.js       ← serverless funkcia (sťahuje data z trailtour.run)
├── index.html         ← frontend (dashboard)
├── vercel.json        ← konfig (cron job každé 2 hodiny)
└── README.md
```

## Deployment na Vercel

1. Vytvor nový repozitár na GitHub (napr. `trailtour-feed`)
2. Nahraj do neho tieto súbory
3. Na vercel.com: **Add New Project** → vyber GitHub repozitár
4. Klikni **Deploy** — hotovo!

Vercel automaticky:
- nasadí `api/data.js` ako serverless endpoint na `/api/data`
- bude volať `/api/data` každé 2 hodiny (cron job)
- `index.html` bude dostupný na tvojej Vercel URL

## Manuálny refresh

Kedykoľvek otvoríš stránku a klikneš **↻ Refresh**, stiahnu sa čerstvé dáta.
