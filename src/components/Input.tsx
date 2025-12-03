import type { HTMLInputTypeAttribute, InputHTMLAttributes } from "react";

type InputProps = InputHTMLAttributes<HTMLInputElement> & {
  value: InputHTMLAttributes<HTMLInputElement>["value"];
  label: string
  required?: boolean
  type?: HTMLInputTypeAttribute
}

export const Input = ({ id, onChange, label, required = false, ...restProps }: InputProps) => {
  return (
    <label htmlFor={id}>
      <div>{required && <span className="text-danger">* </span>}{label}</div>
      <input
        data-testid={id}
        id={id}
        required={required}
        onChange={(event) => onChange?.(event)}
        {...restProps}
      />
    </label>
  )
}