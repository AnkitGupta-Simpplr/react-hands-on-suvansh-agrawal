import { render, screen } from "@testing-library/react";
import CounterApp from "./CounterApp";

describe("Counter", () => {
  it("renders the heading", async () => {
    render(<CounterApp />);
    expect(
      screen.getByRole("heading", { name: "State Management" })
    ).toBeVisible();
  });
});
