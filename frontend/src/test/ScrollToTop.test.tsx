import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { act, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { useRef } from "react";
import { ScrollToTop } from "@/components/ui";
import { renderWithProviders } from "./helpers";

let report: (isIntersecting: boolean) => void;

class FakeObserver {
  constructor(cb: IntersectionObserverCallback) {
    report = (isIntersecting) =>
      cb([{ isIntersecting } as IntersectionObserverEntry], this as never);
  }
  observe() {}
  disconnect() {}
}

function Page() {
  const ref = useRef<HTMLAnchorElement>(null);
  return (
    <>
      <a ref={ref} href="/trades">
        Back to trades
      </a>
      <ScrollToTop target={ref} />
    </>
  );
}

describe("ScrollToTop", () => {
  beforeEach(() => {
    vi.stubGlobal("IntersectionObserver", FakeObserver);
    vi.stubGlobal("matchMedia", () => ({ matches: false }));
    window.scrollTo = vi.fn();
  });
  afterEach(() => vi.unstubAllGlobals());

  it("appears only while the back link is out of view", () => {
    renderWithProviders(<Page />);
    expect(screen.queryByRole("link", { name: /top of page/i })).toBeNull();

    act(() => report(false));
    expect(screen.getByRole("link", { name: /top of page/i })).toBeInTheDocument();

    act(() => report(true));
    expect(screen.queryByRole("link", { name: /top of page/i })).toBeNull();
  });

  it("scrolls to the top and focuses the back link", async () => {
    renderWithProviders(<Page />);
    act(() => report(false));
    await userEvent.click(screen.getByRole("link", { name: /top of page/i }));

    expect(window.scrollTo).toHaveBeenCalledWith({ top: 0, behavior: "smooth" });
    expect(screen.getByRole("link", { name: "Back to trades" })).toHaveFocus();
  });
});
