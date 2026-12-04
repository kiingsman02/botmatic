import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import Dashboard from "../../app/dashboard/page";

describe("Botmatic Dashboard", () => {
  it("renders the main dashboard landmark", () => {
    render(<Dashboard />);

    expect(screen.getByRole("main")).toBeInTheDocument();
  });

  it("displays the Command Center heading", () => {
    render(<Dashboard />);

    expect(
      screen.getByRole("heading", {
        level: 1,
        name: "Command Center",
      }),
    ).toBeInTheDocument();
  });

  it("displays the foundation status", () => {
    render(<Dashboard />);

    expect(screen.getByText("Foundation online.")).toBeInTheDocument();
  });
});
