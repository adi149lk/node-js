
exports.getLogin=(req,res,next)=>{
  res.render('auth/login',{title:'login',heading:'login here:',isLoggedIn:false});
}
exports.postLogin=(req,res,next)=>{
  console.log("body data",req.body);
  // req.isLoggedIn=true;
  // res.cookie('isLoggedIn',true);
  req.session.isLoggedIn=true;

  res.redirect('/');
}
exports.postlogout=(req,res,next)=>{
  console.log("body data",req.body);
  // req.isLoggedIn=true;
  // res.cookie('isLoggedIn',false);
  req.session.destroy(()=>{

    res.redirect('/');
  });
}