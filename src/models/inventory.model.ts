import { InventoryItem } from "../utils/inventory.interface";

class InventoryStorage {
    private items: InventoryItem[] = [];
    private currentId: number = 1;

    // Get all items
    public getAll(): InventoryItem[] {
        return this.items;
    }

    // Add a new item
    public add(itemData: Omit<InventoryItem, 'id' | 'createdAt' | 'updatedAt'>): InventoryItem {
        const newItem: InventoryItem = {
            id: String(this.currentId++),
            ...itemData,
            createdAt: new Date(),
            updatedAt: new Date()
        };
        this.items.push(newItem);
        return newItem;
    }

    // Find item by ID
    public findById(id: string): InventoryItem | undefined {
        return this.items.find(item => item.id === id);
    }

    // Update item by ID
    public update(id: string, updateData: Partial<Omit<InventoryItem, 'id' | 'createdAt' | 'updatedAt'>>): InventoryItem | null {
        const itemIndex = this.items.findIndex(item => item.id === id);
        if (itemIndex === -1) {
            return null;
        }

        this.items[itemIndex] = {
            ...this.items[itemIndex],
            ...updateData,
            updatedAt: new Date()
        };

        return this.items[itemIndex];
    }

    // Delete item by ID
    public delete(id: string): InventoryItem | null {
        const itemIndex = this.items.findIndex(item => item.id === id);
        if (itemIndex === -1) {
            return null;
        }

        const deletedItem = this.items[itemIndex];
        this.items.splice(itemIndex, 1);
        return deletedItem;
    }
}

// Export a singleton instance
const inventoryStorage = new InventoryStorage();
export default inventoryStorage;
