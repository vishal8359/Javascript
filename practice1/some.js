//DOM properties
// (1)tagname
// (2)innerText
// (3)innerHtml
// (4)textContent

let btn = document.getElementById("btn");
console.log(btn.tagName);
console.log(btn.innerText);

// If the node is a document or a doctype, textContent returns null.
/* Setting textContent on a node removes all of the node's children and replaces them with a single text node with the given string value.*/
console.log(btn.textContent);

// let container = document.getElementsByClassName("container");
let contain = document.querySelector("#box");

contain.style.border = "2px solid black";
contain.style.marginRight = "1000px";
contain.style.marginLeft = "20px";
contain.style.borderRadius = "15px";

// console.log(container.tagName) - undefined
// console.log(container.innerText) - undefined
// console.log(container.textContent) - undefined

let para = document.getElementsByTagName("p");

console.log(para);
// console.log(para.tagName); - undefined
// console.log(para.innerText); - undefined


//Query Selector
let btn2 = document.querySelector("#btn");

//get attribute
let div = document.querySelector("box");
console.log(div);

let newBtn = document.createElement("button");
newBtn.innerText = "click Please";

//INSERT ELEMENTS - append, prepend, after, before
contain.after(newBtn);

//REMOVE ELEMENTS
newBtn.remove();

// let id = div.getAttribute("id");
// console.log(id);

//set attribute - Overwrite the previous content
//Therefore we use classList instead off set attribute
// console.log(div.setAttribute("id", "box2"));

btn.onmouseover = function() {
    
    let a = 0;
    if(a === 0){
        btn.style.cursor = "pointer";
        btn.style.fontSize = "15px";
        a = 1;
        console.log("working-if");
    }
    if(a === 1){

        btn.style.cursor = "pointer";
        btn.style.fontSize = "12px";
        a = 0;
        console.log("working-else");
    }
};