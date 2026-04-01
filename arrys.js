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
var arr= new Array(1,2,3);
console.log(arr);
var arr=[1,2,3,4]
console.log(arr)
var arr=[1,2,3,4,5,6,7]
for(let i=0;i<arr.length;i++)
{
    console.log(arr[i])
}
//for each
var arr=[5,10,15]
arr.forEach(mul)
function mul(a)
{
    console.log(a*2)
}
var arr=[5,10,15]
arr.forEach((a,ind)=>{
    arr[ind]=2*a
})
console.log(arr)
//mapp filter
var arr=[5,10,15,24]
console.log("original"+arr)
var update=arr.map((a)=>a*2)
console.log("update"+update)
var update=arr.filter((a)=>a%5==0)
    console.log(update)
    var update=arr.map((a)=>a*6)
    console.log(update)