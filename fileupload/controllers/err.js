exports.get404=(req,res,next)=>{
  // console.log(req.url,req.method);
  res.status(404).render('404p',{title:'page not exist',heading:'404 page not found',isLoggedIn:req.isLoggedIn,user:req.session.user});
};
