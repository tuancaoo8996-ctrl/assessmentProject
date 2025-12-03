import type { Option } from "../definitions";

export const find = (value: string, options: Option[]) => {
  return options.find(option => option.value === value);
}