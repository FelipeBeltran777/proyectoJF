//manipulacion del dom
const input = document.getElementById("taskInput");
const button = document.getElementById("addTaskBtn");
const list = document.getElementById("taskList");

button.addEventListener("click", function () {

    //agregar tarea
    const taskText = input.value;
  
    if (taskText === "") return;
  
    const li = document.createElement("li");
  
    li.textContent = taskText;
  
    list.appendChild(li);
  
    input.value = "";

    //Eliminar
    li.addEventListener("click", function(){
    li.remove();
    })

    input.addEventListener("keypress", function(event) {
        if(event.key === "Enter"){
           button.click();
        }
    })
  
  });


  
