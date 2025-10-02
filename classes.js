class Person{
    constructor(name){
        this.name = name;
    }
    Greet(){
        console.log('hello. my name is ${this.name}')
    }
}
const elio = new Person("elio")
elio.Greet()