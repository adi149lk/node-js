console.log("hii");
const express=require('express');
const app=express();
app.use((req,res,next)=>{
  console.log(req.path,req.url);
  next();
});
app.use((req,res,next)=>{
  console.log(req.path,req.url);
  next();
});

app.get("/",(req,res,next)=>{
  
  console.log("1st",req.url);
  res.send('<p>adityaaa</p>');
 
});
app.get("/contact-us",(req,res,next)=>{
    // console.log("2st",req.url);
  res.send(`<form action="/contact-us" method="POST">
    <input type="text" name="user" placeholder="enter">
    <input type="submit">
    </form>`);
  
});
app.post("/contact-us",(req,res,next)=>{
  console.log("req");
});
app.use((req,res,next)=>{
  console.log(req.path,req.url);
   res.send('<p>adi</p>');
  // next();
});
const PORT=3002; 
app.listen(PORT,()=>{
  console.log(`server is running in ${PORT}`);
});
