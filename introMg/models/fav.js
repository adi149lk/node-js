const {getDb}=require('../utils/database');
const {ObjectId}=require('mongodb');


// let home=[];

module.exports=class Fav{
  constructor(houseId){
    this.houseId=houseId;

  }
  save(){
     const db=getDb();
    return db.collection('favs').findOne({houseId: this.houseId}).then((existingFav)=>{
      if(!existingFav){

        return db.collection("favs").insertOne(this);
      }
         return promise.resolve();
    });
   
   
    
  }

  

static getFav(){

  const db = getDb();
  return db.collection("favs").find().toArray();


}
static delFav(homeId){
   const db = getDb();
  return db.collection("favs").deleteOne({houseId:homeId});

}
};