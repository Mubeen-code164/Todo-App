 
 function delete_Todo(event){
  event.target.closest(".childdiv").remove()
}

function edit_Todo(event){
 const paragraphElement = event.target.parentNode.querySelector("p")
 const newText = prompt("enter new updated text" , paragraphElement.textContent)
  if(newText){
    paragraphElement.textContent = newText}
}



function todo_app(event) { 
    event.preventDefault() 
    const userInput = document.querySelector(".userinput").value
    const outPut = document.querySelector(".output")
    outPut.innerHTML +=`
    <div class="childdiv">
    <p>${userInput}</p>
    <button class="edit-btn" onclick="edit_Todo(event)"><i class="bi bi-pencil-square"></i></button>
    <button class="delete-btn" onclick="delete_Todo(event)"><i class="bi bi-trash"></i></button>
    </div>
    
    
    `
    document.querySelector(".userinput").value=""



}
