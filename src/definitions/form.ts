export const FORM_ITEM_TYPE = {
  TEXT: 'text',
  NUMBER: 'number',
  SELECT: 'select',
} as const;

export type FormItemType = typeof FORM_ITEM_TYPE[keyof typeof FORM_ITEM_TYPE];

export type Option = {
  label: string;
  value: string;
}