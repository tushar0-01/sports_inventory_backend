const express=require("express")
const app = express();

const customerRoutes = require('./customer/v1');
const dealerRoutes = require('./dealer/v1')
const adminroutes = require('./admin/v1')
app.use('/customer/v1',customerRoutes)
app.use('/dealer/v1',dealerRoutes)
app.use('/admin/v1',adminroutes)


module.exports=app
