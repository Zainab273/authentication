import supabase from "./config.js"

const username = document.getElementById('username')
const main = document.getElementById('main')
const title = document.getElementById('title')
const description = document.getElementById('description')
const addTodo = document.getElementById('addTodo')
const priority = document.getElementsByName('priority')

// Fetch current user
async function loadUser() {
  const { data } = await supabase.auth.getUser()
  if (data?.user) username.innerText = data.user.user_metadata.Name || "User"
}
loadUser()

// Add todo
addTodo.addEventListener('click', async () => {
  let selectedPriority
  for (let p of priority) if (p.checked) selectedPriority = p.value

  if (!title.value || !description.value) {
    alert("Please fill all fields")
    return
  }

  const { error } = await supabase.from('Todos').insert({
    title: title.value,
    description: description.value,
    priority: selectedPriority
  })

  if (error) alert("Error adding todo")
  else {
    alert("Todo added!")
    title.value = ""
    description.value = ""
    AllTodos()
  }
})

// Fetch all todos
async function AllTodos() {
  const { data, error } = await supabase.from('Todos').select('*')
  if (error) return console.log(error)
  showTodos(data)
}

function showTodos(todos) {
  main.innerHTML = ""
  todos.forEach(todo => {
    main.innerHTML += `
      <div class="card p-3 priority-${todo.priority}" style="width:18rem;">
        <h5>${todo.title}</h5>
        <p>${todo.description}</p>
        <span class="badge bg-secondary">${todo.priority}</span>
      </div>
    `
  })
}

AllTodos()
