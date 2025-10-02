// fake database
const fs = require('fs');
const path = require('path');
const rootDir = require('../utils/path');
 const favPath=path.join(rootDir ,'data','fav.json');

// let home=[];

module.exports=class Fav{

static addFav(id, callback){
  Fav.getFav((F)=>{
    if(F.includes(id)){
      callback("home already marked fav");
    }
    else{
      F.push(id);

      fs.writeFile(favPath,JSON.stringify(F),callback)
        }
  
  });
  
}
static getFav(callback){
  
 fs.readFile(favPath,(err,data)=>{
    callback(!err?JSON.parse(data):[]);
 });


}
static delFav(homeId,callback){
  Fav.getFav((homeIds)=>{
    let hf =homeIds.filter(id=>id!==homeId );
    // console.log(hf)
    fs.writeFile(favPath,JSON.stringify(hf),callback);
   
  });

}

}