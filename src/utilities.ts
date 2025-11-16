type Product = {
  id: number;
  name: string;
  price: string;
  stock: number;
  color?: string;
}

type ProductSummary = Pick<Product, "id" | "name" | "price">;


type ProductWithoutStock = Omit<Product, "stock" | "color">;

type ProductWithColor = Required<Product>;

const product: ProductWithColor = {
  id: 222,
  name: "Mouse",
  price: "50",
  stock: 100,
  color: "black"
}

type OptionalProduct = Partial<Product>;
type ProductReadonly= Readonly<Product>




