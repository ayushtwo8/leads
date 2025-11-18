import mongoose, { Document, Schema } from "mongoose";
const subscriberSchema = new Schema({
    email: {
        type: String,
        required: true,
        unique: true,
        trim: true,
        lowercase: true,
    },
}, {
    timestamps: true,
});
export default mongoose.model("Subscriber", subscriberSchema);
//# sourceMappingURL=Subscriber.js.map