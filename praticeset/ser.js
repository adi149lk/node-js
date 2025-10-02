

//first server
const fs =require('fs');

// const http= require('http');
const requestHandler=(req,res)=>{
console.log(req.url,req.method);
// console.log(req);
// console.log(req.url,req.method,req.headers);
// process.exit() to off server 
// sending response
if(req.url==='/home'){

  res.setHeader('content-Type','text/html');
  res.write('<html>');
  res.write('<head><title>sucessfull</title></head>');
  res.write('<body><h1>like ,share ,subcribe</h1></body>');
  res.write('</html>');
  return res.end();
// ]else if(req.url==='/product'){
//    res.setHeader('content-Type','text/html');
//   res.write('<html>');
//   res.write('<head><title>sucessfull</title></head>');
//   res.write('<body><h1><u>PRODUCTS</u></h1></body>');
//   res.write('</html>');
//  return res.end();
}else if(req.url==='/'){
  res.setHeader('content-Type','text/html');
  res.write('<html>');
  res.write('<head><title>sucessfull</title></head>');
  res.write('<body><h1><u>enter your details</u></h1>');
  res.write('<form action="/submit" method= "POST">');
  res.write('<input type="text" name="username" placeholder="enter your name"><br>');
  res.write('<lable for="gender">gender</lable>');
  res.write('<input type="radio" id ="male"name="gender" value="male">male');
  res.write('<input type="radio" id ="female"name="gender" value="female">female<br><br>');
  res.write('<button type="submit">sumbit</button>');
  res.write('</form><br><br>');
  res.write('</body>');
  res.write('</html>');
  return res.end();

}
else if(req.url.toLowerCase() === "/submit" && req.method=="POST"){
  const body=[];
  req.on("data",(chunk)=>{
    console.log(chunk);
    body.push(chunk);

  });
  req.on("end",()=>{
    console.log(body);
     let a=Buffer.concat(body);
     console.log(a);

    const fullBody=Buffer.concat(body).toString();
    console.log(fullBody);
    const params= new URLSearchParams(fullBody);
    // const jsonObject={};
    // for(const [key,value] of params.entries()){
    //   jsonObject[key]=value;
    // } or
    const jsonObject=Object.fromEntries(params);

    
    console.log(jsonObject,JSON.stringify(jsonObject));
    fs.writeFileSync('user.text',JSON.stringify(jsonObject));

  });

  
  res.statusCode=302;
  res.setHeader('Location','/');
  return res.end();

}
else{
   res.setHeader('content-Type','text/html');
  res.write('<html>');
  res.write('<head><title>sucessfull</title></head>');
  res.write('<body><h1><u>WELCME TO MY PAGE THIS IS ADI</u></h1></body>');
  res.write('</html>');
  res.end();

}


}
// });
// server.listen(3000);
// const PORT=3000;
// server.listen(PORT,()=>{
// console.log(`server running at http:/localhost:${PORT}`);
// });
module.exports=requestHandler;
