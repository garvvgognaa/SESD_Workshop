import express from "express";
import { Routes } from "./utils/route.interface";
import path from "path";

class App {
    public app: express.Application;
    public port: string | number;

    constructor(routes: Routes[]) {
        this.app = express();
        this.port = 8080;
        this.initializeMiddlewares();
        this.initializeRoutes(routes);
        this.serveStaticFiles();
    }

    public startServer() {
        this.app.listen(this.port, () => {
            console.log(`Server listening on http://localhost:${this.port}`);
        });
    }

    private initializeRoutes(routes: Routes[]) {
        routes.forEach((route) => {
            this.app.use("/", route.router);
        });
    }

    private initializeMiddlewares() {
        this.app.use(express.json());
    }

    private serveStaticFiles() {
        // Serve static files from public directory
        this.app.use(express.static(path.join(__dirname, "../public")));

        // Serve index.html at root
        this.app.get("/", (req, res) => {
            res.sendFile(path.join(__dirname, "../public/index.html"));
        });
    }
}

export default App;
