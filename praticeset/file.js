console.log("welcome.");
const fs = require('fs');
fs.writeFile("ado.txt","hlo adi",(err)=>{
if(err){console.log("erprr occur");}
else{console.log("sucessfull")}
});
