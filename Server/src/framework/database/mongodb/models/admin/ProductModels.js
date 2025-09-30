import { Schema, model } from "mongoose";

const productSchema = new Schema({
    name: {
        type: String,
        required: true,
    },
    description: {
        type: String,
    },
    online: {
        type: Boolean,
        default: true, // Indicates if the product is available online or offline
    },
    category: {
        type: String,
    },
    image: {
        type: String, // URL or path for the product image
    },
    sellerId: {
        type: Schema.Types.ObjectId,
        ref: "Seller", // References the Seller schema
        required: true,
    },
    promocode: {
        type: String, // Promo code for the product
    },
    promoCodeExpiration: {
        type: Date, // Expiration date for the promo code
    },
    redirectionUrl: {
        type: String, // URL for redirection
    },
    redirectionCount: {
        type: Number,
        default: 0, // Tracks how many times redirection occurs
    }
});

const Product = model("Product", productSchema);
export default Product;
