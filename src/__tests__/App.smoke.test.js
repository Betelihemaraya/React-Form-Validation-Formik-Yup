import React from "react";
import { render, screen } from "@testing-library/react";
import App from "../App";

test("renders submit button", () => {
  render(<App />);
  expect(screen.getByRole("button", { name: /submit/i })).toBeInTheDocument();
});



