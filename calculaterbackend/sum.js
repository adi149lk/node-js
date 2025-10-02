const sumHandler=(req,res)=>{
  const body=[];
req.on("data",(chunk)=>{
  body.push(chunk);

});
req.on("end",()=>{
  const fullBody=Buffer.concat(body).toString();
   console.log(fullBody);
    const params= new URLSearchParams(fullBody);
    console.log(params);
     const jsonObject=Object.fromEntries(params);
    const result=Number(jsonObject.val1)+Number(jsonObject.val2);
     console.log(result);
      res.setHeader('content-Type','text/html');
res.write(`
  
  <head><title>sucessfull</title></head>
  <body>
  <h1>sum is ${result}</h1>
   <form action="/calculator" method="POST">
    
    <button type="submit">ok</button>
  </form>
   

  
  </body>
  </html>
  
  `);
  return res.end();

});

}
module.exports=sumHandler;