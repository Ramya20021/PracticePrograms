class hospital
{
    pname:string="Ashok"
    paddress:string="Guntur"
    page:number=30
    pproblem:string="Sinus"

    patientrecords():void
    {
        console.log("The Patient name is : "+this.pname)
        console.log("The Patient address is : "+this.paddress)
        console.log("The Patient age  is : "+this.page)
        console.log("The Patient problem is : "+this.pproblem)
    }

    static hname:string="Ramesh Hospital"
    static haddress:string="Vijayawada"
    static hospitalinformation():void
    
    {
      console.log("The hospital name is : "+this.hname)
      console.log("The  hospital address is : " +this.haddress)
    }

    billclaculation():void{

        let dfee:number=5000
        let rfee:number=2000
        let mfee:number=2000
        let totalfee:number=dfee+rfee+mfee
        console.log("The Total Hospial Bill is : "+totalfee)
    }
}

let h=new hospital()
h.patientrecords()
hospital.hospitalinformation()
h.billclaculation()