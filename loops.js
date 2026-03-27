//even program
for(let i=0;i<=10;i++)
        {
        if(i%2==0)
            {
                console.log(i);
            }
        }
//leap year
for(let i=1900;i<=2000;i++)
{
    if(i%4==0 && i%100 !=0 || i%400==0)
    {
        console.log(i+"is a leap year")
    }
}
//prime numbers
var num=15;
var c=0;
for(let i=1;i<=num;i++)
{
    if(num%i==0)
    {
        c++
    }
}
    if(c==2)
    {
    console.log(num+"is a prime")
    }
    else
    {
        console.log(num+"is not a prime number")
    }
//while
var i=0;
while(i<=10)
{
    console.log(i)
    i++;
}
//while parse int counting the numbers in a word
var i=1234
var c=0
while(i!=0)
{
    i=parseInt(i/10)
    c++
}
console.log(c)
