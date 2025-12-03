import { useState } from "react"
import { AddProduct } from "./AddProduct"
import { ProductList } from "./ProductList"
import type { ProductModel } from "../../definitions"

export const Product = () => {
  const [products, setProducts] = useState<ProductModel[]>([])

  return (
    <div className="flex product-content">
      <AddProduct addProduct={(product) => setProducts(prev => [product, ...prev])} />
      <ProductList data={products} />
    </div>
  )
}