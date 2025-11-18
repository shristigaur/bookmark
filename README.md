# Developer Resource Bookmark Manager

A minimal, fast React + Vite app to save, tag, search, and favorite developer resource bookmarks. Data is stored in your browser's localStorage.

## Features
- Add bookmarks with title, URL, description, and tags
- Quick search across title/url/description/tags
- Tag chips to filter by one or more tags
- Favorite toggle and "favorites only" filter
- Edit and delete bookmarks
- Local persistence via localStorage

## Quick start

Run the dev server:

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build && npm run preview
```

## Notes
- All data is stored under the key `dev-bookmarks:v1` in localStorage.
- No backend required. Feel free to wire one up later.
