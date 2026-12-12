import { act, cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { useReducedMotion } from "motion/react";
import { GreetingBubble } from "../components/folio/Greeting";
import { LanguageProvider } from "../components/folio/LanguageProvider";

vi.mock("motion/react", async (importOriginal) => ({
  ...await importOriginal<typeof import("motion/react")>(),
  useReducedMotion: vi.fn(),
}));

afterEach(() => { cleanup(); vi.useRealTimers(); vi.clearAllMocks(); });

describe("Welcome bubble", () => {
  it("keeps swapping multilingual greetings without controls", () => {
    vi.useFakeTimers();
    vi.mocked(useReducedMotion).mockReturnValue(false);
    render(<LanguageProvider><GreetingBubble /></LanguageProvider>);
    const bubble = screen.getByTestId("welcome-bubble");
    expect(bubble.textContent).toBe("Hello.");
    // Two full rounds: the greetings never settle on one word.
    for (const text of ["Bonjour.", "Hola.", "Ciao.", "مرحباً.", "Hello.",
      "Bonjour.", "Hola.", "Ciao.", "مرحباً.", "Hello.", "Bonjour."]) {
      act(() => { vi.advanceTimersByTime(800); });
      expect(bubble.textContent).toBe(text);
    }
    expect(screen.queryByRole("button")).toBeNull();
  });

  it("keeps the greeting still when reduced motion is preferred", () => {
    vi.useFakeTimers();
    vi.mocked(useReducedMotion).mockReturnValue(true);
    render(<LanguageProvider><GreetingBubble /></LanguageProvider>);
    act(() => { vi.advanceTimersByTime(10000); });
    expect(screen.getByTestId("welcome-bubble").textContent).toBe("Hello.");
  });
});
