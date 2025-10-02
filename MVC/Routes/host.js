
const express=require('express');

const hostRo=express.Router();
//core module
// const path=require('path');
//local module
// const rootDir=require('../utils/path');
const homeControllers=require('../controllers/host');



hostRo.get('/add-home',homeControllers.addHome);

hostRo.post('/add-home',homeControllers.hostHome);
hostRo.get('/hth',homeControllers.gethtHome);
hostRo.get('/edit/:homeId',homeControllers.edit);
hostRo.post('/edit',homeControllers.editP);
hostRo.post('/del/:homeId',homeControllers.del);
exports.hostRo=hostRo;
