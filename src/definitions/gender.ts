import type { Option } from "./form"

export const GENDER_VALUE = {
  Male: 'Male',
  Female: 'Female',
  Unisex: 'Unisex',
} as const

export type Gender = typeof GENDER_VALUE[keyof typeof GENDER_VALUE]

export const GENDERS: Option[] = [
  {
    label: 'Male',
    value: GENDER_VALUE.Male,
  }, {
    label: 'Female',
    value: GENDER_VALUE.Female,
  }, {
    label: 'Unisex',
    value: GENDER_VALUE.Unisex,
  },
] as const
