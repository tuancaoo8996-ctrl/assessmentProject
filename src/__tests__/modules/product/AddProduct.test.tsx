import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { AddProduct } from "../../../modules/product/AddProduct";
import { PRODUCT_FIELDS, PRODUCT_TYPE_VALUES, FORM_ITEM_TYPE } from "../../../definitions";

describe("AddProduct component", () => {
  it("renders product type select with default value", () => {
    render(<AddProduct addProduct={() => { }} />);

    // Check Product Type label exists
    expect(screen.getByText("Product Type")).toBeInTheDocument();

    // Check default selected value = SODA
    const select = screen.getByTestId("productType");
    expect(select).toHaveValue(PRODUCT_TYPE_VALUES.SODA);
  });

  it("renders correct fields when switching product type", async () => {
    const user = userEvent.setup();
    render(<AddProduct addProduct={() => { }} />);

    const productTypeSelect = screen.getByTestId("productType");

    // Switch product type to Shampoo
    await user.selectOptions(productTypeSelect, PRODUCT_TYPE_VALUES.SHAMPOO);

    // All fields for Shampoo should appear
    PRODUCT_FIELDS[PRODUCT_TYPE_VALUES.SHAMPOO].forEach((field) => {
      const fieldElement = screen.getByTestId(field.key);
      expect(fieldElement).toBeInTheDocument();
    });
  });

  it("fills SODA fields and submits correctly", async () => {
    const user = userEvent.setup();
    const addProduct = vi.fn();

    render(<AddProduct addProduct={addProduct} />);

    const sodaFields = PRODUCT_FIELDS[PRODUCT_TYPE_VALUES.SODA];

    // Fill all required fields
    for (const field of sodaFields) {
      const fieldElement = screen.getByTestId(field.key);

      if (field.type === FORM_ITEM_TYPE.SELECT && field.options) {
        // select the first available option
        await user.selectOptions(fieldElement, field.options[0].value);
      } else if (field.type === FORM_ITEM_TYPE.NUMBER) {
        await user.type(fieldElement, "1");
      } else {
        await user.type(fieldElement, "TestValue");
      }
    }

    // Submit form
    await user.click(screen.getByRole("button", { name: /Add Soda/i }));

    // Ensure addProduct called once
    expect(addProduct).toHaveBeenCalledTimes(1);

    // Check submitted object has all fields
    const submitted = addProduct.mock.calls[0][0];
    sodaFields.forEach((field) => {
      expect(submitted).toHaveProperty(field.key);
    });
  });

  it("resets form after submit", async () => {
    const user = userEvent.setup();
    const addProduct = vi.fn();

    render(<AddProduct addProduct={addProduct} />);

    const sodaFields = PRODUCT_FIELDS[PRODUCT_TYPE_VALUES.SODA];

    // Fill all required fields
    for (const field of sodaFields) {
      const fieldElement = screen.getByTestId(field.key);
      if (field.type === FORM_ITEM_TYPE.SELECT && field.options) {
        await user.selectOptions(fieldElement, field.options[0].value);
      } else if (field.type === FORM_ITEM_TYPE.NUMBER) {
        await user.type(fieldElement, "1");
      } else {
        await user.type(fieldElement, "TestValue");
      }
    }

    // Submit form
    await user.click(screen.getByRole("button", { name: /Add Soda/i }));

    // Inputs should reset to default values
    for (const field of sodaFields) {
      const fieldElement: HTMLInputElement | HTMLSelectElement = screen.getByTestId(field.key);
      if (fieldElement) {
        expect(["", null, undefined]).toContain(fieldElement.value);
      }
    }
  });
});
