
// Variables

// var =   redeclear and updated  this is function scoped ///////////////////////
// var a = 10;
// var b = 20;
// var result = a + b
// console.log(result)


// let = cannot be redeclear but can be updated  this is block scoped ///////////////////////////////////
// let age = 25
// console.log('Age', age)

// age = 40;
// console.log('Age', age);


// const cannot be redeclear and also cannot updated this is block scoped   ///////////////////
// const country = 'country';
// console.log(country)




// Data Types = string , number  Boolean, null, undefined, BigInt .........................

// let namae = "Ahmed";                                    //string
// let number = 12345;                                   //number
// let isemployee = true;                                // Boolean
// let address;                                         //undefined
// let car = null;                                       //null
// let uniqueId = Symbol("id");
// let BigInt = 2121548888875426520214124785487487n;     //BigInt

// console.log(typeof namae)
// console.log(typeof number)
// console.log(typeof isemployee)
// console.log(typeof address)
// console.log(typeof car)
// console.log(typeof uniqueId)
// console.log(typeof BigInt)



// Operators: arithmetic,comparison, logical ....................

// let x = 50;
// let y = 3;

// console.log(x + y);        // 53
// console.log(x - y);        // 47
// console.log(x * y);        // 150
// console.log(x / y);        // 16.6666
// console.log(x % y);        // 2 two is reminder


// Input/Output: console.log(), prompt() (basic)  //////////////////////

// let num1 = prompt("Enter you first number")
// let num2 = prompt("Enter you second number")
// let sum = Number(num1) + Number(num2) 
// console.log("Your total sum number ", sum)




// Conditionals: if, else, switch  ///////////////////////
// let Name = prompt("Enter your name")
// let Age = prompt("Enter you Age")
// if (Age > 17) {
//     console.log("Your elegible to married", Name)
// }

// else {
//     console.log("Your are not elegible to married because you are little ", Name)

// }


// Day name With switch   ...............................
// let Day = Number(prompt("Please Enter any number 1 to 7"))
// switch(Day){
//     case 1:
//     console.log("Sunday");
//     break;
//     case 2:
//     console.log("monday");
//     break;
//     case 3:
//     console.log("Tusday");
//     break;
//     case 4:
//     console.log("Wednesday");
//     break;
//     case 5:
//     console.log("Thirsday");
//     break;
//     case 6:
//     console.log("Friday");
//     break;
//     case 7:
//     console.log("Saturday");
//     break;
//     default:
//         console.log("Envalid day number")
// }



// Month name with switch  .....................

// let monthnumber = Number(prompt("Enter a month number 1 to 12"));
// switch (monthnumber) {
//     case 1:
//         console.log("January");
//         break;
//     case 2:
//         console.log("February");
//         break;
//     case 3:
//         console.log("March");
//         break;
//     case 4:
//         console.log("April");
//         break;
//     case 5:
//         console.log("May");
//         break;
//     case 6:
//         console.log("June");
//         break;
//     case 7:
//         console.log("July");
//         break;
//     case 8:
//         console.log("August");
//         break;
//     case 9:
//         console.log("September");
//         break;
//     case 10:
//         console.log("October");
//         break;
//     case 11:
//         console.log("November");
//         break;
//     case 12:
//         console.log("December");
//         break;
//     default:
//         console.log("invalid month number please enter valid month number");
// }


// Loops: for, while, for...of, break/continue


// foor loop  ........................
// print number 1 to 10
// for (let i = 0; i <= 10; i++) {
//     console.log(i)
// }


// // sum number 1 to 10  .........................
// let num = 10;
// let sum = 0;
// for (let i = 1; i <= num; i++) {
//     sum += i;
// }

// console.log("total number" , sum)



// break/continue .......................
// for (let i = 1; i <= 10; i++) {
//     if (i === 8) {
//         continue;
//     }
//     if (i === 4) {
//         break;
//     }
//     console.log("break and continue" , i);
// }



// // while loop  print number till 50 ....................

// let i = 1;

// while (i <= 50) {
//     console.log( "number",i);
//     i++;
// }



// // do while loop ....................

// let z= 1;

// do{
//     console.log("print number with do while",z)
//     z++;
// } while(z<=10);