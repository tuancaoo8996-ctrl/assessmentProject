import type { Gender } from "../gender";
import { type Option } from "../form"

export const PACKAGE_TYPE_VALUES = {
  CAN: 'can',
  PLASTIC_BOTTLE: 'plasticBottle',
  GLASS_BOTTLE: 'glassBottle',
} as const

export type PackageTypeOptions = typeof PACKAGE_TYPE_VALUES[keyof typeof PACKAGE_TYPE_VALUES];

export const PACKAGE_TYPE_OPTIONS: Option[] = [
  { label: 'Can', value: 'can' },
  { label: 'Plastic Bottle', value: 'plasticBottle' },
  { label: 'Glass Bottle', value: 'glassBottle' },
] as const;


type ProductBase = {
  name: string
  price: number
  brand?: string
}

export type ProductSodaModel = ProductBase & {
  type: 'Soda'
  flavor?: string
  packageType: PackageTypeOptions
  servingSize?: string
}
export type ProductShampooModel = ProductBase & {
  type: 'Shampoo'
  scent?: string
  bottleSize: string
}
export type ProductShoesModel = ProductBase & {
  type: 'Shoes'
  shoeSize?: string
  shoeColor?: string
  gender?: Gender
}

export type ProductModel = ProductSodaModel | ProductShampooModel | ProductShoesModel
