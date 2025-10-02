const express=require('express');
const authRo=express.Router();
//core module
// const path=require('path');
//local module
// const rootDir=require('../utils/path');
// const {home}=require('./host');
const authController=require('../controllers/auth');




authRo.get('/login',authController.getLogin);
authRo.get('/signUp',authController.getSignUp);
authRo.post('/signUp',authController.postSignUp);

authRo.post('/login',authController.postLogin);
authRo.post('/logout',authController.postlogout);

module.exports=authRo;