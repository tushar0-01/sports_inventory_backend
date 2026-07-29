const mongoose=require('mongoose')
const dealerProductModel= new mongoose.Schema({
    productId:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"product",
        require:true
    },
    dealerId:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"dealer",
        require:true
    },
    availableQuantity:{
        type:Number,
        require:true
    }
}, {timestamps:true})




module.exports.dealerProductModel=mongoose.model('dealerProduct',dealerProductModel)
