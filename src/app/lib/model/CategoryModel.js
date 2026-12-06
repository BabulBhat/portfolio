import mongoose from "mongoose";

const CategoryModel = mongoose.Schema(
  {
    categoryname: {
      type: String,
      required: true,
      trim: true,
    },
  },
  {
    timestamps: true,
  },
);

export const CategorySchema =
  mongoose.models.categorys || mongoose.model("categorys", CategoryModel);
