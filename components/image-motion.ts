const motions: Record<string, string> = {
  "/work/crown-room.jpg": "motion-zoom",
  "/work/crown-detail.jpg": "motion-sheen",
  "/work/interior-door.jpg": "motion-float",
  "/work/baseboard-trim.jpg": "motion-pan",
  "/work/accent-wall.jpg": "motion-glow",
};

export function motionClass(src: string) {
  return motions[src] ?? "";
}
