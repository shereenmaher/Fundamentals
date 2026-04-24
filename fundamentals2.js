
//-------------------------
//fundementalTwo
//Q1
var x=5;//global variable
var arr = [];
function countDown(x){
    while(x>=0){
        arr.push(x);
        x--;
    }

return(arr);
}

//countDown(x);
console.log(countDown(x));
console.log(arr.length);
//----------------------------


//Q2
var arr = [1,2];
function printReturn(arr){
    console.log(arr[0]);
    return arr[1];
} // what if i want to solve this question using for loop and conditional satement

//Q3-a
var sum = 0;
var array=[5,9,8,7,7];
function plusLength(array){
    
    sum = array[0]+array.length;
    return sum;
}

console.log(plusLength(array));

//Q3-b
var sum = 0;
var array=["shereen",9,8,7,7];
function plusLength(array){
    
    sum = array[0]+array.length;
    return sum;
}

console.log(plusLength(array));// with a string as the first value of the array it concatantes it with the length

//Q3-c
var sum = 0;
var array=[true,9,8,7,7];
function plusLength(array){
    
    sum = array[0]+array.length;
    return sum;
}

console.log(plusLength(array));// with a string as the first value of the array as boolean it sums the boolean value with the length if true it adds one if false it adds zero

//Q4+Q5- I solved Q4 first then when i looked at Q5 i found out that i've already solved it :)

var x = [1,3,5,7,9,13]; // you can give the function any array you want

function greaterSecond(x){

    var greater = x[0];
    var count = 0;
    for (var i =1 ; i < x.length ; i++){
        if (x[i] > x[1]){
            greater = x[i];
            count++;
            console.log(greater);
        }
    }
return count;
}
console.log(greaterSecond(x));// when the array is only one element it , the count will be zero so it will print zero

//Q6

var num1 = 5;
var num2 = 2;
var newArray = [];

function lengthValue (num1,num2){
    if ( num1 == num2){
        console.log("Jinx!");
    }
    if ( num1 !== num2){
      for ( var i = 0 ; i < num1 ; i++){
           newArray.push(num2);
      }
     
    }
return newArray; 
}
console.log(lengthValue(num1,num2));

//Q7
var arrayF =[2,2];
function fitFirstValue(arrayF){
    if(arrayF[0] > arrayF.length){
        console.log("Too Big!")
    }
    else if(arrayF[0] < arrayF.length){
        console.log("Too Small!")
    }
    else{
        console.log("Just Right!")
    }
}
fitFirstValue(arrayF);

//Q8

var fDegrees = 90;
function fahernheitToCelsius(fDegrees){
    var cels = (fDegrees-32)* (5/9);
return cels;
}
console.log(fahernheitToCelsius(fDegrees));

//Q9

var cDegrees = 32.2222;
function celsiusToFahernheit(cDegrees){
    var feh = (9/5*cDegrees)+32
return feh;
}
console.log(celsiusToFahernheit(cDegrees));


function celsiusToFahernheitEquate(){
    for ( var i =200; i > -200 ; i-- ){
         var feh = (9/5*i)+32;
         if (feh == i){
            console.log("This is the value where feh & cel equate, The value is: " + feh);
        }
    
    }
    
}
celsiusToFahernheitEquate();