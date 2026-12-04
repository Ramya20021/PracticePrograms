class employee
{
    s:string="Ashok"
    static h:string="Parepalli"
    m1():void{
         console.log("The employee name is : "+this.s)
    }
    static m2():void
    {
      console.log("The employee surname is : "+this.h)
    }
}
let h=new employee()
h.m1()
employee.m2()