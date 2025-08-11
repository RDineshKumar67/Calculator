// window.alert("Welcome to our website")


// document.write(5);


// var a=10;
// var b=20;   // Global variable
// if(true){
//     var x=100;
// }
// f(true){
//     let y=200;  //local variable
//     document.getElementById('para 2').innerHTML=y; //can access
// }


// document.getElementById('para 1').innerHTML=x;
// document.getElementById('para 2').innerHTML=y; //can't access


// var age=18;
// if(age>18){
//     document.getElementById('para1').innerHTML="He is Eligible to vote";
// }
// else if(age<18){
//     document.getElementById('para1').innerHTML="He is not Eligible to vote";
// }
// else{
//     document.getElementById('para1').innerHTML="He is  Eligible to vote";
// }


// var age=19;
// var weight=160;
// if (age>18){
//     if(weight<120){
//         document.getElementById('para1').innerHTML="He can jump";
//     }
//     else{
//         document.getElementById('para1').innerHTML="Extra ropes will be added";
//     }
// }
// else{
//             document.getElementById('para').innerHTML="He can't jump";
//  }


// var mn=19;
// switch(mn){
//     case 1:
//         document.getElementById('para1').innerHTML="January";
// break;
//  case 2:
//         document.getElementById('para1').innerHTML="February";
// break;
//  case 3:
//         document.getElementById('para1').innerHTML="March";
// break;
// default:
//             document.getElementById('para1').innerHTML="Invalid Input";
// break;
// }


// for(let i=1;i<10;i++){
//         document.getElementById('para1').innerHTML+=i+" ";
// }


// const Array=["Dinesh","Mahesh","Sree","Hari"];
// document.getElementById('para1').innerHTML=Array[2];

// function add(a,b){
//     return a+b;
// }
// var a=10;
// var b=20;
// var c=add(a,b);
// document.getElementById('para1').innerHTML=c;

while(true){
    var a=parseInt(prompt("Enter the first number"));
    var b=parseInt(prompt("Enter the second number"));
    var op=prompt("Enter the operator");
    var res;
    if(op==='+'){
        res=a+b;
        document.getElementById('output').innerHTML+='output is '+res;
        break;
    }
    else if(op==='-'){
        res=a-b;
        document.getElementById('output').innerHTML+='output is '+res;
        break;
    }
    else if(op==='*'){
        res=a*b;
        document.getElementById('output').innerHTML+='output is '+res;
        break;
    }
    else if(op==='/'){
        res=a/b;
        document.getElementById('output').innerHTML+='output is '+res;
        break;
    }
    else{
        res='invalid op';
    }
    console.log("output",+res);
}