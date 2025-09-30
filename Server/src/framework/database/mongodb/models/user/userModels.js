import { Schema, model } from "mongoose";

const userSchema = new Schema({
    name: {
        type: String,
        required: true,
    },
    email: {
        type: String,
        required: true,
        unique: true,
    },
    image: {
        type: String,
    },
    verified: {
        type: String,
        enum: ['false', 'processing', 'true'], // stages of verification
        default: 'false', // starts as false
    },
    cardOption: {
        type: Boolean,
        default: false, // indicates if the card option is enabled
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
        type: [String], // an array to store URLs or paths of company documents
    },
    pushNotification: {
        type: Boolean,
        default: true, // default value is true for push notifications
    },
    emailNotification: {
        type: Boolean,
        default: true, // default value is true for email notifications
    }
});

const User = model("User", userSchema);
export default User;
