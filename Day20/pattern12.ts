let w:string=""

for(let r:number=1;r<=7;r=r+2)
{ 
   for(let s:number=1;s<=(7-r/2);s++)
   {
    w+=" "
   }

//   if(r==1||r==3||r===5)
//     {
//        w+=" " 
//     }

//    if(r==1||r==3)
//    {
//     w+=" "
//    }

//    if(r==1)
//     {
//         w+=" "
//     }

    for(let c:number=1;c<=r;c++)
    {
       
          w+="*"
    
    }
    w+="\n"

}

console.log(w)