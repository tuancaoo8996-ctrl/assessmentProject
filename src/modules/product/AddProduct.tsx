import { useState, type FormEvent } from "react";
import { FORM_ITEM_TYPE, PRODUCT_FIELDS, PRODUCT_TYPE_OPTIONS, PRODUCT_TYPE_VALUES, type ProductModel, type ProductType } from "../../definitions";
import { Input, Select } from "../../components";

type AddProductProps = {
  addProduct: (product: any) => void;
}
export const AddProduct = ({ addProduct }: AddProductProps) => {
  const [productType, setProductType] = useState<ProductType>(PRODUCT_TYPE_VALUES.SODA);
  const [product, setProduct] = useState<ProductModel>({} as ProductModel);

  const onChangeProductType = (value: string) => {
    setProductType(value as ProductType);
    setProduct({} as ProductModel);
  }

  const handleAddProduct = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    addProduct(product)
    setProduct({} as ProductModel)
  }

  return (
    <div>
      <form id={"ProductForm"} className="grid-cols-2"
        onSubmit={handleAddProduct}>
        <Select
          id={"productType"}
          name="productType"
          label="Product Type"
          value={productType.toString()}
          onChange={onChangeProductType}
          options={PRODUCT_TYPE_OPTIONS}
        />
        <div />
        {
          PRODUCT_FIELDS[productType].map((field) => {
            if (field.type === FORM_ITEM_TYPE.SELECT) {
              return (
                <Select
                  id={field.key}
                  required={field.required}
                  key={field.key}
                  name={field.key}
                  value={product[field.key]?.toString()}
                  label={field.label}
                  onChange={(value) => setProduct((prev) => ({ ...prev, [field.key as keyof ProductModel]: value }))
                  }
                  options={field.options || []}
                />
              )
            }
            return (
              <Input
                id={field.key}
                required={field.required}
                type={field.type}
                key={field.key}
                name={field.key}
                value={product[field.key] || ''}
                label={field.label}
                onChange={(event) => setProduct(prev => ({ ...prev, [field.key]: event.target.value }))}
                min={field.type === FORM_ITEM_TYPE.NUMBER ? 0.1 : undefined}
                step={field.type === FORM_ITEM_TYPE.NUMBER ? "any" : undefined}
              />
            )
          })
        }
        <button id={"SubmitButton"} className={`btn btn-add-product-${productType.toLowerCase()}`} type={"submit"}>
          Add {productType}
        </button>
      </form>

    </div>
  )
}