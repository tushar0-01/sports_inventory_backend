const { ResponseHandler } = require("../helper/response-handler");

const {dealerService} = require('../services/dealer')

class dealerController{
async dealerSignUp(req, res) {
        try {
           
            const serviceResponse = await dealerService.signUp(req.body)
            return ResponseHandler.sendSuccess(res,200,'Sign up success',serviceResponse);
        } catch (error) {
            console.log(error);
            switch (error.message) {
                case 'DEALER ALREADY EXISTS':
                    return ResponseHandler.errorResponse(res,400,"This dealer already exist");
                    case "PASSWORD IS REQUIRED":
                    return ResponseHandler.errorResponse(res, 400, "Please enter password");
                default:
                    return ResponseHandler.errorResponse(res,500,"Internal Server Error");
            }
        }
    }

    async dealerLogin(req,res){
            try{
                const response = await dealerService.login(req.body)
                return ResponseHandler.sendSuccess(res,200,"login successfully and token generated",response)
            } catch(error){
                console.log(error);
                switch (error.message) {
                    case 'INVALID EMAIL OR PASSWORD':
                        return ResponseHandler.errorResponse(res,400,"the email or password is incorrect");
                    default:
                        return ResponseHandler.errorResponse(res,500,"Internal Server Error");
                }
            }
        }

        async getDealerDetails(req, res) {
        try {
            const { email = ''}=req.user
            const response = await dealerService.getDealerDetails(email);
            return ResponseHandler.sendSuccess(res, 200, "Read dealer detail ",response);

        } catch (error) {
            console.log(error);

            switch (error.message) {
                case "DEALER NOT FOUND":
                    return ResponseHandler.errorResponse(res, 400, "The dealer is not registered with us");

                default:
                    return ResponseHandler.errorResponse(res, 500, "Internal Server Error");
            }
        }
    }
        async dealerUpdatePassword(req,res){
            try{
                const {email  = ''} = req.user
                const response = await dealerService.updatePassword(email,req.body)
                return ResponseHandler.sendSuccess(res,200,"password updated successfully",response)
            }catch(error){
                console.log(error);
                switch(error.message){
                    case 'INVALID DEALER':
                        return ResponseHandler.errorResponse(res,400,"the dealer does not exist");
                    case 'INVALID PASSWORD':
                        return ResponseHandler.errorResponse(res,400,"the password is invalid");
                    default:
                        return ResponseHandler.errorResponse(res,500,"Internal Server Error");
                }
            }
        }

    async getDealersList(req,res){
            try{
                const response = await dealerService.getDealersList(req.body);
                return ResponseHandler.sendSuccess(res,200,"dealer's list shown successfully",response)
            }catch(error){ 
                switch(error.message){
                    case 'NO DEALER FOUND':
                        return ResponseHandler.errorResponse(res,400,"No dealer exist in this city or state");
                    default:
                        return ResponseHandler.errorResponse(res,500,"Internal Server Error");
                }
            }
        }

        async addProduct(req,res){
            try{
                const {dealerid=''} = req.user
                console.log("...................",dealerid);
                const response = await dealerService.addProduct(dealerid,req.body);
                return ResponseHandler.sendSuccess(res,200,"product added successfully",response)
            }catch(error){ 
                switch(error.message){
                    case 'INVALID PRODUCTID OR QUANTITY':
                        return ResponseHandler.errorResponse(res,400,"product id and quatity cannot be empty");
                    default:
                        return ResponseHandler.errorResponse(res,500,"Internal Server Error");
                }
            }
        }

}






    module.exports.dealerController = new dealerController() 