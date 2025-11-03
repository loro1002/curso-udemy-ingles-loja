import mongoose from "mongoose";

const UserSchema = new mongoose.Schema(
  {
    id: String,
    name: String,
    email: String,
    password: String,
    role: {
      type: String,
      enum: ["customer", "admin"],
      default: "customer",
    },
    photo: {
      type: String,
      default: "https://i.ibb.co/4pDNDk1/avatar.png",
    },
    phone: String,
    addressId: {
      type: String,
      ref: "Address",
      required: true,
    },
  },
  { timestamps: true }
);

export default mongoose.model("User", UserSchema);
