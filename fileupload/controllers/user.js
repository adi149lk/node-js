const Home=require('../models/homes');
const User=require('../models/user');

const { Result } = require('postcss');
exports.getHome=(req,res,next)=>{
Home.find().then((registerHomes)=>{

    res.render('user/home-list',{home:registerHomes,title:'home-list',heading:'WELCOME to airbnb',isLoggedIn:req.isLoggedIn,user:req.session.user});
});


};
exports.bookings=(req,res,next)=>{

  res.render('user/bookings',{title:'bookings',heading:'welcome to bookings',isLoggedIn:req.isLoggedIn,user:req.session.user});
// });

};



exports.fav=async(req,res,next)=>{
  const userid=req.session.user._id;
  const user= await User.findById(userid).populate('favs'); 
          res.render('user/fav',{home:user.favs,title:'favourity',heading:'FAVOURITY',isLoggedIn:req.isLoggedIn,user:req.session.user});

  };

exports.pFav=async(req,res,next)=>{
console.log("came to faV WITH ID ",req.body,req.body.id);
const houseId=req.body.id;
const userid=req.session.user._id;
  const user= await User.findById(userid);
  if(!user.favs.includes(houseId)){
  user.favs.push(houseId);
  await user.save();
  }
 res.redirect('/favourity');
  
};

exports.delId=async(req,res,next)=>{
  const id=req.params.homeId;
  const userid=req.session.user._id;
  const user= await User.findById(userid);
  if(user.favs.includes(id)){
user.favs=user.favs.filter(fav=>fav !=id);
await user.save();
  }
  res.redirect('/favourity');
}

exports.index=(req,res,next)=>{
Home.find().then((registerHomes)=>{
  // console.log("sessions:",req.session);
 res.render('user/index',{home:registerHomes,title:'index',heading:'WELCOME TO AIRNBN',isLoggedIn:req.isLoggedIn,user:req.session.user});
});
};

exports.res=(req,res,next)=>{
  res.render('user/res',{title:'resrve',heading:'resrve',isLoggedIn:req.isLoggedIn,user:req.session.user});
// });

};
exports.details=(req,res,next)=>{

  const homeId=req.params.homeId;

Home.findById(homeId).then((homeF)=>{

  if(!homeF){
    res.redirect("/home-list");
    console.log("home not found");
  }else{
res.render('user/home-details',{home:homeF,title:'home-details',heading:'details of',isLoggedIn:req.isLoggedIn,user:req.session.user});
  }
});

}


