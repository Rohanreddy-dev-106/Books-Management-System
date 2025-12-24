import productModel from "../models/products.schema.js";
import reviewModel from "../models/reviews.schema.js";

export default class ProductsRepo {

    async addproducts(product) {
        try {
            const newProduct = new productModel(product); 
            await newProduct.save();
            return { message: "product is added", product: newProduct };
        } catch (error) {
            console.log(error);
        }
    }

    async updateProduct(product_id, newcost) {
        try {
            const update = await productModel.findByIdAndUpdate(
                product_id,
                { $set: { Cost: newcost } },
                { new: true }
            );
            return update;
        } catch (error) {
            console.log(error);
        }
    }

    async deleteProduct(product_id) {
        try {
            const deleted = await productModel.findByIdAndDelete(product_id);
            return deleted;
        } catch (error) {
            console.log(error);
        }
    }

  async getProductById(product_id) {
    try {
      
        if (!mongoose.Types.ObjectId.isValid(product_id)) {
            console.log("Invalid product ID:", product_id);
            return null;
        }

        const product = await productModel.findById(product_id);
        return product;
    } catch (error) {
        console.log(error);
    }
}

    async getAllProducts() {
        try {
            const product_s = await productModel.find();
            return product_s;
        } catch (error) {
            console.log(error);
        }
    }

    async addReview(review, id) {
        try {
            const Review = new reviewModel(review);
            await Review.save();

            const addreview = await productModel.findByIdAndUpdate(
                id,
                { $push: { Reviews: Review._id } },
                 { new: true }
            );

            return addreview;
        } catch (error) {
            console.log(error);
        }
    }

    async getProductsWithAverageRating() {
        try {
            const Avgrating = await productModel.aggregate([
                { $unwind: "$Reviews" },
                {
                    $lookup: {
                        from: "reviews",
                        localField: "Reviews",
                        foreignField: "_id",
                        as: "reviewDetails"
                    }
                },
                { $unwind: "$reviewDetails" },
                {
                    $group: {
                        _id: "$Author",
                        avrage: { $avg: "$reviewDetails.rating" },
                        totalReviews: { $sum: 1 }
                    }
                },

                { $sort: { avrage: -1 } }

            ]);

            return Avgrating;
        }
        catch (error) {
            console.log(error);

        }
    }
    async filterdata(minprise, maxprise) {
        try {
            const filter = await productModel.find({
                $and: [{ Cost: { $gte: parseInt(minprise) } },
                { Cost: { $lte: parseInt(maxprise) } }]

            })
            return filter;
        } catch (error) {
            console.log(error);

        }
    }
}
