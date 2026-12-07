class animal{

    m1():void{

        console.log("Hi i am animal class")
    }
}

class  Dog extends animal{
    m2():void{
    console.log("Hi  i am child class")
    }
}
 
let d=new Dog()
d.m1()
d.m2()
