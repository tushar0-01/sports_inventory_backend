const express = require('express');
const router = express.Router();
const {dealerController} = require('../../controllers/dealer');
const { jwtauthmiddleware } = require('../../middleware/auth');



// sign up admin 
router.post('/sign_up', dealerController.dealerSignUp)
router.post('/login',dealerController.dealerLogin)
router.put('/update_password',jwtauthmiddleware,dealerController.dealerUpdatePassword);
router.put('/getdetails',jwtauthmiddleware,dealerController.getDealerDetails);
router.get('/getdealerslist',jwtauthmiddleware,dealerController.getDealersList);
router.post('/add_product', jwtauthmiddleware, dealerController.addProduct);




module.exports = router