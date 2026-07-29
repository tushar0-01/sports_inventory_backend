const { ResponseHandler } = require("../helper/response-handler");

const {adminService} = require('../services/admin')

class adminController{
     async adminSignUp(req, res) {
            try {
                const serviceResponse = await adminService.signUp(req.body)
                return ResponseHandler.sendSuccess(res,200,'Admin created',serviceResponse);
            } catch (error) {
                // Log the error and send a generic bad implementation response if an error occurs
                console.log(error);
                switch (error.message) {
                    case 'ADMIN ALREADY EXIST':
                        return ResponseHandler.errorResponse(res,400,"This admin already exist");
                    case 'PASSWORD IS REQUIRED':
                        return ResponseHandler.errorResponse(res,400,"please enter password");
                    default:
                        return ResponseHandler.errorResponse(res,500,"Internal Server Error");
                }
            }
        }

        async adminLogin(req,res){
            try{
                console.log("input from login controller---------------",req.body);
                const response = await adminService.loginAdmin(req.body)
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
        async adminUpdatePassword(req,res){
            try{
                const {email  = ''} = req.user
                const response = await adminService.updatePassword(email,req.body)
                return ResponseHandler.sendSuccess(res,200,"password updated successfully",response)
            }catch(error){
                console.log(error);
                switch(error.message){
                    case 'INVALID ADMIN':
                        return ResponseHandler.errorResponse(res,400,"the admin does not exist");
                    case 'INVALID PASSWORD':
                        return ResponseHandler.errorResponse(res,400,"the password is incorrect");
                    default:
                        return ResponseHandler.errorResponse(res,500,"Internal Server Error");
                }
            }
        }
        
        async addProduct(req, res) {
            try {
                const serviceResponse = await adminService.addproduct( req.body)
                return ResponseHandler.sendSuccess(res,200,'product record created successfully',serviceResponse);
            } catch (error) {
                console.log(error);
                switch (error.message) {
                    default:
                        return ResponseHandler.errorResponse(res,500,"Internal Server Error");
                }
            }
        }
        async getDealersList(req, res) {
            try{
                console.log("........................../////////////////")
                const response = await adminService.getDealersList();
                return ResponseHandler.sendSuccess(res, 200, "Read dealer details ",response);
            }catch(error){
                console.log(error);
                switch(error.message){
                    case 'DEALERS NOT FOUND':
                        return ResponseHandler.errorResponse(res,400,"no dealers found");
                    default:
                        return ResponseHandler.errorResponse(res,500,"Internal Server Error");
              }
            }
        }
    }
module.exports.adminController = new adminController() 