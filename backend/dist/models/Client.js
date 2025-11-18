import mongoose, { Document, Schema } from 'mongoose';
const clientSchema = new Schema({
    name: {
        type: String,
        required: true,
        trim: true,
    },
    description: {
        type: String,
        required: true,
    },
    designation: {
        type: String,
        required: true,
        trim: true,
    },
    image: {
        type: String,
        required: true,
    },
}, {
    timestamps: true,
});
export default mongoose.model("Client", clientSchema);
//# sourceMappingURL=Client.js.map