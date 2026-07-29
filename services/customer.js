const {customerModel} = require('../models/customer-model');
const { otpModel } = require('../models/otp-model');
const { ResponseHandler }=require('../helper/response-handler');
const { jwtauthmiddleware,generatetoken } = require('../middleware/auth')
class customerService{
    async signUp(input) {
        try {
           
            console.log("------------------->",customerModel);
            
            //  const customerRecord = input
            const {phone,email} = input;
            const existingcustomer = await customerModel.findOne({$or:[{email:email} ,{phone:phone}]})
            if(existingcustomer){
                throw new Error("USER ALREADY EXIST")
            }
            const customerRecord = await customerModel.create(input)
            return { customerRecord };

        } catch (error) {
            // Throw any caught errors during the process
            throw error;
        }
    }

    async sendOtp(input){
        try{

            console.log("input from login service---------------",input);
            
            const { phone }=input;
            const exist=await customerModel.findOne({phone})
            if(!exist){
                throw new Error("USER DOES NOT EXIST")
            }
            await otpModel.deleteOne({ phone });
            const otp = Math.floor(100000 + Math.random() * 900000); // 6-digit OTP
            const otpRecord=await otpModel.create({
                phone:exist.phone,
                otp:otp
            })
            return {otpRecord };

        }catch(error){
            throw error;
        }
    }

    async login(input){
        try{
            
        const {phone,otp}=input;
        const otpData = await otpModel.findOne({ phone });
        if (!otpData) {
            throw new error("OTP NOT FOUND")
        }
        const currentTime = Date.now();
        const otpCreatedTime = otpData.createdAt.getTime();
        const diff = currentTime - otpCreatedTime;
        if (diff > 5 * 60 * 1000) {
            console.log("otp expired error");
            
            throw new Error("OTP EXPIRED")
        }
        if(otpData.otp!=otp){
           throw new error("INVALID OTP")
        }
        const payload={
            phone
        }
        const token=generatetoken(payload);
        return { token };
        }catch(error){
            throw error;
        }
    }

    async getUserDetails(input) {
        try {
            
            const customerdata=await customerModel.findOne({phone:input});
            
            if(!customerdata){
                throw new error("CUSTOMER NOT FOUND");
            }
            return { customerdata }

        } catch (error) {
            throw error;
        }
    }

    async editUserdetails(phone,data){
        try{
            const updatedCustomer = await customerModel.findOneAndUpdate({ phone:phone },data,
        {
            new: true,
            runValidators: true
        });
        if (!updatedCustomer) {
            throw new Error("CUSTOMER NOT FOUND");
        }
        return { updatedCustomer };
        }catch(error){
            throw error;
        }
    }

}
module.exports.customerService=new customerService()
