import { describe, expect, it } from "vitest";
import {
  MOTION_QUERY,
  REDUCED_MOTION_QUERY,
  SNAP_DELAY,
  SNAP_DURATION,
  SNAP_EASE,
  SNAP_EPS,
  SCROLL_SCRUB,
  headerHeight,
} from "@/components/motion-config";

describe("motion-config (contrato de movimiento)", () => {
  it("la query de motion exige desktop y sin reduced motion", () => {
    expect(MOTION_QUERY).toContain("min-width: 721px");
    expect(MOTION_QUERY).toContain("prefers-reduced-motion: no-preference");
    expect(REDUCED_MOTION_QUERY).toBe("(prefers-reduced-motion: reduce)");
  });

  it("snap: delay, duración, easing y tolerancia acordados (P17)", () => {
    expect(SNAP_DELAY).toBe(0.1);
    expect(SNAP_DURATION).toEqual({ min: 0.25, max: 0.4 });
    expect(SNAP_EASE).toBe("power1.inOut");
    expect(SNAP_EPS).toBe(0.002);
    expect(SCROLL_SCRUB).toBe(0.35);
  });

  it("headerHeight sin window cae al fallback del diseño (76px)", () => {
    expect(headerHeight()).toBe(76);
  });
});
