// console.log(window);
// console.log(document);
// console.dir(document); //gives object view of elements

// let heading1=document.getElementById("heading");
// console.log(heading1);

// let divs=document.getElementsByClassName("box");
// console.log(divs);

// let heading2=document.getElementsByTagName("h2");
// console.log(heading2);

// let head=document.querySelector("#heading");
// console.log(head);

// let boxes=document.querySelectorAll(".box");
// console.log(boxes);


// head.innerText="this is my first lecture";
// console.log(head.innerText);
// console.log(head.innerHTML);
// console.log(head.tagname);
// console.log(head.textContent);

// boxes[0].innerText="Apple";
// boxes[1].innerText="mango";
// boxes[2].innerText="cherry";


// let fruits=["apple","mango","cherry"];
// boxes.forEach((item,index)=>{
//     item.innerText=fruits[index];
// });

// create new element
let head=document.querySelector("#heading");
let element1=document.createElement("h3");
element1.innerText="Dom traversal";
head.append(element1);

let body1=document.querySelector("body");
let element2=document.createElement("button");
element2.innerText="click";
body1.append(element2);
element2.style.color="green";
element2.style.backgroundColor="white";


let paragraph=document.querySelector(".para");
console.log(paragraph.getAttribute("class"));
// console.log(paragraph.setAttribute("class","npara"));
paragraph.classList.add("npara");


let fname=document.querySelector("#name");
console.log(fname.setAttribute("placeholder","enter full name"));









