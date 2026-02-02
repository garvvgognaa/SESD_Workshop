import { Router } from "express";
import { Routes } from "../utils/route.interface";
import InventoryController from "../controllers/inventory.controller";

class InventoryRoutes implements Routes {
    path?: string = "/inventory";
    router: Router = Router();
    public inventoryController = new InventoryController();

    constructor() {
        this.initializeRoutes();
    }

    private initializeRoutes() {
        this.router.get(`${this.path}/all`, this.inventoryController.getAllItems);
        this.router.post(`${this.path}/add`, this.inventoryController.addItem);
        this.router.put(`${this.path}/update/:id`, this.inventoryController.updateItem);
        this.router.delete(`${this.path}/delete/:id`, this.inventoryController.deleteItem);
    }
}

export default InventoryRoutes;
