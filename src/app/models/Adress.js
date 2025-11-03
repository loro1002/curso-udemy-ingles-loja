import mongoose from "mongoose";

const AdressSchema = new mongoose.Schema(
  {
    id: String,
    street: {
      type: String,
      default: "",
    },
    city: {
      type: String,
      default: "",
    },
    state: {
      type: String,
      default: "",
    },
    zip: {
      type: String,
      default: "",
    },
    country: {
      type: String,
      default: "",
    },
  },
  { timestamps: true }
);

export default mongoose.model("Address", AdressSchema);
