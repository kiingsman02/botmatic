import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import Home from "../../app/page";

describe("Botmatic Home", () => {
  it("renders the main application landmark", () => {
    render(<Home />);

    expect(screen.getByRole("main")).toBeInTheDocument();
  });

  it("displays the Botmatic version", () => {
    render(<Home />);

    expect(screen.getByText("BOTMATIC v0.1")).toBeInTheDocument();
  });

  it("displays the primary product heading", () => {
    render(<Home />);

    expect(
      screen.getByRole("heading", {
        level: 1,
        name: "The AI Operating System for Business.",
      }),
    ).toBeInTheDocument();
  });

  it("displays the product description", () => {
    render(<Home />);

    expect(screen.getByText(/A governed foundation for organizations/i)).toBeInTheDocument();
  });

  it("provides an accessible dashboard navigation link", () => {
    render(<Home />);

    expect(
      screen.getByRole("link", {
        name: /Open Dashboard/i,
      }),
    ).toHaveAttribute("href", "/dashboard");
  });
});
