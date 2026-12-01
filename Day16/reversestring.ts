let a:string="ramya"

let b:string[]=a.split("")

let reverse:string=b.reverse().join("")

if(reverse==a)
{
    console.log(reverse+" : is  a palindrome string ")
}

else
{
    console.log(reverse+"  : is  not a palindrome string")
}

//console.log(reverse)