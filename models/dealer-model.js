const mongoose=require('mongoose')
const bcrypt=require("bcrypt");
const { string } = require('joi');
const dealerschema=new mongoose.Schema({
    dealerName:{
        type:String,
        required:true
    },
    email:{
        type:String,
        required:true
    },
     password:{
        type:String,
        required:true
    },
    address:{
        state:{type:String,required: true,lowercase:true,trim:true},
        city:{type:String,required: true,lowercase:true,trim:true},
        pincode:{type:String,required: true,trim:true},
        street:{type:String}
    },
    gender:{
        enum:["M","F"]
    },
    isActive:{
        type:Boolean
    },
    
}, {timestamps:true})


dealerschema.methods.comparePassword = async function (enteredPassword) {
  return await bcrypt.compare(enteredPassword, this.password);
};

dealerschema.pre("save", async function () {
  this.password = await bcrypt.hash(this.password, 10);
});

dealerschema.pre("findOneAndUpdate", async function () {
        const update = this.getUpdate();
        if (update.password) {
            update.password = await bcrypt.hash(update.password, 10);
        }
        if (update.$set?.password) {
            update.$set.password = await bcrypt.hash(update.$set.password, 10);
        }
});


module.exports.dealerModel= mongoose.model('dealer',dealerschema)
