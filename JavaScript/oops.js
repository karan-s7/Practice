// class phone{
//     constructor(brand, model, price){
//         this.brand = brand;
//         this.model = model;
//         this.price = price;
//     }
   

// }
// display(){
// // let p1 = new phone("Samsung","S22","20000");
// // let p2 = new phone("Apple","15pro","10000")
// document.write(`Name: ${p1.name}`)
// // document.write("Brand :" + p1.brand+"<br>")
// // document.write("Model :"+p1.model+"<br>")
// // document.write("Price : " +p1.price +"<br>")
// // document.write("<br>")
// // document.write("Brand :" + p2.brand+"<br>")
// // document.write("Model :"+p2.model+"<br>")
// // document.write("Price : " +p2.price +"<br>")
// }
// let p1 = new phone("Samsung","S22","20000");
// p1.display()


//    // document
// class Car{
//     constructor(name,year){
//         this.name = name;
//         this.year=year;
//     }
//     age(){
//         const date= new Date()
//         return date.getFullYear().this.year
//     }
// }

//Inheritance
// class phone{
    
//     constructor(mobile,brand){
        
//         this.mobile=mobile
//         this.brand=brand;

// }   
// }


//  class smartmobile extends phone{
//     constructor(mobile,brand,num){
//         super(mobile,brand)
//         this.num=num;
//     }     
// display(num){
//     this.num=num;
//     document.write(`Mobile: ${this.mobile} Brand: ${this.brand} Num: ${this.num}`)

//     }

//  }
// let per=new smartmobile("Nokia","smart",555)
// per.display(111)

// Object Initilization and construction
// class phone{
//     constructor(mobile,brand)
// {
//    this.mobile=mobile
//    this.brand=brand 
// }}
// const p=new phone("Nokio","One")
// // document.write("brand:"+p.brand+"<br>"+"mobile:"+p.mobile+"<br>")


// class smartmobile extends phone{
//     constructor(mobile,brand,num){
//         super(mobile,brand)
//         this.num=num
        
//     }

// }
// const d=new smartmobile("Samsung","Huwawe",222)
// document.write("brand:"+d.brand+"<br>"+"mobile:"+d.mobile+"<br>"+"Num:"+d.num)

// let arr=[1,2,3,4,5,6,7,8,9,10]
// class name{
//     constructor(arr){
//         this.arr=arr
//     }
//     display(arr){
//         this.arr=arr
//         for(let item of arr){
//             document.write("<br>"+"Array"+item+"<br>")
//         }
// }
// }
// let b=new name()
// b.display(arr)

// function changestyle(){
//     document.getElementsByName("demo")[0].style.backgroundColor="red"
    
// }
// function changetext(){
//     document.getElementById("demo").innerHTML="Welcome";
// }

// ...........Elements By  Name.............
// let arr=["a","b","c","d"]
// function changestyle(){
//     let elements=document.getElementsByName("a1")
//     let color=["red","green","blue","yellow"]
//     for(let i=0;i<elements.length;i++){
//         elements[i].style.color=color[i]
//     }
// }

// ...........Elements By Tag Name.............
// function changestyle() {
//     let elements = document.getElementsByTagName("h1");
//     let color = ["red", "green", "blue", "yellow"];
//     for (let i = 0; i < elements.length; i++) {
//         elements[i].style.color = color[i]; 
//     }
// }

// // ...........Elements By Class Name.............
// function changestyle() {
//     let elements = document.getElementsByClassName("a1")
//     let color = ["red", "green", "blue", "yellow"];
//     for (let i = 0; i < elements.length; i++) {
//         elements[i].style.color = color[i]; 
//     }
// }

function changeStyle() {
     let element=document.getElementById("demo");
     let val=element.value
     let a=document.write(val)
     document.getElementById("a1").innerHTML=a


    }



