class movieticket
{
    static tname:string="Krishna theater"
    static theatername():void{

     console.log("The theater name is : "+this.tname)
    }

    mname:string="Vrusha karma"
    nooftickets:number=4
    tprice:number=100
    bookingdetails():void
    {
        console.log("Movie name is : "+this.mname)
        console.log("No of Tickets are : "+this.nooftickets)
        console.log("The ticket price is : "+this.tprice)
    }

    calculateBill():void
    {
        let totalBill:number=this.nooftickets*this.tprice
        console.log("The total Bill is : "+totalBill)
    }
}

let m=new movieticket()
movieticket.theatername()
m.bookingdetails()
m.calculateBill()