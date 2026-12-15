import type { NightSkyHandle } from "./night-sky";

const isNight = () => document.documentElement.dataset.theme === "dark";

/**
 * Runs the night sky behind the hero while the page is in night mode. The shader module (and vgpu)
 * only loads the first time night is shown, so day visitors never download it.
 */
export function mountHeroSky() {
  const region = document.querySelector<HTMLElement>("[data-sky-region]");
  const sky = region?.querySelector<HTMLElement>(".sky");
  const canvas = region?.querySelector<HTMLCanvasElement>("[data-night-sky]");
  if (!region || !sky || !canvas) return;

  let handle: NightSkyHandle | undefined;
  let starting: Promise<void> | undefined;

  const start = () => {
    starting ??= (async () => {
      const { startNightSky } = await import("./night-sky");
      // A plain night sky: no Polaris mark and no halo. The anchor sits off-canvas so the star
      // field has no gap where the mark used to be.
      handle = await startNightSky(canvas, {
        polaris: [-1, -1],
        showPolaris: false,
        halo: false,
        onFallback: () => sky.setAttribute("data-fallback", ""),
      });
      handle.setPaused(!isNight());
    })().catch(() => sky.setAttribute("data-fallback", ""));
    return starting;
  };

  if (isNight()) start();
  document.addEventListener("themechange", () => {
    if (isNight()) {
      // The canvas was display:none; give layout a frame before the surface measures it.
      requestAnimationFrame(() => {
        if (handle) handle.setPaused(false);
        else start();
      });
    } else handle?.setPaused(true);
  });
}
