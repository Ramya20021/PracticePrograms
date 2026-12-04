class square
{
    side:number=4
    calculatearea():void{

        let area:number=this.side*this.side
        console.log("The area of a square is : "+area)
    }
    perimeter():void{

        let perimeter:number=this.side*4
        console.log("The area of perimeter is : "+perimeter)

    }
}

let s=new square
s.calculatearea()
s.perimeter()