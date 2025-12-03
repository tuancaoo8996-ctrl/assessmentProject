import { render, screen } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import { ProductList } from "../../../modules/product/ProductList";
import { GENDERS, type ProductModel } from "../../../definitions";

describe("ProductList component", () => {
  it("renders soda product with flavor, package type and serving size", () => {
    const soda: ProductModel = {
      type: "Soda",
      name: "Coca Cola",
      price: 10,
      brand: "Coca",
      flavor: "Cherry",
      packageType: "can",
      servingSize: "350ml",
    };

    render(<ProductList data={[soda]} />);

    expect(screen.getByText("Coca Cola")).toBeInTheDocument();
    expect(screen.getByText("Brand: Coca")).toBeInTheDocument();
    expect(screen.getByText("Cherry")).toBeInTheDocument();

    // Size: Can, 350ml
    expect(screen.getByText(/Size:/)).toHaveTextContent("Can, 350ml");

    expect(screen.getByText("10$")).toBeInTheDocument();
  });

  it("renders shampoo product with scent and bottle size", () => {
    const shampoo: ProductModel = {
      type: "Shampoo",
      name: "Head & Shoulders",
      price: 12,
      brand: "P&G",
      scent: "Mint",
      bottleSize: "500ml",
    };

    render(<ProductList data={[shampoo]} />);

    expect(screen.getByText("Head & Shoulders")).toBeInTheDocument();
    expect(screen.getByText("Brand: P&G")).toBeInTheDocument();
    expect(screen.getByText("Mint")).toBeInTheDocument();

    // Size: 500ml
    expect(screen.getByText("Size: 500ml")).toBeInTheDocument();

    expect(screen.getByText("12$")).toBeInTheDocument();
  });

  it("renders shoes with size, color and gender label", () => {
    const shoes: ProductModel = {
      type: "Shoes",
      name: "Nike Air Max",
      price: 150,
      brand: "Nike",
      shoeSize: "42",
      shoeColor: "Black",
      gender: "Male",
    };

    render(<ProductList data={[shoes]} />);

    expect(screen.getByText("Nike Air Max")).toBeInTheDocument();
    expect(screen.getByText("Brand: Nike")).toBeInTheDocument();

    // Size: 42 ( European )
    expect(screen.getByText(/Size:/)).toHaveTextContent("42 ( European )");

    expect(screen.getByText("Color: Black")).toBeInTheDocument();

    // Gender label 
    const maleLabel = GENDERS.find((g) => g.value === "Male")?.label;
    expect(screen.getByText(`Gender: ${maleLabel}`)).toBeInTheDocument();

    expect(screen.getByText("150$")).toBeInTheDocument();
  });

  it("renders multiple products", () => {
    const items: ProductModel[] = [
      {
        type: "Soda",
        name: "Sprite",
        price: 8,
        brand: "Coca",
        flavor: "Lime",
        packageType: "can",
        servingSize: "330ml",
      },
      {
        type: "Shampoo",
        name: "Pantene",
        price: 14,
        brand: "P&G",
        scent: "Rose",
        bottleSize: "400ml",
      },
    ];

    render(<ProductList data={items} />);

    expect(screen.getByText("Sprite")).toBeInTheDocument();
    expect(screen.getByText("Pantene")).toBeInTheDocument();
  });

  it("renders empty list without crashing", () => {
    const { container } = render(<ProductList data={[]} />);

    expect(container.querySelector(".product-container")).toBeInTheDocument();
  });
});
