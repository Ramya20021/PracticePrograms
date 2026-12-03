let s:string="aeiouahgtntAE"
let count:number=0
let count1:number=0
for(let i:number=0;i<s.length;i++)
{
    if(s[i]=="a"||s[i]=="e"||s[i]=="i"||s[i]=="o"||s[i]=="u"||
        s[i]=="A"||s[i]=="E"||s[i]=="I"||s[i]=="O"||s[i]=="U")
    {
        count++
    }
    else{
        count1++
    }

}

console.log("Number of vowels in a string : "+count)
console.log("Number of contants in a string : "+count1)