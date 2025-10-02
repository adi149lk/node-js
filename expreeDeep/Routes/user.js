const express=require('express');
const userRo=express.Router();
//core module
const path=require('path');
//local module
const rootDir=require('../utils/path');
const {home}=require('./host');




userRo.get('/',(req,res,next)=>{
  console.log("from user",home);
  res.render('home',{home:home,title:'home',heading:'welcome to air nbn'});
});
module.exports=userRo;