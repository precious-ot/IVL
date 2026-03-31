export type Product = {
    id: number
    name: string
    price: number
    image: string
    category: "Top" | "Legging" | "Kit" | "Shoe" | "Hoodie" | "Pants"
}

export interface CartItem extends Product {
    quantity: number;
}