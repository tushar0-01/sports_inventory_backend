const mongoose=require('mongoose')
const customerschema=new mongoose.Schema({
    customerName:{
        type:String,
        required:true
    },
    phone:{
        type:Number,
        required:true
    },
    email:{
        type:String,
        required:true
    },
    // address:{
    //     state:{type:String},
    //     city:{type:String},
    //     street:{type:String},
    //     pincode:{type:Number}
    // },
    // gender:{
    //     enum:["M","F"]
    // },
    // isActive:{
    //     type:Boolean
    // },
    // mpin:{
    //     type:String,
    // }
}, {timestamps:true})



module.exports.customerModel= mongoose.model('customer',customerschema)
