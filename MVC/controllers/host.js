const Home=require('../models/homes');
exports.addHome=(req,res,next)=>{
  res.render('admin/add-home',{editing:false,title:'Register',heading:'Register your home here:'});
}
exports.edit=(req,res,next)=>{
  // console.log(req.params.homeId,req.query.editing);
  const homeId=req.params.homeId;
  Home.findById(homeId,(home)=>{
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
   const{id,username,prize,location,rating,photo}=req.body;
  const home=new Home(username,prize,location,rating,photo);
  home.id=id;
  console.log(home.id);
  home.save();
  res.redirect("/host/hth");
  
}
exports.del=(req,res,next)=>{
  //
  const homeId=req.params.homeId;
  
  Home.delId(homeId,(err)=>{
if(err){
  console.log("err while delting",err);
}
  res.redirect("/host/hth");
  });

  
}
exports.hostHome=(req,res,next)=>{
  // console.log(req.body,req.body.username);
  // home.push(req.body);
  // console.log(home);
  const{username,prize,location,rating,photo}=req.body;
  const home=new Home(username,prize,location,rating,photo);
  home.save();
  res.render('admin/added',{heading:'home register sucessfully',title:'your home'});
};

exports.gethtHome=(req,res,next)=>{
Home.fetchAll((registerHomes)=>{
    // console.log("from user",registerHomes);
  res.render('admin/hostHome',{home:registerHomes,title:'host-home',heading:'hey host here are your registered homes:'});
});

};
