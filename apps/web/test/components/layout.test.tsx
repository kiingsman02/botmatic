import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import RootLayout, { metadata } from "../../app/layout";

describe("Botmatic Root Layout", () => {
  it("defines the expected application title", () => {
    expect(metadata.title).toBe("Botmatic");
  });

  it("defines the expected application description", () => {
    expect(metadata.description).toBe("AI Operating System for Business");
  });

  it("renders an English HTML document with its children", () => {
    const markup = renderToStaticMarkup(
      <RootLayout>
        <main>Botmatic layout content</main>
      </RootLayout>,
    );

    const document = new DOMParser().parseFromString(markup, "text/html");

    expect(document.documentElement.lang).toBe("en");
    expect(document.body.querySelector("main")?.textContent).toBe("Botmatic layout content");
  });
});
