//armstrong number
var num=165
var copy=num
var rem=0
var sum=0;
digit=0
while(num!=0)
{
    num=parseInt(num/10)
    {
         digit++
    }
}
num=copy;
while(num!=0)
{
    rem=num%10
    sum+=rem**digit
    num=parseInt(num/10)
}
if(sum==copy)
{
console.log(copy+"is a armstrong number")
}
else
{
    console.log(copy+"is not a armstrong number")
}


//palindrone number
var num=125
var copy =num;
var rem=0
var sum=""
while(num!=0)
{
    rem=num%10
    sum=sum*10+rem
    num=parseInt(num/10)
}
if(copy==sum)
{
    console.log(copy+"is a palindronr number")
}
else
{
    console.log(copy+"is a not palindronr number")
}
