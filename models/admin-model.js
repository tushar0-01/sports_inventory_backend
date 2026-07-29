const mongoose=require('mongoose')
const bcrypt=require("bcrypt")

const adminschema=new mongoose.Schema({
    email:{
        type:String,
        required:true
    },
     password:{
        type:String,
        required:true
    },
    
    type:{
        enum:["admin","subAdmin"]
    }
    
}, {timestamps:true})


adminschema.methods.comparePassword = async function (enteredPassword) {
  return await bcrypt.compare(enteredPassword, this.password);
};

adminschema.pre("save", async function () {
  this.password = await bcrypt.hash(this.password, 10);
});

adminschema.pre("findOneAndUpdate", async function () {
        const update = this.getUpdate();
        if (update.password) {
            update.password = await bcrypt.hash(update.password, 10);
        }
        if (update.$set?.password) {
            update.$set.password = await bcrypt.hash(update.$set.password, 10);
        }
});



module.exports.adminModel= mongoose.model('admin',adminschema)
