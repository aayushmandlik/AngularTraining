class Person1{
    name:string;
    constructor(name:string){
        this.name=name;
    }
}
class Employee2 extends Person1{
    empCode:number;
    constructor(empCode:number,name:string){
        super(name);
        this.empCode=empCode;
    }
    displayName1():void{
        console.log("Name = "+this.name+"Employees Code = "+this.empCode);
    }
}
let emp2 = new Employee2(100,"Ramesh");
emp2.displayName1()