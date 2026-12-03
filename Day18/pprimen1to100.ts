
for(let i:number=2;i<=100;i++)
{
    let count:number=0

    for(let r:number=1;r<=i;r++)
    {
        if(i%r==0)
        {

        count++

        }
    }
if(count==2 && i%6==0)
{
 console.log(i)
}

}