const { number } = require("joi");
const mongoose = require("mongoose");
const schema = mongoose.Schema;

const listingSchema = new schema({
    title: { 

        type: String,
        required:true,
    },
    description: String,
    image:{ 
        type: String,
        set:(v)=>
            v===""? 
            "https://images.unsplash.com/photo-1561045439-ce8ec5bc42f8?ixlib=rb-1.2.1&q=80&fm=jpg&crop=entropy&cs=tinysrgb&w=1080&fit=max&ixid=eyJhcHBfaWQiOjEyMDd9" : v,
        
    },
    price: Number,
    location: String,
    country: String,
    reviews:[
        {
            type: schema.Types.ObjectId,
            ref: "Reviews",
        },
    ],
});

const Listing = mongoose.model("Listing",listingSchema);
module.exports=Listing;