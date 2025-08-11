// let obj ={
//     name: "John",
//     age: 30,
//     city: "New York"
// }
// for(let key in obj){
//     console.log((key) +" : " + obj[key]);
// }
// let a1 = [1,2,3,4,5];
// for(item of a1){
//     console.log(item); 
// }
// const a2 = [1,2,3,4,5];
// for(let a of a2){
//     console.log(a);
// }
// let obj1 ={
//     name: "ravi",
//     age: 30,
//     city: "New "
// };
// for(let key in obj1){
//     console.log(key +" : " + obj1[key]);
//     console.log(`${key}:${obj1[key]}`);
// }


// function 


// a=parseInt(prompt("Enter the number"));
// b=parseInt(prompt("Enter the number"));
// function add(x,y=5){
//    document.write(`Sum : ${x+y} <br>`);
//    (function(){
//     document.write(`Sub : ${5*5}`);
// }
// )();
// }
// let name = add;
//     (name(a,b));


    
//     function for loop in and of

// function main(){
//     let c={
//         name: "John",
//         age: 30,
//         city: "New York"
//     };
   
//         for (let key in c) {
//             document.write(`${key}: ${c[key]}<br>`);
//         }
// }
// main();
// function m(){
//     let ca=[1,2,3,4,5];
   
//         for (let k of  ca) {
//             document.write(`${k}<br>`);
//         }
// }
// m();


// Rest parameter
// a=1
// b=2
// c=3
// d=4
// function print(...args){
//     // for(item of args){
//     //     document.write(item+"<br>");
//     // }
//      document.write(args);
// }
// print(a,b,c,d);


// Invoking method as a function
// let person={
//     Firstname: "John",
//     lastname: "Wick",
//     Standard:"12th",
//     Marks:"90",
//     fullname: function(){
//         return this.Firstname + " " + this.lastname+"<br>";
//     },
//     Qualification: function(){
//         return this.Standard + " " + this.Marks+"<br>";
//     }
// }
// document.write(person.fullname());
// document.write(person.Qualification());


// Invoking a function as function constructor
// function Person(name,age,city){
//     this.name=name;
//     this.age=age;
//     this.city=city;
// }
// let p1=new Person("Karan",30,"Chennai");
// let p2=new Person("Ravi",30,"Bangalore");
// document.write("Name"+":"+p1.name+"<br>");
// document.write(p1.city+"<br>");
// document.write(p1.age+"<br>");
// document.write(p2.name+"<br>");
// document.write(p2.age+"<br>");
// document.write(p2.city+"<br>");
// let a=document.write(`Enter your name : ${p1.name}<br>`);

// Arrow function

// let x=parseInt(prompt("Enter the number"));
// let y=parseInt(prompt("Enter the number"));
// let z=(a,b)=>{document.write(a+b)}
// z(x,y);

// let a=parseInt(prompt("Enter the number"));
// let b=Math.random();

// let c=prompt("Enter the number");
// let d=parseFloat(prompt("Enter the number"));


// let All=(w,x,y,z)=>{document.write(w+x+y+z)};
// All(a,b,c,d);
// let e=Math.ceil(2.3);
// let f=Math.max(2,3);
//  let g=Math.random()*10;
//  let h=Math.floor(g);
// document.write(e+"<br>");
// document.write(f+"<br>");
// document.write(g+"<br>");
// document.write(h+"<br>");

// //JSON.stringify
// let obj={
//     name: "John",
//     age: 30,
//     city: "New York",
//     address:{
//         street: "5th Avenue",
//         zip: 10001
//     },
//     display:function(){
//         document.write(`Name : ${this.name} <br>`);
//         return this.name + " " + this.age + " " + this.city + " " + this.address.street + " " + this.address.zip;
        
//     }
// }
// document.write(JSON.stringify(obj)+"<br>");
// document.write(obj.display()+"<br>");


// JSON.parse
// let json='{"name":"John","age":30,"city":"New York","address":{"street":"5th Avenue","zip":10001}}';
// let obj1=JSON.parse(json);
// document.write(obj1.name+"<br>");
// document.write(obj1.age+"<br>");
// document.write(obj1.city+"<br>");
// document.write(obj1.address.street+"<br>");
// document.write(obj1.address.zip+"<br>");

// Constructor as a function
// function Person(name,age,city){
//     this.name=name;
//     this.age=age;
//     this.city=city;
// }
// let obj2=new Person("Karan",21,{place:"chennai",pin:600001});
// document.write(obj2.name+"<br>");
// document.write(obj2.age+"<br>");
// document.write(JSON.stringify(obj2.city)+"<br>");
// document.write(obj2.city.place+"<br>");
// document.write(obj2.city.pin+"<br>");

// spread operator
// let obj1={a:1,b:2,c:3};
// let obj2={a:2,d:5,g:6,b:4};

// let obj3={...obj1,...obj2}; 
// let obj4={...obj2,...obj1};
// document.write(JSON.stringify(obj3)+"<br>");
// let obj5={...obj4};
// document.write(JSON.stringify(obj5)+"<br>");


// Deconstructing Object
// let a={name:"John",age:30,city:"New York",address:{place:"Chennai",pin:600001}};
// let {name,age,city:state,id=11,address:{place}}=a;
// document.write(name+"<br>");
// document.write(age+"<br>");
// document.write(state+"<br>");
// document.write(id+"<br>");
// document.write(place+"<br>");

// Array 
// let a = ["a",1,"b",2,"c",3];
// for(item in a){
//     if(a[item]=="c"){
//         a[item]="C";
//     }
// }
// document.write(a[4]+"<br>");
// let a1 = ["a",1,"b",2,"c",3];
// for(item of a1){
//     if(item=="c"){
//         a1[item]="C";
//     }
// }
// document.write(a1[4]+"<br>");

// // Array method
// let a=[1,2,3,4,5];
// a.push(6);
// document.write(a+"<br>");

// a.pop();
// document.write(a+"<br>");


// a.shift();
// document.write(a+"<br>");

// a.unshift(1);
// document.write(a+"<br>");

// document.write(a.slice(1,3)+"<br>");

// a.splice(1,1,200);
// document.write(a+"<br>");


// //For Each method
// let numbers=[1,2,3,4];

// numbers.forEach((num) => {
//     document.write(num*2 + "<br>");
// });

// filter method
let numbers1 = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
let even = numbers1.filter((num) => {
    return num % 2 == 0;
});

document.write("Even numbers: " + even.join(", ") + "<br>");