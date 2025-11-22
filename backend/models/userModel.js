import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
    {
        name: { type: String, required: true },
        email: { type: String, required: true, unique: true },
        password: { type: String, required: true },

        posts: [
            {
                title: String,
                content: String,
                createdAt: { type: Date, default: Date.now },
            },
        ],

        blogs: [
            {
                title: String,
                body: String,
                tags: [String],
                published: { type: Boolean, default: false },
                createdAt: { type: Date, default: Date.now },
            },
        ],

        tasks: [
            {
                title: String,
                description: String,
                completed: { type: Boolean, default: false },
                dueDate: Date,
            },
        ],
    },
    { timestamps: true }
);

const userModel = mongoose.models.user || mongoose.model("user", userSchema);
export default userModel;