import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { Product } from "../../../modules";

describe("Product component", () => {
  it("renders AddProduct and ProductList", () => {
    render(<Product />);
    // Check product type select exists
    expect(screen.getByText(/Product Type/i)).toBeInTheDocument();
    // Check product container exists
    expect(screen.getByText("", { selector: ".product-container" })).toBeInTheDocument();
  });
});
