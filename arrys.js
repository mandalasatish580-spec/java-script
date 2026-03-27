var names=["gopal","siva","satish","gopal"]
names.splice(2,1);
names.splice(1,2,"sai");
var sa=names.slice(0,3);
var inde=names.lastIndexOf("gopal");
var index=names.indexOf("gopal");
 console.log(index);
 console.log(inde);
var num=[5,6,1,7,2,9,8,3,6]
var sat=num.sort((a,b)=>b-a);
console.log(sat);
var num=[4,8,9,1,7,2]
var sat=num.reverse();
console.log(sat);
var nam=names.join("*");
console.log(nam);
var name=["gopal","siva"]
var sa=names.concat(name);
console.log(sa);
 