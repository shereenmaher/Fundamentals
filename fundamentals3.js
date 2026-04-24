//Q1-Biggie Size
var array = [-1,3,5,-5];
function biggieSize(array){
    for ( var i = 0 ; i < array.length ; i++){
        if (array[i] > 0){
            array[i] = "big";
        }
    }
    return array;
}
console.log(biggieSize(array));

//Q2-print Low ,Return High
var arr = [1,5,4,3,-1];
function printLowReturnHigh(arr){
    var high = arr[0];
    var low  = arr[0];
    for ( var i =0 ; i< arr.length ; i++){
        if(low > arr[i]){
            low = arr[i]
        }
        if(high < arr[i]){
            high = arr[i];
        }
    }
    console.log (low);
    return high;
}
var temp =printLowReturnHigh(arr);
console.log(temp);

//Q3-Print one , Return Another
var numbers = [ 5,10,1,3,-5,4];
function printOneReturnanother(numbers){
    var odd = 0;
    for ( var i = 0 ; i < numbers.length-1; i++ ){
        console.log(numbers[i+1]);
    }
    for(var j = 0 ; j < numbers.length; j++){
          if (numbers[j] % 2 !== 0 ){
            return numbers[j];
        }
    }
      
}
//to check if i return the correct number
var temp =printOneReturnanother(numbers);
console.log(temp);

//Q4 Double Vision
var numbersTwo = [1,2,3];

function double (numbersTwo){
    var newArray = [];
    for ( i = 0 ; i < numbersTwo.length ; i++){
        var temp= numbersTwo[i]*2;
        newArray.push(temp);
    }
return newArray;
}
var x =double(numbersTwo);//to check my return
console.log(x);

//Q5-count positives
var numbersThree = [-1,1,1,1];
function countPositives (numbersThree){
    var count = 0;
    for (i=0; i < numbersThree.length; i++){
        if (numbersThree[i] > 0 ){
            count++;
        }

    }
    numbersThree[numbersThree.length-1]= count;
    return numbersThree;
}
var result=countPositives(numbersThree);
console.log(result);

//Q6- Evens & Odds
var numbersFour = [1,2,2,2,5,5,5];
function EvenOdd(numbersFour){
    for ( var i = 0 ; i < numbersFour.length-2; i ++){
        if(numbersFour[i] % 2 !== 0 && numbersFour[i+1] %2 !== 0 && numbersFour[i+2] % 2 !== 0){
            console.log("Thats odd!");
        }
        if(numbersFour[i] % 2 == 0 && numbersFour[i+1] %2 == 0 && numbersFour[i+2] % 2 == 0){
            console.log("Even more so!");
        }
    }
}
EvenOdd(numbersFour);

//Q7 Increment the Seconds
var numbersFive = [1,2,3];
var numbersFiveUpdate = [];

function addOneOdd(numbersFive){
    for ( var i = 0 ; i < numbersFive.length; i++){
        if (numbersFive[i] %2 == 0 ){
            console.log(numbersFive[i]);
            numbersFiveUpdate.push(numbersFive[i]);
        }
        if(numbersFive[i] %2 !==0 ){
            numbersFive[i]= numbersFive[i] + 1;
            console.log(numbersFive[i]);
            numbersFiveUpdate.push(numbersFive[i]);

        }
    }
return numbersFiveUpdate;
}
var x =addOneOdd(numbersFive);
console.log(x);

//Q8-Previous Lengths

var names = ["shereen", " maher","duaa"];
var numberss = [];
function previousLength(names,numberss){
    
    for ( i=1; i<names.length; i++){
        numberss[i] =names[i-1].length;
        console.log(numberss[i]);
        
    }
    for (var i =1 ;i < names.length; i++){
        names[i]=numberss[i];
    }
return names;
}

var tem = previousLength(names,numberss);
console.log(tem);//there's no [-1] so the first element of the array stays string and couldn't do it in the same array

//Q9-Add seven to Most

var arrayOne = [1,5,10,11];

function addSeven(arrayOne){
    var resultArray=[];
    for (i=1 ; i<arrayOne.length; i++){
        arrayOne[i]= arrayOne[i]+7;
        resultArray.push(arrayOne[i]);
    }
return resultArray;
}
var test = addSeven(arrayOne);
console.log(test);

//Q-10 Reverse Array

var arrayTwo= [2,4,6,1,3];
function reverseArray(arrayTwo){
    var temp = 0;
    console.log(arrayTwo);
    for (i=0; i<arrayTwo.length ; i++){
        x = arrayTwo[i];
        arrayTwo[i]=arrayTwo[arrayTwo.length-1]
        arrayTwo[arrayTwo.length-2]=x;
    }
    return arrayTwo;
}
var y = reverseArray(arrayTwo);
console.log(y);// wrong solution and still thinking about it 
