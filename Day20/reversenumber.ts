let num:number=12345
let reverse:number=0

while (num>0)
{
    let r:number=num%10
    reverse=(reverse*10)+r
    num=(num-r)/10

}
console.log(reverse)