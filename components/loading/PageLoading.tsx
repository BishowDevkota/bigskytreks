/**
 * Loading screen shown while a route's server data is being fetched or
 * regenerated (ISR): the route loading.tsx files render it, and so does
 * NavigationLoader while a link click waits for the next page.
 *
 * A server component animated by CSS alone (the "LOADING SCREEN" block in
 * app/globals.css), so it moves while the page is still streaming, before any
 * JavaScript has loaded. Its colours follow the theme tokens.
 */
export function PageLoading() {
  return (
    <div className="relative isolate flex min-h-[60vh] w-full flex-1 flex-col items-center justify-center overflow-hidden px-5 py-16">
      <Backdrop />

      <div className="relative grid size-52 place-items-center">
        <div aria-hidden className="loader-glow absolute -inset-10 rounded-full" />
        <div aria-hidden className="loader-orbit absolute inset-0">
          <div className="loader-orbit-ring absolute inset-0 rounded-full" />
          <span className="loader-orbit-head absolute left-1/2 top-0 size-2 rounded-full bg-primary" />
        </div>
        <div className="loader-badge relative grid size-44 place-items-center rounded-full border border-border/70 bg-white">
          {/* The site logo (public/icon-512.png, trimmed and resized), kept
              local so it shows at once with no Cloudinary or database round
              trip. Its white ground sits on the white badge. */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/logo/big-sky-logo.png"
            alt="Big Sky Treks & Expeditions"
            width={320}
            height={266}
            fetchPriority="high"
            className="h-auto w-[7.5rem]"
          />
        </div>
      </div>

      <div className="mt-10 flex flex-col items-center text-center">
        <span className="font-display text-2xl tracking-tight text-foreground sm:text-[1.7rem]">
          Preparing your adventure
          <span aria-hidden className="loader-ellipsis">
            <span>.</span>
            <span>.</span>
            <span>.</span>
          </span>
        </span>
        <span className="mt-2 text-sm text-text-muted">The trail is loading — just a moment.</span>
        <div aria-hidden className="loader-bar relative mt-6 h-[3px] w-52 overflow-hidden rounded-full bg-primary/10" />
      </div>
    </div>
  );
}

/** A soft glow behind the badge and two faint mountain ridges along the bottom. */
function Backdrop() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
      <div className="loader-sky absolute inset-0" />
      <svg
        viewBox="0 0 1440 240"
        className="loader-ridges absolute bottom-0 left-1/2 h-auto w-[max(100%,960px)] -translate-x-1/2 text-primary"
        fill="currentColor"
      >
        <path
          opacity="0.06"
          d="M0 170 90 128 170 150 280 70 360 118 450 88 540 130 660 34 760 112 850 80 960 138 1080 58 1180 120 1280 92 1370 132 1440 110V240H0Z"
        />
        <path
          opacity="0.09"
          d="M0 200 120 160 230 190 340 145 470 185 600 150 720 192 860 152 990 196 1120 160 1250 188 1360 165 1440 180V240H0Z"
        />
      </svg>
    </div>
  );
}
