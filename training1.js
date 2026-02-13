var a;
var b = 5;

console.log(a);

var a = 7;

console.log(a);

var c = "you can add a ";

c = c + "string";

console.log(c);


//window.alert("help me");

let fullname="brocode"


document.getElementById("p2").textContent=fullname
document.getElementById("p3").textContent=`Your name is ${fullname}`


//window.prompt("How are you")

let username

document.getElementById("submit").onclick=function(){
    username=document.getElementById("input").value
    document.getElementById("p1").textContent=  `Welcome ${username}`
}


let age=window.prompt("u what age")
age=Number(age)
age+=5

console.log(age)

