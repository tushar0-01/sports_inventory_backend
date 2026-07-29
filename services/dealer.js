const {dealerModel} = require('../models/dealer-model')
const { jwtauthmiddleware,generatetoken } = require('../middleware/auth');
const { productModel } = require('../models/product-model');
const { dealerProductModel } = require('../models/dealer-product-model');

class dealerService{
    async signUp(input) {
        try {
            const { email, password } = input;
            
            const existingDealer = await dealerModel.findOne({ email:email })
            if (existingDealer) {
                throw new Error("DEALER ALREADY EXISTS")
            }
            if (!password) {
                throw new Error("PASSWORD IS REQUIRED")
            }
            const dealerRecord = await dealerModel.create(input)
            return { dealerRecord };
        } catch (error) {
            throw error;
        }
    }

    async login(input) {
        try {
            const { email, password } = input;
            const dealer = await dealerModel.findOne({ email });
            if (!dealer) {
                throw new Error("INVALID EMAIL OR PASSWORD");
            }
            const isMatch = await dealer.comparePassword(password);
            
            if (!isMatch) {
                throw new Error("INVALID EMAIL OR PASSWORD");
            }
            const token = generatetoken({
                email: dealer.email,
                dealerid: dealer._id
            });
            const dealerData = dealer.toObject();
            delete dealerData.password;
            return {
                dealer: dealerData,
                token
            };
        } catch (error) {
            throw error;
        }
    }
    async getDealerDetails(input) {
        try {
           
            const dealerdata=await dealerModel.findOne({email:input});
            if(!dealerdata){
                throw new error("DEALER NOT FOUND");
            }
            return { dealerdata }

        } catch (error) {
            // Throw any caught errors during the process
            throw error;
        }
    }

    async getDealersList(input){
            try{
                const { state,city }=input;
                const dealers = await dealerModel.find({ 'address.state':state, 'address.city':city });
                if(!dealers){
                    throw new Error("NO DEALER FOUND");
                }
                dealers.forEach(dealer => {
                    delete dealer.password;
                });
                return { dealers }
            }catch(error){
                throw error
            }
    }

    async updatePassword(email,input){
        try{
            
            const { password, newpassword }=input;
            const dealer = await dealerModel.findOne({ email:email });
            if (!dealer) {
                throw new Error("INVALID DEALER");
            }
            const isMatch = await dealer.comparePassword(password);
            if (!isMatch) {
                throw new Error("INVALID PASSWORD");
            }
            const newdealer=await dealerModel.findOneAndUpdate({email:email},{$set:    {password:newpassword}})
            return { newdealer }
        }catch(error){
            throw error
        }
    }

    async addProduct(dealerid,input){
        try{
            console.log("input from add product service---------------",dealerid);
            const { productid , quantity} = input;
            if(!productid || !quantity){
                throw new Error("INVALID PRODUCTID OR QUANTITY");
            }
            const product = await dealerProductModel.create({
                productId:productid,
                dealerId:dealerid,
                availableQuantity:quantity
            })
            console.log("-----------///////////////",product);
            return {product}
        }catch(error){
            throw error
        }
    }
}
module.exports.dealerService=new dealerService()
