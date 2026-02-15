//  OOP

// class Count {
//     constructor(){
//         this.cnt=0
//     }
//     increment(){
//         this.cnt++
//     }
//     decrement(){
//         this.cnt--
//     }
//     getValue(){
//         return this.cnt
//     }
// }
// let res2 = new Count()
// res2.increment()
// res2.increment()
// res2.increment()
// res2.decrement()
// console.log(res2.getValue());

//

// class Animal {
//   constructor(name) {
//     this.name = name;
//   }
//   eat() {
//     return "I am eating";
//   }
// }

// class Dog extends Animal {
//   constructor(name, age) {
//     super(name);
//     this.age = age;
//   }
// }

// let res = new Dog("Barsic",7)
// console.log(res.eat());

// console.log(NaN+true);

// class Animal{
//     constructor(name){
//         this.names=name
//     }
//     eat(){
//         return `I am ${this.names} I am ${this.age} years old`
//     }
// }
// class Dog extends Animal{
//     constructor(names,age){
//         super(names)
//         this.age=age
//     }
// }

// let res = new Dog("Barsic",4)
// console.log(res.eat());

// class Animal{
//     #name
//     constructor(name){
//         this.#name=name
//     }
//     #getName(){
//         return this.#name
//     }
//     get(){
//         return this.#getName()
//     }
// }
// let res = new Animal("Ali")
// console.log(res.get());


function main(...arr){

}

// class Cars{
//     #winKod
//     constructor(name,winKod){
//         this.name=name
//         this.#winKod=winKod
//     }
//     #getName(){
//         return `Name care of ${this.name} and win kod ${this.#winKod}`
//     }
//     getPrivat(){
//         return this.#getName()
//     }
// }
// let res = new Cars("Mers",917241263)
// console.log(res.getPrivat());
