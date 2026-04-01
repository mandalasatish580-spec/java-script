// functions
// simple
function sat(a,b)
{
    return a+b
}
console.log(sat(3,4))
//function declaration
var sum=function (a,b)
{
    return a+b
}
console.log(sum("sat","ish"))
//arrow function
var sum=()=>{
    return "satishhhhh"
}
console.log(sum())
//anonymous function
setInterval(function(){
    console.log("hello world")
},2000)
///imediate invoke function