const  mongoose  = require('mongoose');
const Fav=require('./fav');

// let home=[];
/**
 *  this.username=username;
  this.prize=prize;
  this.location=location;
  this.rating=rating;
  this.photoUrl=photoUrl;
  this.description=description;

    this._id=_id;
    save()
    find()
    findbyId()
    delbyId()
 * 
 * 
 * 
 */
const houseSchema= mongoose.Schema({
  username:{
    type:String,
    required:true
  },
  prize:{
    type:Number,
    required:true
  },
  location:{
    type:String,
    required:true
  },
  rating:{
    type:Number,
    required:true
  },
  photoUrl:String,

  description:String

});
houseSchema.pre('findOneAndDelete',async function (next) {
  const homeId=this.getQuery()._id;
  await Fav.deleteMany({houseId:homeId});
  next();
  
})

module.exports = mongoose.model('Home', houseSchema);

