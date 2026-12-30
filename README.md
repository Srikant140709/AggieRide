# AggieRide

A website that shows how Texas A&M students could find and share carpools from College Station. Browse rides to Houston, Dallas, and Austin, compare your options, and try messaging a driver before requesting a seat.

Coordinating a carpool can take a lot of back-and-forth. When does the driver leave? Are there enough seats? What might each person chip in? AggieRide puts those details in one place. It's an independent, noncommercial educational project with fictional drivers and trips.

## What it does

- **Find a ride.** Search by pickup city, destination, travel date, departure time, or passenger count. The destination shortcuts filter the ride list and map together.
- **Compare rides.** Each card shows the departure time, open seats, vehicle, driver rating, and estimated expense share. Open a ride to read the driver's bio and sample reviews.
- **Explore the map.** Pan and zoom around matching routes, or select **Preview route** to see an approximate line between two city centers. Use **Measure distance** to choose any two points and see the straight-line distance in miles and kilometers.
- **Offer a ride or request a seat.** Try posting a fictional trip or requesting a seat, then see it under **My Trips**.
- **Message a driver.** Try a one-to-one conversation before requesting a ride. Messages, offers, and requests stay in the open page and reset when you reload.

## Built with

- Next.js, React, and TypeScript
- Tailwind CSS and Lucide React
- MapLibre GL JS with OpenFreeMap's Liberty basemap

## Run it yourself

1. Open the AggieRide project folder in a terminal.
2. Install the dependencies and start the development server:

   ```sh
   npm ci
   npm run dev -- --hostname 127.0.0.1
   ```

3. Open http://127.0.0.1:3000.

The browser fetches the basemap from OpenFreeMap. Searching and measuring distance run in the browser. AggieRide blocks access to GPS, the camera, and the microphone.

## Challenges along the way

- Getting MapLibre's tile worker and canvas to render reliably in Next.js.
- Keeping the ride list, map markers, and selected route in sync as filters change.
- Making map load failures recoverable so the ride list stays usable.

## What's next

- Make it easier to select an exact meeting point on the map.
- Consider typed place lookup and driving distances if a mapping service is approved.
- Explore saving offers, requests, and messages if a backend is approved.

Registration, live ride arrangements, and public deployment are outside the current demo. Expense shares are estimates. Participants would arrange any future reimbursements independently, and AggieRide never receives, holds, or transfers funds.

## Run checks

```sh
npm run lint
npm run build
npx tsc --noEmit --incremental false
```

With permission to contact the npm registry, run `npm audit` to check for known dependency vulnerabilities.

## Local load test

The production build was tested on a single Windows PC. Each group of simulated visitors started together. A first visit fetched the homepage and 10 directly referenced JavaScript and CSS assets. A returning visit reused those assets and revalidated the homepage. The timings below measure HTTP completion and exclude browser rendering, map requests, and CDN latency.

| Local server processes | Simulated visitors | First-visit p95 | Returning-visit p95 | Failed visits |
| --- | ---: | ---: | ---: | ---: |
| 1 | 10 | 437 ms | 20 ms | 0 |
| 1 | 100 | 1.37 s | 231 ms | 0 |
| 1 | 1,000 | 11.33 s | 1.44 s | 0 |
| 2 | 1,000 | 16.41 s | 1.36 s | 0 |

At 1,000 first visits, the app served 11,000 requests and approximately 210 MB of response bodies. The homepage advertises shared caching and sends an ETag. Every returning homepage request received HTTP 304. Versioned assets advertise a one-year immutable cache lifetime. Splitting traffic across two processes on the same PC increased first-visit latency in this run.

The demo has no database, file uploads, or server-side jobs. Redis, worker queues, and database indexes are relevant if a future backend introduces shared queries, uploads, or persistent data.

Hosted capacity remains unverified. On an authorized staging deployment, repeat the 10-, 100-, and 1,000-visitor tests with empty and warm caches. Record p95 completion time, error rates, CDN cache hits, and hosting concurrency and bandwidth limits. Check map readiness separately with a small browser sample to limit traffic to OpenFreeMap.
