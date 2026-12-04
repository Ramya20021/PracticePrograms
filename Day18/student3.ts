class students{

    static gender:string="female"

    details():void{ //Non static method
        console.log("These are the student details")

    }

}

let w=new students()
console.log(students.gender)
w.details()