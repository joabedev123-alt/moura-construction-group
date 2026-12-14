const motions: Record<string, string> = {
  "/work/modern-crown-room.jpg": "motion-zoom",
  "/work/modern-crown-corner.jpg": "motion-sheen",
  "/work/modern-doors.jpg": "motion-float",
  "/work/modern-wainscot.jpg": "motion-pan",
  "/work/modern-baseboard.jpg": "motion-sheen",
  "/work/modern-accent.jpg": "motion-glow",
  "/work/modern-porch.jpg": "motion-pan",
  "/work/modern-fireplace.jpg": "motion-zoom",
  "/work/modern-window.jpg": "motion-float",
};

export function motionClass(src: string) {
  return motions[src] ?? "";
}
