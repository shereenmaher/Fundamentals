//Fundementals1 

//Q1

var myNumber = 42;
var myName = "shereen";
var temp = myNumber;
myNumber = myName;
myName = temp;

console.log(myNumber);
console.log(myName);

//Q2
for (var i=-52; i<=1066; i++){
    console.log(i); 
}

//Q3

function beCheerful (){

  console.log("goodmorning");

}

for (var i = 1 ; i<= 58; i++){

beCheerful();

}

//Q4

for ( var i = -300;(i<=0 && i!=-3 && i!=-6); i++){

  if (i%3 ==0){

     console.log(i);

  }

}

//Q5

var i =2000;

while(i <= 5280){

 console.log(i);

 i++;

}

//Q6

month = 5;

day = 10;

if ( (month == 7 && day == 10)|| (day == 10 && month == 7)){

 console.log("How did You Know!")

}

else{

console.log("Just another day...")

 }//to become more advanced we need to ask the user to input the month and day 

 //Q7

var year = 2020;

if (year%4== 0  || year%100!==0  && year%400==0){

 console.log("leap year")

}

else {

  console.log("not leap year")

}

 //Q8

count =0;

for (var i = 512; i<=4096; i++){

  if (i%5 ==0){

    console.log(i);

    count++;

  }

}

console.log(count);

 //Q9

 for (var i = 1; i<=100; i++){
    if (i%5 ==0){
        console.log("Coding");
    }
    if (i%10 ==0){
        console.log(" Dojo");
    }
    
 }

 //Q10
//incoming = 5000;

function income (incoming){

console.log(incoming);

}

income(5000);

//Q11
function odd (num){
    if (num%2 !=0){
        console.log(num);
    }
}       for (var i = -300000; i<=300000; i++){
    odd(i);
}     

//Q12

function countDown (num){
    num = num-4;
    return num;
}

var num = 2016;
while(num>0){
  console.log(num);
  num= countDown(num);
}

//Q12

var array = [2,9,3];
num = array.pop();
for (var i=3; i > 0; i--){
    num=num*i;
    console.log(num);// Ik its not doing the right task
}