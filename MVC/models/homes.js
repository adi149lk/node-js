// fake database
const fs = require('fs');
const path = require('path');
const rootDir = require('../utils/path');
 const homesPath=path.join(rootDir ,'data','homes.json');
 const Fav = require('./fav');

// let home=[];

module.exports=class Home{
constructor(username,prize,location,rating,photo){
  this.username=username;
  this.prize=prize;
  this.location=location;
  this.rating=rating;
  this.photo=photo;

}
save(){
  // home.push(this);
Home.fetchAll((h)=>{
 
  if(this.id){
    h=h.map((home)=>{
    //   if(home.id===this.id){
    // return this;
    //   }
    //   return home;
   
    return home.id===this.id ? this : home;
    });

  }
  else{
  this.id=Math.random().toString();
   h.push(this);
  }
  
  fs.writeFile(homesPath,JSON.stringify(h),(err)=>{
    console.log("file write concluded",err);
  });

});
}
static fetchAll(callback){
  
     fs.readFile(homesPath,(err,data)=>{
    callback(!err?JSON.parse(data):[]);
    // if(!err){
    //  home=JSON.parse(data);
    // }
   
    // callback(home);
  });
}
static findById(homeId,callback){
  this.fetchAll((homes)=>{
    const homeF =homes.find((home)=>home.id===homeId);
    callback(homeF);
  });

}
static delId(homeId,callback){
  this.fetchAll((homes)=>{
    let hf =homes.filter(hom=>hom.id!==homeId );
    // console.log(hf)
    fs.writeFile(homesPath,JSON.stringify(hf),(err)=>{
      Fav.delFav(homeId,callback);
    });
   
  });

}
};