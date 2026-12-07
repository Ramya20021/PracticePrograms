class animal
{
    d:string="Dog"
    sound():void
    {
        
        console.log("The animal name is : "+this.d)
    }
}

class dog extends animal
{
    dog():void
    {
        console.log("The dog barks")
    }
}

let i=new dog()
i.sound()
i.dog()