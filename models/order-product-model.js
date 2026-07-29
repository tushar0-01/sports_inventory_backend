const mongoose=require('mongoose')
const orderProductModel=mongoose.Schema({
    productId:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"product",
        require:true
    },
    customerId:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"customer",
        require:true
    },
    dealerId:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"dealer",
        require:true
    },
    status:{
        enum:["pending","complete"],
        require:true
    }
}, {timestamps:true})




module.exports.orderProductModel=mongoose.model('orderProduct',orderProductModel)
