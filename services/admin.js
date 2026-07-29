const {adminModel} = require('../models/admin-model');
const { ResponseHandler }=require('../helper/response-handler');
const { jwtauthmiddleware,generatetoken } = require('../middleware/auth');
const { productModel } = require('../models/product-model');
class adminService{
    async signUp(input) {
            try {
                
                //  const adminRecord = input
                const {email , password} = input;
                const existingadmin = await adminModel.findOne({email:email})
                if(existingadmin){
                    throw new Error("ADMIN ALREADY EXIST")
                }
                if (!password) {
                throw new Error("PASSWORD IS REQUIRED")
                }
                const adminRecord = await adminModel.create(input)
                return { adminRecord };
    
            } catch (error) {
                // Throw any caught errors during the process
                throw error;
            }
    }

    async loginAdmin(input) {
        try {
            console.log("input from login service---------------",input);
            const { email, password } = input;
            console.log("---------------------",email,password);
            const admin = await adminModel.findOne({ email:email });
            if (!admin) {
                throw new Error("INVALID EMAIL OR PASSWORD");
            }
            const isMatch = await admin.comparePassword(password);
            if (!isMatch) {
                throw new Error("INVALID EMAIL OR PASSWORD");
            }
            const token = generatetoken({
                email: admin.email
            });
            // delete password before returning dealer record
            const adminData = admin.toObject();
            delete adminData.password;
            return {
                admin: adminData,
                token
            };
        } catch (error) {
            throw error;
        }
    }

    async updatePassword(email,input){
        try{
            const { password, newpassword }=input;
            const admin = await adminModel.findOne({ email:email });
            if (!admin) {
                throw new Error("INVALID ADMIN");
            }
            const isMatch = await admin.comparePassword(password);
            if (!isMatch) {
                throw new Error("INVALID PASSWORD");
            }
            const newadmin=await adminModel.findOneAndUpdate({email:email},{$set :   {password:newpassword}})
            return { newadmin }
        }catch(error){
            throw error
        }
    }

    async addproduct(input){
        try{
            
            const productRecord = await productModel.create(input)
            return { productRecord }
        }catch(error){
            throw error
        }
    }

    async getDealersList(input) {
            try {
                
                const dealers=await dealerModel.find({});
                
                if(!dealers){
                    throw new error("DEALERS NOT FOUND");
                }
                return { dealers }
    
            } catch (error) {
                throw error;
            }
        }
}


module.exports.adminService=new adminService()