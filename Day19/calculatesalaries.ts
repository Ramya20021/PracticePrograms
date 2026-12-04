//calculate different employess salary
let employee:string="Associate"
let salary:number=15000

switch(employee)
{
    case "manager": salary=salary*6
                    console.log(salary)
                    break;
   case "Sr.Analyst":salary=salary*5
                     console.log(salary)
                     break;
   case "Analyst":salary=salary*4
                  console.log(salary)
                  break;

  case "Associate":salary=salary*2
                   console.log(salary)
                   break;

 default :console.log("There is no increment")
          break;

}