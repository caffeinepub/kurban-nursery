import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface CartItem {
    quantity: bigint;
    product: Product;
}
export interface Product {
    id: bigint;
    sunlight: string;
    name: string;
    description: string;
    stock: bigint;
    category: Category;
    water: string;
    price: bigint;
    careTips: string;
}
export enum Category {
    PotsFertilizers = "PotsFertilizers",
    FloweringPlants = "FloweringPlants",
    IndoorShowPlants = "IndoorShowPlants",
    FruitPlants = "FruitPlants"
}
export interface backendInterface {
    addToCart(productId: bigint, quantity: bigint): Promise<void>;
    getPlantCareTips(productId: bigint): Promise<string>;
    getProductsByCategory(category: Category): Promise<Array<Product>>;
    initializeProducts(): Promise<void>;
    placeOrder(customerName: string, mobile: string, address: string, landmark: string, pin: string, paymentMethod: string): Promise<bigint>;
    searchProducts(searchTerm: string): Promise<Array<Product>>;
    trackOrder(orderId: bigint): Promise<string>;
    viewCart(): Promise<Array<CartItem>>;
}
