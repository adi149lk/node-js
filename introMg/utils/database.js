// const mysql=require('mysql2');
// const pool=mysql.createPool({
//   host:"localhost",
//   user:"root",
//   password:"mysql",
//   database:"airbnb",
// });
// module.exports=pool.promise();
const mongodb=require('mongodb');
const mongoClient=mongodb.MongoClient;
const url="mongodb+srv://root:root@adityq.sdokmh4.mongodb.net/?retryWrites=true&w=majority&appName=adityq";

let _db;
const mongoConnect=(callback)=>{
mongoClient.connect(url).then((client)=>{
  console.log("conected sucessfuly");
  _db=client.db("airbnb");
 
  // return client;
  callback();

}).catch((err)=>{
console.log(err);
});
}
const getDb=()=>{
  if(!_db){
    throw new Error("database not connected");
  }
  
    return _db;

}
exports.mongoConnect=mongoConnect;
exports.getDb=getDb;

