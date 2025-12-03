import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, it, expect, vi } from "vitest";
import { Input } from "../../components/Input";

describe("Input component", () => {
  it("renders label", () => {
    render(<Input id="test" label="Username" value="" onChange={() => { }} />);

    expect(screen.getByText("Username")).toBeInTheDocument();
  });

  it("renders required asterisk when required = true", () => {
    render(
      <Input
        id="email"
        label="Email"
        required
        value=""
        onChange={() => { }}
      />
    );

    // the asterisk must appear before the label
    expect(screen.getByText("*")).toBeInTheDocument();
  });

  it("calls onChange when typing", async () => {
    const user = userEvent.setup();
    const handleChange = vi.fn();

    render(
      <Input
        id="username"
        label="User"
        value=""
        onChange={handleChange}
      />
    );

    const input = screen.getByLabelText("User");

    await user.type(input, "abc");

    expect(handleChange).toHaveBeenCalled();
    expect(handleChange.mock.calls.length).toBeGreaterThan(0);
  });

  it("renders with initial value", () => {
    render(
      <Input
        id="test-input"
        label="Test"
        value="hello"
        onChange={() => { }}
      />
    );

    const input = screen.getByLabelText("Test") as HTMLInputElement;
    expect(input.value).toBe("hello");
  });

  it("applies other props to <input />", () => {
    render(
      <Input
        id="age"
        label="Age"
        type="number"
        placeholder="Enter age"
        value=""
        onChange={() => { }}
      />
    );

    const input = screen.getByLabelText("Age");

    expect(input).toHaveAttribute("type", "number");
    expect(input).toHaveAttribute("placeholder", "Enter age");
  });
});
