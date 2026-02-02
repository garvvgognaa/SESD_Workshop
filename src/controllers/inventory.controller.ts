import { Request, Response } from "express";
import inventoryStorage from "../models/inventory.model";

class InventoryController {
    public getAllItems = async function (req: Request, res: Response) {
        try {
            const items = inventoryStorage.getAll();
            return res.status(200).json(items);
        } catch (err) {
            console.error(err);
            return res.status(500).json({ message: "Failed to fetch inventory items" });
        }
    };

    public addItem = async function (req: Request, res: Response) {
        try {
            const { name, quantity, price, description } = req.body;

            if (!name || typeof name !== "string") {
                return res
                    .status(400)
                    .json({ message: "name is required and must be a string" });
            }

            if (quantity === undefined || typeof quantity !== "number" || quantity < 0) {
                return res
                    .status(400)
                    .json({ message: "quantity is required and must be a non-negative number" });
            }

            if (price === undefined || typeof price !== "number" || price < 0) {
                return res
                    .status(400)
                    .json({ message: "price is required and must be a non-negative number" });
            }

            const item = inventoryStorage.add({
                name,
                quantity,
                price,
                description
            });

            return res.status(201).json(item);
        } catch (err) {
            console.error(err);
            return res.status(500).json({ message: "Failed to create inventory item" });
        }
    };

    public updateItem = async function (req: Request, res: Response) {
        try {
            const id = req.params.id as string;
            const { name, quantity, price, description } = req.body;

            const updateData: any = {};
            if (name !== undefined) updateData.name = name;
            if (quantity !== undefined) updateData.quantity = quantity;
            if (price !== undefined) updateData.price = price;
            if (description !== undefined) updateData.description = description;

            const updatedItem = inventoryStorage.update(id, updateData);

            if (!updatedItem) {
                return res.status(404).json({ message: "Item not found" });
            }

            return res.status(200).json(updatedItem);
        } catch (err) {
            console.error(err);
            return res.status(500).json({ message: "Failed to update inventory item" });
        }
    };

    public deleteItem = async function (req: Request, res: Response) {
        try {
            const id = req.params.id as string;

            const deletedItem = inventoryStorage.delete(id);

            if (!deletedItem) {
                return res.status(404).json({ message: "Item not found" });
            }

            return res.status(200).json({ message: "Item deleted successfully", item: deletedItem });
        } catch (err) {
            console.error(err);
            return res.status(500).json({ message: "Failed to delete inventory item" });
        }
    };
}

export default InventoryController;
