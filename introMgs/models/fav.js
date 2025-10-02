
const mongoose=require('mongoose');


// let home=[];


const favSchema=  mongoose.Schema({
  houseId:{
    type:mongoose.Schema.Types.ObjectId,
    ref:'Home',
    required:true,
    unique:true
  }
});
module.exports=mongoose.model('Fav',favSchema);
  