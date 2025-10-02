const Home=require('../models/homes');
const fs=require('fs');
exports.addHome=(req,res,next)=>{
  res.render('admin/add-home',{editing:false,title:'Register',heading:'Register your home here:',isLoggedIn:req.isLoggedIn,user:req.session.user});
}
exports.edit=(req,res,next)=>{
  // console.log(req.params.homeId,req.query.editing);
  const homeId=req.params.homeId;
  Home.findById(homeId).then((home)=>{
    if(!home){
      console.log("home not found");
      return res.redirect("/host/hth");
    }
    // console.log(home);
       res.render('admin/add-home',{home:home,editing:true,title:'edit-home',heading:'edit your home here:',isLoggedIn:req.isLoggedIn,user:req.session.user});
  });
  
  
}
exports.editP=(req,res,next)=>{
  //
   const{_id,username,prize,location,rating,description}=req.body;
   
  
  // home._id=id;
  // console.log(home._id);
  Home.findById(_id).then((home)=>{
//     if(!home){
// console.log("home not found");
//       return res.redirect("/host/hth");
//     }
    home.username=username;
    home.prize=prize;
    home.location=location;
    home.rating=rating;
    home.description=description;
if(req.file){
  fs.unlink(home.photo,(err)=>{
    if(err){
      console.log("err while deleting",err);
    }
});
 home.photo=req.file.path;
}
home.save().then((res)=>{
  console.log("home updated");
  }).catch((err)=>{
  console.log("err while updating",err);
});
 return res.redirect("/host/hth");
}).catch((err)=>{
  console.log("err while finding",err);
});



}
exports.del=(req,res,next)=>{
  //
  const homeId=req.params.homeId;
  
  Home.findByIdAndDelete(homeId).then((result)=>{

      console.log("home deleted");
    res.redirect("/host/hth");

  }).catch((err)=>{
    console.log("err while delting",err);
          res.redirect("/host/hth");
  });

  
}
exports.hostHome=(req,res,next)=>{
  // console.log(req.body,req.body.username);
  // home.push(req.body);
  // console.log(home);
  const{username,prize,location,rating,description}=req.body;
  // console.log(req.file);
  if(!req.file){
    console.log("file not found");
    return res.status(422).send('please upload image');
  }
  const photo=req.file.path; 
  const home=new Home({username,prize,location,rating,photo,description});
  home.save().then(()=>{
    console.log("home saved sucessfully");
  });
  res.render('admin/added',{heading:'home register sucessfully',title:'your home',isLoggedIn:req.isLoggedIn,user:req.session.user});
};

exports.gethtHome=(req,res,next)=>{
Home.find().then((registerHomes)=>{
    // console.log("from user",registerHomes);
  res.render('admin/hostHome',{home:registerHomes,title:'host-home',heading:'hey host here are your registered homes:',isLoggedIn:req.isLoggedIn,user:req.session.user});
});

};
