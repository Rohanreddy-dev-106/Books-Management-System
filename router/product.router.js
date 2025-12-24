import express from "express";
import ProductController from "../controllers/product.controler.js";

const productRoutes = express.Router();
const productController = new ProductController();

// Filter products by price
// Example: /products/filter?minPrice=100&maxPrice=500
productRoutes.get("/filter", (req, res, next) => productController.filterProducts(req, res, next));

// Get top authors by average rating
productRoutes.get("/top", (req, res, next) => productController.topAuthers(req, res, next));

// Add a new product
productRoutes.post("/", (req, res, next) => productController.addProduct(req, res, next));

// Add a review to a product
// URL: /products/:productId/review
productRoutes.post("/:productId/review", (req, res, next) => productController.addProductReview(req, res, next));

// Update product cost
productRoutes.put("/:productId", (req, res, next) => productController.updateProduct(req, res, next));

// Delete a product
productRoutes.delete("/:productId", (req, res, next) => productController.deleteProduct(req, res, next));

// Get a single product by ID
productRoutes.get("/:productId", (req, res, next) => productController.getProductById(req, res, next));

// Get all products
productRoutes.get("/", (req, res, next) => productController.getAllProducts(req, res, next));

export default productRoutes;
