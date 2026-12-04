class students{

    name:string="Ramya" //Instance Variable
    age:number=26

    details():void{      //Non static method

        console.log("These are the student details")

    }

}

let w=new students()
console.log(w.name)
console.log(w.age)
w.details()
