import mongoose, { Schema } from "mongoose";

interface ISpice{
    name: string,
    source: string,
    profile: string,
    colour: string,
    texture: string,
    capsaicin: boolean,
    products: IProduct[]
}

interface IProduct {
    name: string,
    price: number,
    quantity: String,
}

const productSchema: Schema = new Schema({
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
const spiceSchema: Schema = new Schema({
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


const Spice = mongoose.model<ISpice>("Spice", spiceSchema);
export default Spice;