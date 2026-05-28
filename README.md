# Yasko Live-Show Landing

Static landing page for **AI-Live-Show with Влад Ясько · 05.06.2026 · 18:00 Kyiv**.

🌐 Live: **https://yasko-liveshow.vercel.app**
📅 Calendar page: **https://yasko-liveshow.vercel.app/calendar**

## Структура

```
.
├── index.html          # головна сторінка лендингу
├── styles.css          # повна Yasko design system (warm coffee + yellow accent)
├── main.js             # countdown, scroll-reveal, mobile sticky CTA
├── vercel.json         # deploy config (cleanUrls, cache headers)
├── assets/             # фото + бонус-картинки
│   ├── hero-bonus.png       # фото Влада на 1 екрані
│   ├── author-portrait.png  # фото Влада в author-секції
│   └── viral-content.png    # bonus thumbnail
└── calendar/
    └── index.html      # окрема сторінка "Додати в календар" (Google/Apple/Outlook/Yahoo)
```

## Стек

- Vanilla HTML + CSS + JS (без build-step)
- Google Fonts: Unbounded · IBM Plex Sans · JetBrains Mono
- CTA → Telegram bot deep-link: `t.me/yasko_aimarketolog_bot?start=...`

## Дизайн-система (короткий cheatsheet)

| Token | Value |
|---|---|
| Background | `#0a0504` (warm coffee black) |
| Foreground | `#f9f3e8` (cream) |
| Accent | `#fdd506` (electric yellow) |
| Alert | `#c6000c` |
| Display font | Unbounded 700 |
| Body font | IBM Plex Sans 400-700 |
| Mono | JetBrains Mono |
| Border-radius | `0` (brutalist; виняток — pill CTA з `rounded-full`) |

Повну дизайн-систему дивись у `.claude/skills/yasko-landing-design/` основного workspace.

## Як редеплоїти

### Vercel (як зараз)
```bash
vercel --name yasko-liveshow-29may --prod --yes
```

### GitHub Pages
1. Settings → Pages → Source = `main` branch, root folder
2. Або через Actions деплой `actions/deploy-pages@v4`

### Netlify
- Drag-n-drop усю папку у netlify.com
- Або connect repo → нічого не build'ити, root = `.`

### Cloudflare Pages
- Connect Git repo, build command = (пусто), output dir = `.`

## Як змінити дату/час
1. `main.js` → `CONFIG.EVENT_DATE_UTC`
2. `index.html` → пошук `05.06` → замінити
3. `calendar/index.html` → пошук `05.06` → замінити

## Як змінити Telegram URL
1. `main.js` → `CONFIG.TELEGRAM_URL`
2. `index.html` → пошук `t.me/yasko_aimarketolog_bot` → replace_all
3. Cache buster `?v=...` бамп → деплой

## Cache busters

CSS і JS у HTML мають `?v=YYYYMMDDx` параметри — інкрементуй літеру при кожному релізі, щоб обійти browser cache.

```html
<link rel="stylesheet" href="styles.css?v=20260527o">
<script src="main.js?v=20260527o"></script>
```
