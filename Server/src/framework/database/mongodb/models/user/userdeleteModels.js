import { Schema, model } from "mongoose";

// Schema for deleted users
const deletedUserSchema = new Schema({
    name: {
        type: String,
        required: true,
    },
    email: {
        type: String,
        required: true,
    },
    image: {
        type: String,
    },
    verified: {
        type: String,
        enum: ['false', 'processing', 'true'],
    },
    cardOption: {
        type: Boolean,
    },
    fcmtoken: {
        type: String,
    },
    companyName: {
        type: String,
    },
    companyEmail: {
        type: String,
    },
    companyDocuments: {
        type: [String],
    },
    deletedAt: {
        type: Date,
        default: Date.now, // store the time of deletion
    },
    
});

// Create the DeletedUser model
const DeletedUser = model("DeletedUser", deletedUserSchema);

export default DeletedUser;
