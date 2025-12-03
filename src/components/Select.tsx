import type { Option } from "../definitions";

type SelectProps = {
  id?: string;
  name?: string;
  onChange: (value: string) => void;
  value?: string;
  defaultValue?: string;
  options: Option[];
  label?: string;
  required?: boolean;
};

export const Select = ({
  id,
  name,
  onChange,
  value,
  defaultValue = "",
  options,
  label,
  required = false,
}: SelectProps) => {
  return (
    <label htmlFor={id} className="select-wrapper">
      {label && (
        <div>
          {required && <span className="text-danger">*</span>} {label}
        </div>
      )}

      <select
        data-testid={id}
        id={id}
        name={name}
        value={value ?? defaultValue}
        onChange={(e) => onChange(e.target.value)}
        required={required}
      >
        <option value="" disabled hidden>
          Select an option
        </option>
        {options.map((o) => (
          <option key={o.value} value={o.value}>
            {o.label}
          </option>
        ))}
      </select>
    </label>
  );
};
