// 🔹 1) PEGAR OS ELEMENTOS DO HTML
const input = document.getElementById("itemInput");
const addBtn = document.getElementById("addBtn");
const list = document.getElementById("list");
const total = document.getElementById("total");
const done = document.getElementById("done");
const pending = document.getElementById("pending");
const ultimo = document.getElementById("removeLastBtn");
const primeiro = document.getElementById("removeFirstBtn");
const vconsistencia = document.getElementById("vconsistencia");
const domarray = document.getElementById("dompraarray");
const removeCompleted = document.getElementById("removecompleted");

// 🔹 ESTADO (array)
let tasks = [];


function saveTasks(){
  localStorage.setItem("tasks", JSON.stringify(tasks));
}
//funçao que pega o que fica salvo
const savedTasks = localStorage.getItem("tasks");
if(savedTasks){
  tasks = JSON.parse(savedTasks);
}
renderTasks();

// 🔹 FUNÇÃO QUE DESENHA A TELA
function renderTasks() {
  list.innerHTML = "";

  if (tasks.length === 0) {
  const empty = document.createElement("p");
  empty.className = "empty";
  empty.textContent = "Nenhuma tarefa adicionada ainda.";
  list.appendChild(empty);
}


  for (let i = 0; i < tasks.length; i++) {
    const li = document.createElement("li");
    const span = document.createElement("span");
    const checkbox = document.createElement("input");

    span.textContent = tasks[i].text;
    checkbox.type = "checkbox";
    checkbox.className = "task-checkbox";
    checkbox.checked = tasks[i].completed;
    checkbox.setAttribute("aria-label", "Concluir tarefa: " + tasks[i].text);

    //se estiver concluida, aplica a classe:
    if(tasks[i].completed){
      li.classList.add("completed");
    }

    function setCompleted(completed) {
      tasks[i].completed = completed;
      checkbox.checked = completed;
      // Preserve o alvo entre os dois cliques que formam dblclick.
      li.classList.toggle("completed", tasks[i].completed);
      updateCounters();
      saveTasks();
    }

    // Clique na linha continua alternando a conclusão.
    li.addEventListener("click", function(){
      setCompleted(!tasks[i].completed);
    });
    // A caixa também funciona com Tab + Espaço, sem acionar a linha.
    checkbox.addEventListener("click", event => event.stopPropagation());
    checkbox.addEventListener("dblclick", event => event.stopPropagation());
    checkbox.addEventListener("change", () => setCompleted(checkbox.checked));

    //clique duplo para editar
    li.addEventListener("dblclick", function(event){
      event.stopImmediatePropagation();
      const textoNovo = prompt("editar texto ");
      if(textoNovo === null)return;
      if(textoNovo.trim() === "")return;

      const text = textoNovo.trim();
      if (!isValidTaskText(text, i)) return;

      tasks[i].text = text.toLowerCase();
      saveTasks();
      renderTasks();
    })


    li.appendChild(span);
    li.appendChild(checkbox);
    list.appendChild(li);
  }

  updateCounters();
  saveTasks();
}

function updateCounters() {
  total.textContent = "Total de tarefas: " + tasks.length;
  pending.textContent = "Pendentes: " + tasks.filter(task => !task.completed).length;
  done.textContent = "Concluidas: " + tasks.filter(task => task.completed).length;
}

// Mesmas regras para criar e editar; a tarefa atual não é uma duplicata.
function isValidTaskText(text, editingIndex = -1) {
  //nao deixa entrar com menos de 3 caracteres
  if(text.length < 3){
    alert("digite um valor maior que 3 caracteres!");
    return false;
  }

  //nao adciona se for maior que 20 caracteres
  if(text.length > 20){
    alert("limite de caracteres atingido!");
    return false;
  }

    //nao permite apenas numero
  if(!isNaN(text)){
    alert("não é permitido apenas numeros!");
    return false;
  }

    //nao permite primeiro caracter como numero
  if(!isNaN(text[0])){
    alert("nao pode começar com numero!");
    return false;
  }

    //B2 verifica duplicado:
  if (tasks.some((task, index) => index !== editingIndex && task.text === text.toLowerCase())){
    alert("essa tarefa ja existe!");
    return false;
  }

  return true;
}

// 🔹 4) FUNÇÃO DE ADICIONAR
function addItem() {
  const text = input.value.trim();

  if (text === "") {
    alert("Digite um item válido");
    return;
  }

  if (!isValidTaskText(text)) return;

  //limite de 5 entradas de dados
  if(tasks.length >= 5){
    alert("limite de entradas excedida!");
    return;
  }

 


  tasks.push({
    text: text.toLowerCase(),
    completed: false
  });

  renderTasks();

  console.log(tasks);
  input.value = "";
  input.focus();
}

//adciona os itens apertando Enter
input.addEventListener("keydown", function(event){
  if(event.key === "Enter"){
    addItem();
  }
});

//verificar tasks
vconsistencia.addEventListener("click", function(){
  //mostrar o array tasks no console.
  console.log("Arrays: `task`: ", tasks);

  //mostrar tarefas renderizadas no DOM.
  const renderdItems = Array.from(list.children).map(item => item.textContent.trim());
  console.log("Itens renderizados no DOM: ", renderdItems);

  //veridicar se o array e o DOM sao iguais.
  const tasksTexts = tasks.map(task => task.text);
  if(JSON.stringify(tasksTexts) === JSON.stringify(renderdItems)){
    alert("tudo esta consistente!");
  }else{
    alert("ha inconsistencias entre o array e o DOM!");
  }
});

//converter dom pra array
domarray.addEventListener("click", function(){
  const listChildren = Array.from(list.children);
  console.log(listChildren)

  const textos = listChildren.map(item => item.textContent.trim());
  console.log("converter dom pra array: ",textos)
})

 //remove a primeira tarefa.
  primeiro.addEventListener("click", function(){
    tasks.shift();
    renderTasks();
  });

  //remover a ultima tarefa
  ultimo.addEventListener("click",function(){
    tasks.pop();
    renderTasks();
  });

  //
  removeCompleted.addEventListener("click", function(){
    tasks = tasks.filter(task => !task.completed);
    renderTasks();
  });

  //contagem, quantas faltam.


  //total



// 🔹 5) LIGAR O BOTÃO À FUNÇÃO
addBtn.addEventListener("click", addItem);
