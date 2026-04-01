//object creation literal
user={
    fname:"satish",
    lname:"local",
    city:"hyd"
}
console.log(user.fname);
// //new referance
var sa=new Object()
sa.fname="satish"
sa.lname="local"
sa.city="hyd"
console.log(sa)
// // //for in repersent in keys
user={
    fname:"satish",
    lname:"local",
    city:"hyd"
}
for(let key in user)
{
    console.log(`${key}:${user[key]}`)
}
console.log(Object.values(user))
console.log(Object.keys(user))
 let user={
    fname:"satish",
    lname:"local",
    city:"hyd"
}
console.log(user.full);
full=function()
{
    this.return fname+" "+this.lname
}
// //this key word
let user = {
  name: "Satish",
  last: "local",
  fullname: function() {
    console.log(this.name+this.last);
  }
};

user.fullname();
//