const token = localStorage.getItem("token");
const container = document.getElementById("todo-list");

function addDiv({ id, text, parent = document.body }) {
  const d = document.createElement('div');
  d.className = 'todo-item';

  // Create checkbox
  const checkbox = document.createElement('input');
  checkbox.type = 'checkbox';

  // Create label/text node
  const label = document.createElement('span');
  label.textContent = text;

  // Append checkbox and label to the div
  d.appendChild(checkbox);
  d.appendChild(label);

  // Append the div to the parent
  parent.appendChild(d);

  return d;
}

async function getTodos(e){
    try{
        const response = await axios.get(
            "http://localhost:3000/todo/todos",
            {
                headers: {
                    "Content-Type": "application/json",
                    "token": token
                }
            }
        );
        for(let i=0; i<response.data.length; i++){
            const task = (response.data[i]["task"]);
            addDiv({id:'todo', text: task, parent:container})
        }

    } catch (error) {
        console.log(error.message);
    }
}

async function addTodo(e){
    try{
        const task = document.getElementById("task").value;

        const response = await axios.post(
            "http://localhost:3000/todo/addtodo",
            {
                task: task
            },
            {
                headers:{
                    "Content-Type": "application/json",
                    "token": token
                }
            }
        );

        //clear the input
        document.getElementById("task").value = "";
        addDiv({id:'todo', text: task, parent: container})

    } catch (error) {
        console.log(error.message);
    }
}


async function logout(e) {
    try{
        localStorage.removeItem("token");
        window.location.href = "./index.html";
    } catch (error) {
        console.log(error.message);
    }
}
document.addEventListener("DOMContentLoaded", () => {
    getTodos();

    const addButton = document.getElementById("addTodo");
    addButton.addEventListener("click", addTodo);

    const logoutButton = document.getElementById("logout");
    logoutButton.addEventListener("click", logout);
});