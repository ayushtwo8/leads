import mongoose, { Document, Schema } from "mongoose";
const projectSchema = new Schema({
    name: {
        type: String,
        required: true,
        trim: true,
    },
    description: {
        type: String,
        required: true,
    },
    image: {
        type: String,
        required: true,
    },
}, {
    timestamps: true,
});
export default mongoose.model("Project", projectSchema);
//# sourceMappingURL=Project.js.map