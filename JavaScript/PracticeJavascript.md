# JavaScript Code Examples and Exercises

## Objects and For-In Loops
```javascript
// Create an object
let obj = {
    name: "John",
    age: 30,
    city: "New York"
};

// Iterate over the object's properties using a for-in loop
for(let key in obj) {
    console.log(key +" : " + obj[key]);
}
```

## Arrays and For-Of Loops
```javascript
// Create an array
let a1 = [1,2,3,4,5];

// Iterate over the array's elements using a for-of loop
for(let item of a1) {
    console.log(item);
}
```

## Rest Parameters
```javascript
// Define a function with a rest parameter
function add(x,y=5) {
    document.write(`Sum : ${x+y} <br>`);
    (function() {
        document.write(`Sub : ${5*5}`);
    })();
}

// Call the function with two arguments
let name = add;
name(3,4);
```

## Invoking Methods as Functions
```javascript
// Define an object with methods
let person = {
    Firstname: "John",
    lastname: "Wick",
    Standard:"12th",
    Marks:"90",
    fullname: function() {
        return this.Firstname + " " + this.lastname+"<br>";
    },
    Qualification: function() {
        return this.Standard + " " + this.Marks+"<br>";
    }
};

// Invoke the object's methods as if they were standalone functions
document.write(person.fullname);
document.write(person.Qualification);
```

## Invoking Functions as Constructors
```javascript
// Define a constructor function
function Person(name,age,city) {
    this.name = name;
    this.age = age;
    this.city = city;
}

// Create a new object using the constructor function
let obj2 = new Person("Karan",21,{place:"chennai",pin:600001});

// Access the object's properties
document.write(obj2.name);
document.write(obj2.age);
document.write(JSON.stringify(obj2.city));
document.write(obj2.city.place);
document.write(obj2.city.pin);
```

## Spread Operator
```javascript
// Create two objects
let obj1 = {a:1,b:2,c:3};
let obj2 = {a:2,d:5,g:6,b:4};

// Create a new object using the spread operator
let obj3 = {...obj1,...obj2};
let obj4 = {...obj2,...obj1};

// Log the new objects to the console
document.write(JSON.stringify(obj3));
document.write(JSON.stringify(obj4));
```

## Object Destructuring
```javascript
// Create an object
let a = {name:"John",age:30,city:"New York",address:{place:"Chennai",pin:600001}};

// Destructure the object's properties
let {name,age,city:state,id=11,address:{place}} = a;

// Log the destructured properties to the console
document.write(name);
document.write(age);
document.write(state);
document.write(id);
document.write(place);
```

## Array Methods
```javascript
// Create an array
let a = [1,2,3,4,5];

// Use the push() method to add an element to the array
a.push(6);

// Use the pop() method to remove the last element from the array
a.pop();

// Use the shift() method to remove the first element from the array
a.shift();

// Use the unshift() method to add an element to the beginning of the array
a.unshift(1);

// Use the slice() method to extract a portion of the array
document.write(a.slice(1,3));

// Use the splice() method to modify the array
a.splice(1,1,200);
```

## ForEach Method
```javascript
// Create an array
let numbers = [1,2,3,4,5,6,7,8,9,10];

// Use the forEach() method to iterate over the array and log each element
numbers.forEach((num) => {
    document.write(num*2 + "<br>");
});
```

## Filter Method
```javascript
// Create an array
let numbers1 = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

// Use the filter() method to extract even numbers from the array
let even = numbers1.filter((num) => {
    return num % 2 == 0;
});

// Log the filtered array to the console
document.write("Even numbers: " + even.join(", ") + "<br>");
```