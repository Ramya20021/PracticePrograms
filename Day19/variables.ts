class instance
{
    name:string="Ramya"  //instance Variable

    static gender:string="Female"

    m2():void
    {
        let age:number=30 // local variable
        console.log("The person age is : "+age)
    }
}

class instance1 extends instance{

    m3():void
    {

        console.log("The person name is : "+this.name)
    }

    static m4():void{
        console.log("The person gender is : "+this.gender)
    }
}

let i=new instance1()
i.m2()
i.m3()
instance1.m4()
