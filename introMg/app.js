// external module
const express=require('express');
// const bodyP=require('body-parser');
//local module
const userRo=require('./Routes/user');
const {hostRo}=require('./Routes/host');
const rootDir=require('./utils/path');
const errController=require('./controllers/err');
const {mongoConnect}=require('./utils/database');

// db.execute('SELECT * FROM homes').then(([rows,field])=>{
//   console.log("grtting from db",rows);
// })
// .catch(err=>{
//   console.log("error",err);
// })

//core module
const path=require('path');

const app=express();
app.set('view engine','ejs');
app.set('views','views');

// app.use((req,res,next)=>{
//   console.log(req.url);
//   next();
 
// });

// app.use(bodyP.urlencoded()); or
 app.use(express.urlencoded());
app.use(express.static(path.join(rootDir,'public')));
app.use(userRo);
app.use("/host",hostRo);

// app.use(express.static(path.join(rootDir,'public')));


app.use(errController.get404);


const PORT=3004;
mongoConnect(()=>{
  //  console.log(client);
  app.listen(PORT,()=>{
  console.log(`server is running in http://localhost:${PORT}`);
});

});
