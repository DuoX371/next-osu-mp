# osu! Multiplayer Lobby Finder

Find old osu! multiplayer matches and mp links from roughly the last six months: **https://osump.reisal.in**

- Search by username, player ID, lobby title, or up to five beatmap IDs.
- See who played in each lobby.
- Open the match history page on osu!.
- Share a search by its URL, for example [lobbies starting with "OWC"](https://osump.reisal.in/?title=OWC).

Usernames and titles match from the beginning. Matches with more than 50 maps are not stored.

This repository is the website, built with [Next.js](https://nextjs.org). It reads from a separate GraphQL API.

## Getting Started

Set the API addresses in `.env`:

```env
NEXT_PUBLIC_API_URL=https://api.example.com
NEXT_PUBLIC_WS_URL=wss://api.example.com
```

`NEXT_PUBLIC_GA_ID` sets the Google Analytics ID.

```bash
npm install
npm run dev
```

Open [http://localhost:3001](http://localhost:3001).

## Domains

Set `SITE_ORIGINS` to a comma-separated list of the public origins served by this deployment, for example:

```env
SITE_ORIGINS=https://osump.chooh.moe,https://example.com
```

The request host selects the origin used in the sitemap, robots file, canonical URLs, and social metadata. Requests for unlisted hosts use the first origin. If unset, the site uses `https://osump.chooh.moe`. Configure the variable at runtime for the server; Docker deployments can pass it to the container. Each domain also needs its own DNS and proxy routing to this app.
