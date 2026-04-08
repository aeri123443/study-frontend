class Employee {
    constructor (
        private _empName: string, 
        private _age: number, 
        private _empJob: string 
        ){}

    get empName(){
        return this._empName;
    }
    set empName(val: string){
        this._empName = val;
    }
    printEmp = () : void => {
        console.log(`${this._empName}의 나이는 ${this._age}이고 직업은 ${this._empJob}입니다.`)
    }
}

let emp1 = new Employee('kim', 30, '개발자');
emp1.empName = 'lee'; // getter 함수 구현
emp1.printEmp();