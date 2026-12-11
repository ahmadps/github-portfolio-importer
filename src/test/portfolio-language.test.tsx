import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { LanguageProvider, useLanguage } from "../components/folio/LanguageProvider";

function LanguageProbe() {
  const { language, setLanguage } = useLanguage();
  return <button onClick={() => setLanguage(language === "en" ? "ar" : "en")}>{language}</button>;
}

afterEach(cleanup);

describe("Portfolio language rules", () => {
  it("always starts in English even with a previously saved Arabic choice", () => {
    document.cookie = "portfolio_language=ar; Path=/";
    render(<LanguageProvider><LanguageProbe /></LanguageProvider>);
    expect(screen.getByRole("button").textContent).toBe("en");
    expect(document.documentElement.dir).toBe("ltr");
  });

  it("allows Arabic RTL and switching back to English", () => {
    render(<LanguageProvider><LanguageProbe /></LanguageProvider>);
    fireEvent.click(screen.getByRole("button"));
    expect(document.documentElement.lang).toBe("ar");
    expect(document.documentElement.dir).toBe("rtl");
    fireEvent.click(screen.getByRole("button"));
    expect(document.documentElement.lang).toBe("en");
    expect(document.documentElement.dir).toBe("ltr");
  });
});