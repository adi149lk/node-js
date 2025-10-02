const Home=require('../models/homes');
const Fav=require('../models/fav');
const { Result } = require('postcss');
exports.getHome=(req,res,next)=>{
Home.find().then((registerHomes)=>{

    res.render('user/home-list',{home:registerHomes,title:'home-list',heading:'WELCOME to airbnb',isLoggedIn:req.isLoggedIn});
});


};
exports.bookings=(req,res,next)=>{

  res.render('user/bookings',{title:'bookings',heading:'welcome to bookings',isLoggedIn:req.isLoggedIn});
// });

};



exports.fav=(req,res,next)=>{

  
    Fav.find().populate('houseId').then((fav)=>{
      // console.log(fav);
    

     const fv=fav.map(fav=>fav.houseId);
      //  console.log(fav);
      // Home.find().then((registerHomes)=>{
        // console.log(registerHomes);
        // const fv=registerHomes.filter(home=>fav.includes(home._id.toString()));
        // console.log(fv);
          res.render('user/fav',{home:fv,title:'favourity',heading:'FAVOURITY',isLoggedIn:req.isLoggedIn});
// });

    });
  };

exports.pFav=(req,res,next)=>{
    console.log("came to faV WITH ID ",req.body,req.body.id);
const houseId=req.body.id;
Fav.findOne({houseId}).then(result=>{
  if(result){
    console.log("already in favs");
    return res.redirect('/favourity');
  }else {
 let fav=new Fav({houseId});
  fav.save().then(result=>{
    console.log("added  to favs");
  }).catch(err=>{
     console.log("not addes to favs",err);
  }).finally(()=>{
   res.redirect('/favourity');
  });

  }
});
  
};
exports.index=(req,res,next)=>{
Home.find().then((registerHomes)=>{
  // console.log("sessions:",req.session);

    res.render('user/index',{home:registerHomes,title:'index',heading:'WELCOME TO AIRNBN',isLoggedIn:req.isLoggedIn});
});

};

exports.res=(req,res,next)=>{
  res.render('user/res',{title:'resrve',heading:'resrve',isLoggedIn:req.isLoggedIn});
// });

};
exports.details=(req,res,next)=>{

  const homeId=req.params.homeId;

Home.findById(homeId).then((homeF)=>{

  if(!homeF){
    res.redirect("/home-list");
    console.log("home not found");
  }else{
res.render('user/home-details',{home:homeF,title:'home-details',heading:'details of',isLoggedIn:req.isLoggedIn});
  }
});

}

exports.delId=(req,res,next)=>{
  const id=req.params.homeId;
Fav.findOneAndDelete({houseId:id}).then(()=>{
console.log("removed from favs");
}).catch(err=>{
console.log("err occur whilr removing",err);
}).finally(()=>{
  res.redirect("/home-list");
});
}
