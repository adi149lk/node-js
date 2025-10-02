const Home=require('../models/homes');
const Fav=require('../models/fav');
exports.getHome=(req,res,next)=>{
Home.fetchAll((registerHomes)=>{
    // console.log("from user",registerHomes);
  res.render('user/home-list',{home:registerHomes,title:'home-list',heading:'welcome to air nbn'});
});

};
exports.bookings=(req,res,next)=>{
// Home.fetchAll((registerHomes)=>{
    // console.log("from user",registerHomes);
  res.render('user/bookings',{title:'bookings',heading:'welcome to bookings'});
// });

};
exports.fav=(req,res,next)=>{

    // console.log("from user",registerHomes);
    Fav.getFav((fav)=>{
      Home.fetchAll((registerHomes)=>{
        // const fv=fav.map(id=>registerHomes.find(home=>home.id===id));
        const fv=registerHomes.filter(home=>fav.includes(home.id));
          res.render('user/fav',{home:fv,title:'favourity',heading:'FAVOURITY'});
});

    });
  };

exports.pFav=(req,res,next)=>{
// Home.fetchAll((registerHomes)=>{
    // console.log("from user",registerHomes);
    console.log("came to faV WITH ID ",req.body);
    Fav.addFav(req.body.id,(err)=>{
      if(err){
      console.log(err);
      }
           res.redirect('/favourity');
    });


 
// });


};
exports.index=(req,res,next)=>{
Home.fetchAll((registerHomes)=>{
    // console.log("from user",registerHomes);
  res.render('user/index',{home:registerHomes,title:'index',heading:'WELCOME TO AIRNBN'});
});

};
exports.res=(req,res,next)=>{
// Home.fetchAll((registerHomes)=>{
    // console.log("from user",registerHomes);
  res.render('user/res',{title:'resrve',heading:'resrve'});
// });

};
exports.details=(req,res,next)=>{

  const homeId=req.params.homeId;

Home.findById(homeId,(homeF)=>{
  // console.log(homeId,homeF);
  if(!homeF){
    res.redirect("/home-list");
    console.log("home not found")
  }else{
res.render('user/home-details',{home:homeF,title:'home-details',heading:'details of'});
  }
});

}

exports.delId=(req,res,next)=>{
  const id=req.params.homeId;
Fav.delFav(id,(err)=>{
if(err){
  console.log("err found",err);
}
res.redirect('/favourity')
});
}

