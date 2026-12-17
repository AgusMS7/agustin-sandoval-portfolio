// @vitest-environment jsdom
import { afterEach, describe, expect, it, vi } from "vitest";
import {
  beginInstantScroll,
  scrollToY,
  withInstantScroll,
} from "@/lib/scroll";

const root = document.documentElement;

afterEach(() => {
  root.style.scrollBehavior = "";
  vi.restoreAllMocks();
});

describe("withInstantScroll", () => {
  it("sets auto during fn and restores the previous behavior after", () => {
    root.style.scrollBehavior = "smooth";
    let during = "";
    const result = withInstantScroll(() => {
      during = root.style.scrollBehavior;
      return 42;
    });
    expect(result).toBe(42);
    expect(during).toBe("auto");
    expect(root.style.scrollBehavior).toBe("smooth");
  });

  it("restores even when fn throws", () => {
    root.style.scrollBehavior = "smooth";
    expect(() =>
      withInstantScroll(() => {
        throw new Error("boom");
      }),
    ).toThrow("boom");
    expect(root.style.scrollBehavior).toBe("smooth");
  });
});

describe("beginInstantScroll", () => {
  it("holds auto until restore is called, and restore is idempotent", () => {
    root.style.scrollBehavior = "smooth";
    const restore = beginInstantScroll();
    expect(root.style.scrollBehavior).toBe("auto");
    restore();
    expect(root.style.scrollBehavior).toBe("smooth");
    restore();
    expect(root.style.scrollBehavior).toBe("smooth");
  });
});

describe("scrollToY", () => {
  it("instant jump scrolls the window with behavior auto during the jump", () => {
    const scrollTo = vi.spyOn(window, "scrollTo").mockImplementation(() => {
      expect(root.style.scrollBehavior).toBe("auto");
    });
    scrollToY(480, { instant: true });
    expect(scrollTo).toHaveBeenCalledWith(0, 480);
    expect(root.style.scrollBehavior).toBe("");
  });

  it("non-instant jump does not touch scrollBehavior", () => {
    const scrollTo = vi.spyOn(window, "scrollTo").mockImplementation(() => {
      expect(root.style.scrollBehavior).not.toBe("auto");
    });
    scrollToY(120);
    expect(scrollTo).toHaveBeenCalledWith(0, 120);
  });

  it("with target and instant sets scrollTop directly", () => {
    const target = document.createElement("div");
    scrollToY(300, { instant: true, target });
    expect(target.scrollTop).toBe(300);
  });

  it("with target and no instant uses scrollTo", () => {
    const target = document.createElement("div");
    const elScrollTo = vi.fn();
    target.scrollTo = elScrollTo;
    scrollToY(300, { target });
    expect(elScrollTo).toHaveBeenCalledWith({ top: 300 });
  });
});
