const express=require('express');
const userRo=express.Router();
//core module
// const path=require('path');
//local module
// const rootDir=require('../utils/path');
// const {home}=require('./host');
const homeController=require('../controllers/user');




userRo.get('/home-list',homeController.getHome);
userRo.get('/bookings',homeController.bookings);
userRo.get('/favourity',homeController.fav);
userRo.post('/favourity',homeController.pFav);
userRo.get('/resrve',homeController.res);
userRo.get('/',homeController.index);
userRo.get('/homes/:homeId',homeController.details);
userRo.post('/fav/delete/:homeId',homeController.delId);
module.exports=userRo;