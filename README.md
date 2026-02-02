# Inventory Management System

A TypeScript-based inventory management system using Express.js and MongoDB, built with Object-Oriented Programming principles.

## Features

- Full CRUD operations for inventory items
- TypeScript for type safety
- MongoDB with Mongoose ODM
- RESTful API design
- OOP architecture with layered structure

## Project Structure

```
SESD/
├── src/
│   ├── controllers/
│   │   └── inventory.controller.ts    # Business logic for CRUD operations
│   ├── models/
│   │   └── inventory.model.ts         # Mongoose schema and model
│   ├── routes/
│   │   └── inventory.routes.ts        # API route definitions
│   ├── utils/
│   │   ├── inventory.interface.ts     # TypeScript interfaces
│   │   └── route.interface.ts         # Route interface
│   ├── app.ts                         # Express app configuration
│   └── server.ts                      # Server entry point
├── package.json
├── tsconfig.json
└── .env                               # Environment variables
```

## Setup Instructions

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Set up environment variables:**
   Copy `.env.example` to `.env` and configure your MongoDB URI:
   ```bash
   cp .env.example .env
   ```
   Edit `.env`:
   ```
   MONGODB_URI=mongodb://localhost:27017/inventory_db
   ```

3. **Start MongoDB:**
   Ensure MongoDB is running on your machine.

4. **Run the development server:**
   ```bash
   npm run dev
   ```

   The server will start at `http://localhost:8080`.

## API Endpoints

### Get All Items
- **URL:** `GET /inventory/all`
- **Description:** Retrieve all inventory items
- **Response:** Array of inventory items

### Add Item
- **URL:** `POST /inventory/add`
- **Description:** Create a new inventory item
- **Request Body:**
  ```json
  {
    "name": "Laptop",
    "quantity": 10,
    "price": 999.99,
    "description": "Dell XPS 15" // optional
  }
  ```
- **Response:** Created item object

### Update Item
- **URL:** `PUT /inventory/update/:id`
- **Description:** Update an existing inventory item
- **URL Parameters:** `id` - MongoDB Object ID
- **Request Body:** Any combination of `name`, `quantity`, `price`, `description`
- **Response:** Updated item object

### Delete Item
- **URL:** `DELETE /inventory/delete/:id`
- **Description:** Delete an inventory item
- **URL Parameters:** `id` - MongoDB Object ID
- **Response:** Success message with deleted item

## Technologies Used

- **TypeScript** - Static typing
- **Express.js** - Web framework
- **MongoDB** - Database
- **Mongoose** - ODM for MongoDB
- **ts-node-dev** - Development server with hot reload

## Architecture

This project follows OOP principles with a layered architecture:

1. **Routes Layer** - Defines API endpoints and routes requests to controllers
2. **Controller Layer** - Contains business logic and handles HTTP requests/responses
3. **Model Layer** - Defines data schemas and interacts with the database
4. **Utilities** - Contains interfaces and shared types
