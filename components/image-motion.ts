const motions: Record<string, string> = {
  "/work/crown-tray-room.jpg": "motion-zoom",
  "/work/crown-tray-corner.jpg": "motion-sheen",
  "/work/entry-doors.jpg": "motion-float",
  "/work/wainscot-detail.jpg": "motion-pan",
  "/work/baseboard-arch.jpg": "motion-sheen",
  "/work/media-wall.jpg": "motion-glow",
  "/work/ceiling-porch.jpg": "motion-pan",
  "/work/fireplace-after.jpg": "motion-zoom",
  "/work/window-trim.jpg": "motion-float",
};

export function motionClass(src: string) {
  return motions[src] ?? "";
}
