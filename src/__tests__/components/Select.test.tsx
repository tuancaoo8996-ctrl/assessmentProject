import { render, screen } from '@testing-library/react'
import userEvent from "@testing-library/user-event";
import { describe, it, expect, vi } from "vitest";
import { Select } from "../../components";

const options = [
  { label: "Option A", value: "a" },
  { label: "Option B", value: "b" },
];

describe("Select component", () => {
  it("renders label when provided", () => {
    render(<Select label="Choose option" options={options} onChange={() => { }} />);
    expect(screen.getByText("Choose option")).toBeInTheDocument();
  });

  it("renders all options", () => {
    render(<Select options={options} onChange={() => { }} />);
    options.forEach((opt) => {
      expect(screen.getByText(opt.label)).toBeInTheDocument();
    });
  });

  it("calls onChange when an option is selected", async () => {
    const onChange = vi.fn();
    render(<Select options={options} onChange={onChange} />);

    const select = screen.getByRole("combobox");
    await userEvent.selectOptions(select, "b");

    expect(onChange).toHaveBeenCalledWith("b");
  });

  it("uses defaultValue when value is undefined", () => {
    render(<Select options={options} onChange={() => { }} defaultValue="a" />);
    const select = screen.getByRole("combobox") as HTMLSelectElement;
    expect(select.value).toBe("a");
  });

  it("renders required asterisk when required is true", () => {
    render(<Select label="Required select" options={options} onChange={() => { }} required />);
    expect(screen.getByText("*")).toBeInTheDocument();
  });
});
