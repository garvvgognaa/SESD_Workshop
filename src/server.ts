import App from "./app";
import InventoryRoutes from "./routes/inventory.routes";

const app = new App([new InventoryRoutes()]);
app.startServer();
