// external module
const express=require('express');
const bodyP=require('body-parser');
//local module
const userRo=require('./Routes/user');
const {hostRo}=require('./Routes/host');
const rootDir=require('./utils/path');

//core module
const path=require('path');

const app=express();
app.set('view engine','ejs');
app.set('views','views');

app.use((req,res,next)=>{
  console.log(req.url,req.method);
  next();
 
});

app.use(bodyP.urlencoded());
//  or  app.use(express.urlencoded());
app.use(express.static(path.join(rootDir,'public')));
app.use(userRo);
app.use("/host",hostRo);

// app.use(express.static(path.join(rootDir,'public')));


app.use((req,res,next)=>{
  // console.log(req.url,req.method);
  res.status(404).sendFile(path.join(rootDir,'views','404p.html'));
});



const PORT=3004;
app.listen(PORT,()=>{
  console.log(`server is running in http://localhost:${PORT}`);
});