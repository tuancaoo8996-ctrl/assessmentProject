import { GENDERS, PACKAGE_TYPE_OPTIONS, type ProductModel } from "../../definitions";
import { find } from "../../utils";
import { get } from "lodash-es";

type ProductListProps = {
  data: ProductModel[];
}
export const ProductList = ({ data = [] }: ProductListProps) => {
  return (
    <div
      className={"flex flex-col product-container"}
    >
      {data.map((product) => {
        const flavor = get(product, 'flavor')
        const scent = get(product, 'scent')
        const packageType = get(product, 'packageType')
        const servingSize = get(product, 'servingSize')
        const bottleSize = get(product, 'bottleSize')
        const shoeSize = get(product, 'shoeSize')
        const shoeColor = get(product, 'shoeColor')
        const gender = get(product, 'gender')

        return (
          <div className="product-card">
            <span className="product-name" data-testid="product-name">{product.name}</span>
            {flavor && (
              <>
                - <span>{flavor}</span>
              </>
            )}
            {scent && (
              <>
                - <span>{scent}</span>
              </>
            )}
            <p className="product-brand">Brand: {product.brand}</p>
            {packageType && servingSize && (
              <div className="product-brand">
                Size: {find(packageType, PACKAGE_TYPE_OPTIONS)?.label || ""}, {servingSize}
              </div>
            )}
            {bottleSize && (
              <div className="product-info">Size: {bottleSize}</div>
            )}
            {shoeSize && (
              <div className="product-info">
                Size: {shoeSize} ( European )
              </div>
            )}
            {shoeColor && (
              <div className="product-info">Color: {shoeColor}</div>
            )}
            {gender && (
              <div className="product-info">Gender: {find(gender, GENDERS)?.label || ""}</div>
            )}
            Price: <span className="product-price">{product.price}$</span>
          </div>
        );
      })}
    </div>
  )
}