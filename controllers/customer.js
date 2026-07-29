const { ResponseHandler } = require("../helper/response-handler");
const { customerService } = require("../services/customer");

class customerController {

    async customerSignUp(req, res) {
        try {
            const serviceResponse = await customerService.signUp(req.body);
            return ResponseHandler.sendSuccess(res, 200, "Sign up success", serviceResponse);
        } catch (error) {
            console.log(error);

            switch (error.message) {
                case "USER ALREADY EXIST":
                    return ResponseHandler.errorResponse(res, 400, "This user already exist");

                case "PASSWORD IS REQUIRED":
                    return ResponseHandler.errorResponse(res, 400, "Please enter password");

                default:
                    return ResponseHandler.errorResponse(res, 500, "Internal Server Error");
            }
        }
    }

    async customersendOtp(req, res) {
        try {
            console.log("===============.", req.body);

            const response = await customerService.sendOtp(req.body);
            return ResponseHandler.sendSuccess(res, 200, "Otp generated", response);

        } catch (error) {
            console.log(error);

            switch (error.message) {
                case "USER DOES NOT EXIST":
                    return ResponseHandler.errorResponse(res, 400, "The mobile number is not registered with us");

                default:
                    return ResponseHandler.errorResponse(res, 500, "Internal Server Error");
            }
        }
    }

    async customerLogin(req, res) {
        try {

            console.log("------------------->",req.user);
            
            const response = await customerService.login(req.body);
            return ResponseHandler.sendSuccess(res, 200, "Login successfully", response);

        } catch (error) {
            console.log(error);
            
        
            switch (error.message) {
                case "USER DOES NOT EXIST":
                    return ResponseHandler.errorResponse(res, 400, "The mobile number is not registered with us");

                case "OTP NOT FOUND":
                    return ResponseHandler.errorResponse(res, 400, "Otp not found");

                case "OTP EXPIRED":
                    return ResponseHandler.failResponse(res, 404, "Otp has expired");

                case "INVALID OTP":
                    return ResponseHandler.errorResponse(res, 400, "Invalid otp");

                default:
                    return ResponseHandler.errorResponse(res, 500, "Internal Server Error");
            }
        }
    }

    async customerEditUserDetails(req, res) {
        try {
            const phone = req.user.phone;

            const response = await customerService.editUserdetails(phone, req.body);

            return ResponseHandler.sendSuccess(res, 200, "User details updated", response);

        } catch (error) {
            console.log(error);

            switch (error.message) {
                case "CUSTOMER NOT FOUND":
                    return ResponseHandler.errorResponse(res, 400, "The user is not registered with us");

                default:
                    return ResponseHandler.errorResponse(res, 500, "Internal Server Error");
            }
        }
    }

    async customerGetUserDetails(req, res) {
        try {
            const { phone = ''}=req.user
            const response = await customerService.getUserDetails(phone);
            return ResponseHandler.sendSuccess(res, 200, "Read user detail ",response);

        } catch (error) {
            console.log(error);

            switch (error.message) {
                case "CUSTOMER NOT FOUND":
                    return ResponseHandler.errorResponse(res, 400, "The customer is not registered with us");

                default:
                    return ResponseHandler.errorResponse(res, 500, "Internal Server Error");
            }
        }
    }
}

module.exports.customerController = new customerController();