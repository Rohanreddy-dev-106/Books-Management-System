import ProductsRepo from "../repo/product.repo.js";

export default class ProductController {
    productRepo;

    constructor() {
        this.productRepo = new ProductsRepo();
    }

    // Add a new product
    async addProduct(req, res, next) {
        try {
            const productData = req.body;
            const result = await this.productRepo.addproducts(productData);
            res.status(201).send({ message: "Product added successfully", product: result.product });
        } catch (err) {
            console.error("Add Product Error:", err.message);
            res.status(500).send("Failed to add product");
        }
    }

    // Update product cost
    async updateProduct(req, res, next) {
        try {
            const { productId } = req.params;
            const { newCost } = req.body;

            const result = await this.productRepo.updateProduct(productId, newCost);

            if (!result) return res.status(404).send("Product not found");

            res.status(200).send({ message: "Product updated successfully", product: result });
        } catch (err) {
            console.error("Update Product Error:", err.message);
            res.status(500).send("Failed to update product");
        }
    }

    // Delete a product
    async deleteProduct(req, res, next) {
        try {
            const { productId } = req.params;
            const result = await this.productRepo.deleteProduct(productId);

            if (!result) return res.status(404).send("Product not found");

            res.status(200).send({ message: "Product deleted successfully", product: result });
        } catch (err) {
            console.error("Delete Product Error:", err.message);
            res.status(500).send("Failed to delete product");
        }
    }

    // Get a single product by ID
    async getProductById(req, res, next) {
        try {
            const { productId } = req.params;
            const result = await this.productRepo.getProductById(productId);

            if (!result) return res.status(404).send("Product not found");

            res.status(200).send(result);
        } catch (err) {
            console.error("Get Product Error:", err.message);
            res.status(500).send("Failed to fetch product");
        }
    }

    // Get all products
    async getAllProducts(req, res, next) {
        try {
            const result = await this.productRepo.getAllProducts();
            res.status(200).send(result);
        } catch (err) {
            console.error("Get All Products Error:", err.message);
            res.status(500).send("Failed to fetch products");
        }
    }
    // In ProductController
    async addProductReview(req, res, next) {
        try {
            const { productId } = req.params;
            const reviewData = req.body;
            

            const result = await this.productRepo.addReview(reviewData, productId);

            if (!result) return res.status(404).send("Product not found");

            res.status(201).send({ message: "Review added successfully", product: result });
        } catch (err) {
            console.error("Add Review Error:", err.message);
            res.status(500).send("Failed to add review");
        }
    }


    // Filter products by price
    async filterProducts(req, res, next) {
        try {
            const { minPrice, maxPrice } = req.query;
            const result = await this.productRepo.filterdata(minPrice, maxPrice);

            if (!result || result.length === 0) return res.status(404).send("No products found in this price range");

            res.status(200).send(result);
        } catch (err) {
            console.error("Filter Products Error:", err.message);
            res.status(500).send("Failed to filter products");
        }
    }
    //top average reating Author
    async topAuthers(req,res,next) {
        try {
            const top = await this.productRepo.getProductsWithAverageRating();
            res.status(200).send(top);
        } catch (error) {
            console.log(error);
            res.status(500).send("Failed to filter products");

        }
    }
}
