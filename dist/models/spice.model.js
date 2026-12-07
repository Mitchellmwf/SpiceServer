import mongoose, { Schema } from "mongoose";
const productSchema = new Schema({
    name: {
        type: String, required: true
    },
    price: {
        type: Number, required: true
    },
    quantity: {
        type: String, required: true
    }
});
// define schema
const spiceSchema = new Schema({
    name: {
        type: String, required: true
    },
    source: {
        type: String, required: true
    },
    profile: {
        type: String, required: true
    },
    colour: {
        type: String, required: true
    },
    texture: {
        type: String, required: true
    },
    capsaicin: {
        type: Boolean, required: true
    },
    products: [productSchema]
});
const Spice = mongoose.model("Spice", spiceSchema);
export default Spice;
