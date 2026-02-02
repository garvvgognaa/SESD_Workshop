export interface InventoryItem {
    id: string;
    name: string;
    quantity: number;
    price: number;
    description?: string;
    createdAt: Date;
    updatedAt: Date;
}
