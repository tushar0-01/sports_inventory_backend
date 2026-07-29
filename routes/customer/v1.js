const express = require('express');
const router = express.Router();
const {customerController} = require('../../controllers/customer');
const { jwtauthmiddleware } = require('../../middleware/auth');
const { validateRequest } =require('../../middleware/validator');
const { signupSchema , sendotp, loginSchema} = require('../../validator/customer');



// sign up admin 
router.post('/sign_up',validateRequest(signupSchema),customerController.customerSignUp);
router.post('/send_otp',validateRequest(sendotp),customerController.customersendOtp);
router.post('/login',validateRequest(loginSchema),customerController.customerLogin);
router.put('/edituserdetails',jwtauthmiddleware,customerController.customerEditUserDetails)
router.get('/user',jwtauthmiddleware,customerController.customerGetUserDetails)

module.exports = router