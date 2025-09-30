import { Schema, model } from "mongoose";

const sellerSchema = new Schema({
    name: {
        type: String,
        required: true,
    },
    description: {
        type: String,
    },
    location: {
        type: String,
    },
    email: {
        type: String,
        required: true,
        unique: true,
    },
    password: {
        type: String,
        required: true,
    },
    logo: {
        type: String, // URL or path for the seller's logo
    },
    bannerImage: {
        type: String, // URL or path for the banner image
    },
    webUrl: {
        type: String, // URL for the seller's website
    },
    category: {
        type: [String], // Array of categories the seller belongs to
        default: [], // Initialize with an empty array if not provided
    }
});

const Seller = model("Seller", sellerSchema);
export default Seller;
