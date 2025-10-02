
const express=require('express');

const hostRo=express.Router();
//core module
const path=require('path');
//local module
const rootDir=require('../utils/path');



hostRo.get('/add-home',(req,res,next)=>{
  res.render('add',{title:'Register',heading:'Register your home here:'})
});
const home=[];
hostRo.post('/add-home',(req,res,next)=>{
  // console.log(req.body,req.body.username);
  home.push(req.body);
  console.log(home);
  res.render('host-home',{heading:'home register sucessfully',title:'your home'});
});
exports.hostRo=hostRo;
exports.home=home;