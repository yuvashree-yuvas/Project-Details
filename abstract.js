class Employee{
    constructor(name,salary){
        this.name=name;//yuva
        this.salary=salary;//20000

    } 
    display(){
        console.log("Employee Nme:"+this.name);
        console.log("Employee salary:"+this.salary);
    }
}
let E=new Employee("yuva",20000);
E.display();