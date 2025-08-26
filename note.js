

const btn = document.getElementById("btn");
const noteContainer = document.getElementById("notes-container");

function addNote(){
    
    let div = document.createElement("DIV");
   
    let textarea = document.createElement("TEXTAREA");
    let span = document.createElement("SPAN");
    noteContainer.appendChild(div);
    // console.log(44)
    div.classList.add("row")
    // console.log(1)
    textarea.setAttribute("placeholder", "Enter your notes")
    textarea.setAttribute("cols", "30")
    textarea.setAttribute("rows", "10")
    
    div.appendChild(textarea);
    
    
    div.appendChild(span);
    
    span.innerHTML = "\u00d7"
    // console.log(2)
    saveData();
   
}

noteContainer.addEventListener("click", function(e){
    if(e.target.tagName === "SPAN"){
        e.target.parentElement.remove();
        saveData();
    }
    
    
})

function saveData(){
    localStorage.setItem("data", noteContainer.innerHTML);
}
function showData(){
    noteContainer.innerHTML = localStorage.getItem("data")
}
