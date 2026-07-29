const mongoose=require('mongoose')
const otpModel=mongoose.Schema({
    otp:{
        type:Number
    },
    phone:{
        type:Number
    }
},{timestamps:true})





module.exports.otpModel=mongoose.model('otp',otpModel)