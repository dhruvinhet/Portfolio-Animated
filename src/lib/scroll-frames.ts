// A single browser-side loader shared by the intro and the canvas.
export const frameCount = 60;
const concurrency = 5;
const introFrames = 8;
const frames: (HTMLImageElement | undefined)[] = Array(frameCount);
const listeners = new Set<() => void>();
let next = 0;
let pending = 0;
let introSettled = 0;

function pump() {
  while (listeners.size && pending < concurrency && next < frameCount) {
    const index = next++;
    const img = new Image();
    pending++;
    const finish = (loaded: boolean) => {
      if (loaded) frames[index] = img;
      if (index < introFrames) introSettled++;
      pending--;
      listeners.forEach((fn) => fn());
      pump();
    };
    img.onload = () => finish(true);
    img.onerror = () => finish(false);
    img.fetchPriority = index === 0 ? "high" : index < introFrames ? "auto" : "low";
    img.src = `/sequence/optimized/frame_${String(index).padStart(2, "0")}.webp`;
  }
}

export function subscribeFrames(listener: () => void) {
  listeners.add(listener);
  listener();
  pump();
  return () => { listeners.delete(listener); };
}

export function getFrame(index: number) {
  return frames[index];
}

export function getIntroProgress() {
  return Math.round(introSettled / introFrames * 100);
}
