
import { FORM_ITEM_TYPE, type FormItemType, type Option } from "./form"
import { GENDERS } from "./gender"
import { PACKAGE_TYPE_OPTIONS, type ProductModel } from "./models"

export const PRODUCT_TYPE_VALUES = {
  SODA: 'Soda',
  SHAMPOO: 'Shampoo',
  SHOES: 'Shoes',
} as const

export type ProductType = typeof PRODUCT_TYPE_VALUES[keyof typeof PRODUCT_TYPE_VALUES]

export const PRODUCT_TYPE_OPTIONS: Option[] = [
  {
    label: 'Soda',
    value: PRODUCT_TYPE_VALUES.SODA,
  }, {
    label: 'Shampoo',
    value: PRODUCT_TYPE_VALUES.SHAMPOO,
  }, {
    label: 'Shoes',
    value: PRODUCT_TYPE_VALUES.SHOES,
  },
] as const

export const COMMON_FIELDS = [
  {
    key: 'name',
    label: 'Name',
    type: 'text',
    required: true,
  },
  {
    key: 'price',
    label: 'Price',
    type: 'number',
    required: true,
  },
  {
    key: 'brand',
    label: 'Brand',
    type: 'text',
  },
] as const;

type ProductField = {
  key: keyof ProductModel;
  label: string;
  type: FormItemType;
  required?: boolean;
  options?: Option[];
}

// Define the form fields for each product type
export const PRODUCT_FIELDS = {
  [PRODUCT_TYPE_VALUES.SODA]: [
    ...COMMON_FIELDS,
    { key: 'flavor', label: 'Flavor', type: FORM_ITEM_TYPE.TEXT },
    { key: 'packageType', label: 'Package Type', type: FORM_ITEM_TYPE.SELECT, required: true, options: PACKAGE_TYPE_OPTIONS },
    { key: 'servingSize', label: 'Serving Size', type: FORM_ITEM_TYPE.TEXT },
  ],
  [PRODUCT_TYPE_VALUES.SHAMPOO]: [
    ...COMMON_FIELDS,
    { key: 'scent', label: 'Scent', type: FORM_ITEM_TYPE.TEXT },
    { key: 'bottleSize', label: 'Bottle Size', type: FORM_ITEM_TYPE.TEXT, required: true },
  ],
  [PRODUCT_TYPE_VALUES.SHOES]: [
    ...COMMON_FIELDS,
    { key: 'shoeSize', label: 'Shoe size', type: FORM_ITEM_TYPE.NUMBER },
    { key: 'shoeColor', label: 'Shoe color', type: FORM_ITEM_TYPE.TEXT },
    { key: 'gender', label: 'Gender', type: FORM_ITEM_TYPE.SELECT, options: GENDERS },
  ],
} as Record<ProductType, ProductField[]>;