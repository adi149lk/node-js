const Home=require('../models/homes');
exports.addHome=(req,res,next)=>{
  res.render('admin/add-home',{editing:false,title:'Register',heading:'Register your home here:'});
}
exports.edit=(req,res,next)=>{
  // console.log(req.params.homeId,req.query.editing);
  const homeId=req.params.homeId;
  Home.findById(homeId).then(([homes])=>{
    const home=homes[0];
    if(!home){
      console.log("home not found");
      return res.redirect("/host/hth");
    }
    // console.log(home);
       res.render('admin/add-home',{home:home,editing:true,title:'edit-home',heading:'edit your home here:'});
  });
  
  
}
exports.editP=(req,res,next)=>{
  //
   const{id,username,prize,location,rating,photoUrl,description}=req.body;
  const home=new Home(username,prize,location,rating,photoUrl,description,id);
  // home.id=id;
  // console.log(home.id);
  home.save();
  res.redirect("/host/hth");
  
}
exports.del=(req,res,next)=>{
  //
  const homeId=req.params.homeId;
  
  Home.delId(homeId).then(()=>{

      res.redirect("/host/hth");

  }).catch((err)=>{
    console.log("err while delting",err);
  });


  

  
}
exports.hostHome=(req,res,next)=>{
  // console.log(req.body,req.body.username);
  // home.push(req.body);
  // console.log(home);
  const{username,prize,location,rating,photoUrl,description}=req.body;
  const home=new Home(username,prize,location,rating,photoUrl,description);
  home.save();
  res.render('admin/added',{heading:'home register sucessfully',title:'your home'});
};

exports.gethtHome=(req,res,next)=>{
Home.fetchAll().then(([registerHomes])=>{
    // console.log("from user",registerHomes);
  res.render('admin/hostHome',{home:registerHomes,title:'host-home',heading:'hey host here are your registered homes:'});
});

};
