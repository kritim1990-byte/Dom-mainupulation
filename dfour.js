// console.log(window);
// console.log(document);
// console.dir(document);// provides object view

// let heading1=document.getElementById("heading");
// console.log(heading1);

// let boxes=document.getElementsByClassName("box");
// console.log(boxes);

// let htag= document.getElementsByTagName("h2");
// console.log(htag);

// let heading1=document.querySelector("#heading");
// console.log(heading1);
// let boxes=document.querySelectorAll(".box");
// console.log(boxes);

// console.log(heading1.innerText);
// console.log(heading1.innerHTML);
// console.log(heading1.tagName);
// console.log(heading1.textContent);

// // create element 

// let element1=document.createElement("h3");
// element1.innerText="DOM Lecture 2";
// heading1.append(element1);


// let body1=document.querySelector("body");

// let element2=document.createElement("button");
// element2.innerText="Click Me";
// body1.append(element2);
// element2.style.color="green";
// element2.style.backgroundColor="white";


// let boxes=document.querySelectorAll(".box");

// boxes[0].innerText="apple";
// boxes[1].innerText="banana";
// boxes[2].innerText="Mango";

// let array=["Nokia","oppo","vivo"];
// boxes.forEach((itemname,index)=>{
// itemname.innerText=array[index];
// });



// let element4=document.createElement("h4");
// element4.innerText="This is my second lecture of Dom";
// heading1.append(element4);

// let newbutton=document.createElement("button");
// newbutton.innerText="click me";
// let body2=document.querySelector("body");
// body2.prepend(newbutton);
// newbutton.style.color="green";
// newbutton.style.backgroundColor="blue";

// element4.remove();

let paragraph=document.querySelector(".para");
console.log(paragraph.getAttribute("class"));
// console.log(paragraph.setAttribute("class","newpara"));

// to append classes we use classlist

paragraph.classList.add("newpara");

let fname=document.querySelector("#name");
console.log(fname.getAttribute("placeholder"));
console.log(fname.setAttribute("placeholder","enter your full name"));


