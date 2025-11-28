var add = document.querySelector('.add_button');
var input = document.querySelector('.input_task');
var list = document.querySelector('.list_of_tasks');

var tasks = [];
function show_tasks(){
  list.innerHTML = '';
  
  for (let i = 0; i<tasks.length; i++){
    
    list.innerHTML += `
    <div class="${i}" style="display: flex; flex-direction: row; margin-top: 20px;"><h3>la tâche ${i+1}: ${tasks[i]}</h3><button class="Complete_button">non Complété</buttonc><button class="Delete_button" index_data="${i}">Supprimer</button></div> `;
    
    input.value = '';
    
  }
}

function createTaskElement(){
  var task_name = input.value;
  if(task_name === ""){
    alert("Veuillez entrer une tâche valide.");
    return;
  }
  tasks.push(task_name);
  show_tasks();
 
}
function delete_task(index){
  tasks.splice(index,1);
  show_tasks();
}

add.addEventListener('click', function(){
  createTaskElement();
})
list.addEventListener('click', function(event){
  if (event.target.classList.contains('Delete_button')){
    const index = parseInt(event.target.getAttribute('data-index'));
    delete_task(index);
  }
})
list.addEventListener('click', function(event){
  if (event.target.classList.contains('Complete_button')){
    event.target.innerHTML = 'Complété';
    
  }
})
input.addEventListener('keypress', function(event){
  if(event.key === 'Enter'){
    createTaskElement();
  }
});


