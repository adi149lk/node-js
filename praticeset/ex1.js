const http = require('http');
const server=http.createServer((req , res)=>{
  console.log(req.url,req.method);
  
if(req.url==='/home'){
    res.setHeader('content-Type','text/html');
  res.write ('  <h1>welcome to home</h1>  ');
  return res.end();
}
else if(req.url==='/kids'){
    res.setHeader('content-Type','text/html');
  res.write ('  <h1>welcome to kids</h1>  ');
  return res.end();
}
else if(req.url==='/man'){

    res.setHeader('content-Type','text/html');
  res.write ('  <h1>welcome to woman</h1>  ');
  return res.end();
}
else if(req.url==='/woman'){
    res.setHeader('content-Type','text/html');
  res.write ('  <h1>welcome to man</h1>  ');
  return res.end();
}
else{
    res.setHeader('content-Type','text/html');
  res.write ('  <a href="home">home</a>  ');
  res.write ('  <a href="man">kids</a>  ');
  res.write ('  <a href="woman">man</a>  ');
  res.write ('  <a href="kids">woman</a>  ');
return res.end();
}
  

});

server.listen(3001,()=>{console.log("running")});