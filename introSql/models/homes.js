const db=require('../utils/database');

// let home=[];

module.exports=class Home{
constructor(username,prize,location,rating,photoUrl,description,id){
  this.username=username;
  this.prize=prize;
  this.location=location;
  this.rating=rating;
  this.photoUrl=photoUrl;
  this.description=description;
  this.id=id;

}
save(){
  //  return db.execute(`INSERT INTO homes (username,prize,location,rating,photoUrl,description) VALUES ('${this.username}',${this.prize},'${this.location}',${this.rating},
  //   '${this.photoUrl}','${this.description}')`);
  if(!this.id){
  return db.execute('INSERT INTO homes (username,prize,location,rating,photoUrl,description) VALUES (?,?,?,?,?,?)',[this.username,this.prize,this.location,this.rating,this.photoUrl,  this.description]);
  }
  else{
    return db.execute('UPDATE homes SET username=?,prize=?,location=?,rating=?,photoUrl=?,description=? WHERE id=?',[this.username,this.prize,this.location,this.rating,
      this.photoUrl,  this.description,this.id]);
  }
  

}
static fetchAll(){
  return db.execute('SELECT * FROM homes');
  
    
}
static findById(homeId){
   return db.execute('SELECT * FROM homes WHERE id=?',[homeId]);

  

}
static delId(homeId){
   return db.execute('DELETE FROM homes WHERE id=?',[homeId]);

} 
};