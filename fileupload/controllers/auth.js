const { check ,validationResult} = require("express-validator");
const User = require("../models/user");
const bcrypt = require("bcryptjs");

exports.getLogin=(req,res,next)=>{
  res.render('auth/login',{title:'login',heading:'login here:',isLoggedIn:false,user:{}});
}
exports.postLogin= async(req,res,next)=>{
  const {email,password}=req.body;
  const user=await User.findOne({email:email});
  if(!user){
    return res.status(422).render('auth/login',{title:'login',heading:'login here:',isLoggedIn:false,errormessage:["Invalid email not exist"],oldInputs:{email},user:{}});
  }
  const isMatch=await bcrypt.compare(password,user.password);
  if(!isMatch){
    return res.status(422).render('auth/login',{title:'login',heading:'login here:',isLoggedIn:false,errormessage:["Invalid password"],oldInputs:{email},user:{}});
  }
  // req.isLoggedIn=true;
  // res.cookie('isLoggedIn',true);
  req.session.isLoggedIn=true;
 req.session.user = user;
 await req.session.save();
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
exports.getSignUp=(req,res,next)=>{
  res.render('auth/signup',{title:'SignUp',heading:'SignUp here:',isLoggedIn:false,user:{}});
}
exports.postSignUp=[
    check("Firstnm").trim().isLength({min:2}).withMessage("First Name must be at least 2 characters long").matches(/^[A-Za-z]+$/).withMessage("First Name must contain only letters"),

  check("Lastnm").matches(/^[A-Za-z]*$/).withMessage("Last Name must contain only letters"),

  check("email").isEmail().withMessage("Please enter a valid email address").normalizeEmail(),

  check("password").isLength({min:8}).withMessage("Password must be at least 8 characters long").matches(/[A-Z]/).withMessage("Password must contain at least one uppercase letter").matches(/[a-z]/).withMessage("Password must contain at least one lowercase letter").matches(/[0-9]/).withMessage("Password must contain at least one number").matches(/[\W]/).withMessage("Password must contain at least one special character").trim(),

  check("Confirmpassword").trim().custom((value,{req})=>{
    if(value!==req.body.password){
      throw new Error("Password confirmation does not match password");
    }
    return true;
  }),
  check("userType").notEmpty().withMessage("User type is required").isIn(["host","guest"]).withMessage("Invalid user type"),
  
  
  (req,res,next)=>{
    const {Firstnm,Lastnm,email,password,userType}=req.body;
    const errors=validationResult(req);
    if(!errors.isEmpty()){
      return res.status(422).render('auth/signup',{title:'SignUp',heading:'SignUp here:',isLoggedIn:false,
      errormessage:errors.array().map(err=>err.msg),
      oldInputs:{Firstnm,Lastnm,email,password,userType},
      user:{}
    });
  }
  // console.log("body data",req.body);
  bcrypt.hash(password,12).then(hashedpassword=>{
const user=new User({Firstnm,Lastnm,email,password:hashedpassword,userType});
return user.save()
  }).then(()=>{
  res.redirect('/login');
}).catch(err=>{
   return res.status(422).render('auth/signup',{title:'SignUp',heading:'SignUp here:',isLoggedIn:false,
      errormessage:[err.message],
      oldInputs:{Firstnm,Lastnm,email,password,userType},
      user:{}
    });
});

}];