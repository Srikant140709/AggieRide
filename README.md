# AggieRide

AggieRide is an independent, noncommercial educational demo of how Texas A&M students could find and share carpools from College Station. It uses fictional rides, drivers, and reviews to show the flow from searching for a trip to requesting a seat.

## What you can try

| Screen | What it does |
| --- | --- |
| **Find a Ride** | Browse sample trips to Houston, Dallas, and Austin. Filter by pickup, destination, exact travel date, earliest departure time, and passenger count. Use **View ride** to see the vehicle, driver bio, sample ratings and reviews, and estimated expense share. |
| **Ride map** | See pickup and destination markers for the current results. **Preview route** draws a straight line between city centers. **Measure distance** reports the straight-line distance in miles and kilometers between two selected points. |
| **Offer a Ride** | Enter the cities, date, time, seats, vehicle, and estimated expense share for a fictional offer. The offer appears under **My Trips**. |
| **My Trips** | Review offers you entered and demo seat requests you made. |
| **Messages** | Open a thread with a sample driver, see a scripted greeting, and try composing a message. |
| **Profile** | View the sample profile used when offering a ride. |

Offers, requests, and messages live in the open page and reset when it reloads. Offers stay in **My Trips**, while search and the map use the bundled sample rides. Requests and messages are simulated. Expense shares are estimates, and any reimbursement would happen outside AggieRide.

## Run locally

Use Node.js 20.9 or newer with npm. From the directory containing `package.json`:

```sh
npm ci
npm run dev -- --hostname 127.0.0.1
```

Open [http://127.0.0.1:3000](http://127.0.0.1:3000). The map needs a WebGL-capable browser and internet access to OpenFreeMap. If the basemap fails, the ride list remains usable and the map offers a retry.

To check the production build:

```sh
npm run lint
npm run build
npx tsc --noEmit --incremental false
npm run start -- --hostname 127.0.0.1
```

Run `npm audit` to check the lockfile against current npm advisories.

## How the project is organized

AggieRide uses Next.js App Router, React, and TypeScript. Next.js prerenders the homepage, and React runs search and demo interactions in the browser. Tailwind CSS styles the interface, Lucide React provides icons, and MapLibre GL JS renders the OpenFreeMap Liberty basemap in a separate worker.

| Path | Responsibility |
| --- | --- |
| `app/page.tsx`, `app/layout.tsx`, `app/globals.css` | Homepage, metadata, and shared responsive styles. |
| `app/rides/ride-app.tsx`, `app/rides/navigation.tsx` | Screen navigation, filter state, ride selection, and in-memory offers, requests, and conversations. |
| `app/rides/demo.ts`, `app/rides/types.ts` | Fictional ride and driver data, filtering, date and time formatting, and shared types. Edit `demo.ts` to refresh the fixed sample trip dates. |
| `app/rides/search.tsx`, `ride-card.tsx`, `details.tsx` | Search form, result cards, and ride details dialog. |
| `app/rides/offer.tsx`, `chat.tsx` | Offer entry and the simulated messaging interface. |
| `app/rides/map.tsx` | Map worker, ride markers, route previews, distance measurement, and recovery from map load failures. |
| `next.config.ts` | Security response headers, map resource allowlist, and build configuration. |

## Data and privacy

Local setup requires no environment file or API key. The demo has no accounts, database, API routes, or payment processing. The browser requests public map resources from OpenFreeMap. Ride form data and messages stay in React state. The site's permissions policy disables camera, microphone, and geolocation access.

## Local load test

The production build was tested on one Windows PC with each group of visitors starting together. First visits fetched the homepage and 10 directly referenced JavaScript and CSS assets. Returning visits reused those assets and revalidated the homepage. The timings measure HTTP completion and exclude browser rendering, map requests, and CDN latency.

| Local server processes | Simulated visitors | First-visit p95 | Returning-visit p95 | Failed visits |
| --- | ---: | ---: | ---: | ---: |
| 1 | 10 | 437 ms | 20 ms | 0 |
| 1 | 100 | 1.37 s | 231 ms | 0 |
| 1 | 1,000 | 11.33 s | 1.44 s | 0 |
| 2 | 1,000 | 16.41 s | 1.36 s | 0 |

At 1,000 first visits, the app served 11,000 requests and approximately 210 MB of response bodies. Versioned assets advertise a one-year immutable cache lifetime. The homepage advertises shared caching and sends an ETag. Every returning homepage request in the test received HTTP 304. Splitting traffic across two processes on the same PC increased first-visit latency in this run.

Hosted capacity remains unverified. Staging checks should measure p95, errors, CDN cache hits, and hosting limits. Map readiness can be checked separately with a small browser sample to limit traffic to OpenFreeMap.

## Possible next steps

Add precise meeting points, consider place lookup and driving directions if a mapping service is approved, and explore persistent offers, requests, and messages if a backend is approved.
