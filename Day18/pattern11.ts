let w:string="";
let num:number=1
let s:number=65

for(let r=1;r<=4;r++)
{
    for(let c=1;c<=5;c++)
    {
        if((r%2!==0 && c%2!==0)||(r%2==0&&c%2==0))
        {
            w+=num+" "
            num++
        }   
        else
        {
            w+=String.fromCharCode(s) +" "
            s++;
        }
    }

    w+="\n"
}
console.log(w)


// else if(r%2==0&&c%2==0)
// {
//     w+=num+" "
//     num++
// }