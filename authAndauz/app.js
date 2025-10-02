// external module

const express=require('express');
const session=require('express-session');
const mongodbStore=require('connect-mongodb-session')(session);
const { default: mongoose } = require('mongoose');
// const bodyP=require('body-parser');
//local module
const userRo=require('./Routes/user');
const authRo=require('./Routes/auth');
const {hostRo}=require('./Routes/host');
const rootDir=require('./utils/path');
const errController=require('./controllers/err');
// const {mongoConnect}=require('./utils/database');

// db.execute('SELECT * FROM homes').then(([rows,field])=>{
//   console.log("grtting from db",rows);
// })
// .catch(err=>{
//   console.log("error",err);
// })

//core module
const dbPath="mongodb+srv://root:root@adityq.sdokmh4.mongodb.net/airbnb?retryWrites=true&w=majority&appName=adityq";
const path=require('path');



const app=express();
app.set('view engine','ejs');
app.set('views','views');


const store=new mongodbStore({
  uri:dbPath,
  collection:'sessions'
});

// app.use((req,res,next)=>{
//   console.log(req.url);
//   next();
 
// });

// app.use(bodyP.urlencoded()); or
 app.use(express.urlencoded());
 app.use(session({
  secret:'akankshya',
  resave:false,
saveUninitialized:true,
store:store,
 }));
app.use(express.static(path.join(rootDir,'public')));
app.use((req,res,next)=>{
  
  req.isLoggedIn=req.session.isLoggedIn;
  // req.isLoggedIn=req.get('cookie')?req.get('cookie').split('=')[1]==='true':false;
  next();
});
app.use(authRo);
app.use(userRo);
app.use("/host",(req,res,next)=>{
  if(!req.isLoggedIn){
    return res.redirect('/login');
  }
  next();
});
app.use("/host",hostRo);

// app.use(express.static(path.join(rootDir,'public')));


app.use(errController.get404);


const PORT=3004;

mongoose.connect(dbPath).then(()=>{
console.log("connected sucessfully");
app.listen(PORT,()=>{
  console.log(`server is running in http://localhost:${PORT}`);
});

}).catch((err)=>{
console.log("err while connecting",err);
});

