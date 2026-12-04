class access
{
    #name:string="Ramya"
    age:number=30
    protected salary:number=100000

    m1():void
    {
        console.log("The empoyee name is : "+this.#name)
}
}

class access1 extends access
{
  m2()
  {
    console.log("The employee age is : "+this.age)
    console.log("The employee salary is : "+this.salary)

  }
}

let h=new access1()
h.m1()
h.m2()