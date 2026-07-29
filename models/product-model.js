const mongoose=require('mongoose')

const productschema=new mongoose.Schema({
    productName:{
        type:String
    },
    price:{
        type:Number
    },
    category:{
        enum:["cricket","football","badminton"]
    },
    isActive:{
        type:Boolean
    }
    
}, {timestamps:true})





 module.exports.productModel=mongoose.model('product',productschema)