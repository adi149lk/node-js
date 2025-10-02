const  mongoose  = require('mongoose');



const userSchema= mongoose.Schema({
  Firstnm:{
    type:String,
    required:true
  },
  Lastnm:String,
  email:{
    type:String,
    required:true,
    unique:true
  },
  password:{
    type:String,
    required:true
  },
  userType:{
    type:String,
    enum:['host','guest'],
    default:'host'
  },
  favs:[{
    type:mongoose.Schema.Types.ObjectId,
    ref:'Home'
  }]
});

module.exports = mongoose.model('user',userSchema);

