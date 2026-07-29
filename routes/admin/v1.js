const express = require('express');
const router = express.Router();
const {adminController} = require('../../controllers/admin');
const { jwtauthmiddleware } = require('../../middleware/auth');
const { validateRequest } =require('../../middleware/validator');
const { signupSchema ,loginSchema,updatePasswordSchema} = require('../../validator/admin');


// sign up admin 
router.post('/sign_up',validateRequest(signupSchema), adminController.adminSignUp);
router.post('/login',validateRequest(loginSchema),adminController.adminLogin);
router.put('/update_password',validateRequest(updatePasswordSchema),jwtauthmiddleware,adminController.adminUpdatePassword);
router.post('/add_product',jwtauthmiddleware,adminController.addProduct);
router.get('/getdealerslist',jwtauthmiddleware,adminController.getDealersList);







module.exports = router