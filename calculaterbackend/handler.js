const sumHandler=require('./sum');
const handler=(req,res)=>{
console.log(req.url,req.method);
if(req.url==='/'){

  res.setHeader('content-Type','text/html');
  res.write(`<html>
  <head><title>sucessfull</title></head>
  <body>
  <h1>welcome</h1>
  <a href="/calculator">click me</a>
  </body>
  </html>`);
  return res.end();
}else if(req.url.toLowerCase()==="/calculator"){
  res.write(
    `
<html lang="en">
<head>
  
  <title>calculator</title>
</head>
<body>
  <h1>here is the calculator</h1>
  <form action="/calculator-result" method="POST">
    <input type="text" name="val1" placeholder="enter no ">
    <input type="text" name="val2" placeholder="enter no ">
    <button type="submit">sum</button>
  </form>
  
</body>
</html>
    `
  );
  return res.end();
}else if(req.url.toLowerCase()==="/calculator-result" && req.method==="POST"){

  return sumHandler(req,res);
  
}
 res.setHeader('content-Type','text/html');
  res.write(`<html>
  <head><title>sucessfull</title></head>
  <body>
  <h1>404 page does not exist</h1>
   <a href="/">go to home</a>

  
  </body>
  </html>`);
   res.end();
}


module.exports=handler;