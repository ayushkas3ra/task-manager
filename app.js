let tasks = []
let currentFilter = 'all'

const showAllBtn = document.querySelector('.showAllBtn')
const showActiveBtn = document.querySelector('.showActiveBtn')
const showDoneBtn = document.querySelector('.showDoneBtn')
const clearBtn = document.querySelector('.clearBtn')

const taskList = document.querySelector('.tasks')
const submitForm = document.querySelector('#submitForm')
const taskInput = document.querySelector('#inputArea')
const statusText = document.querySelector('.statusText')

showAllBtn.addEventListener('click', () => {
  currentFilter = 'all'
  render()
})

showActiveBtn.addEventListener('click', () => {
  currentFilter = 'active'
  render()
})

showDoneBtn.addEventListener('click', () => {
  currentFilter = 'done'
  render()
})

clearBtn.addEventListener('click', () => {
  tasks = tasks.filter((task) => task['done'] === false)
  saveTasks()
  render()
})

function render() {
  showActiveBtn.classList.remove('active-filter')
  showDoneBtn.classList.remove('active-filter')
  showAllBtn.classList.remove('active-filter')

  if (currentFilter === 'all') {
    showAllBtn.classList.add('active-filter')
  }
  if (currentFilter === 'active') {
    showActiveBtn.classList.add('active-filter')
  }
  if (currentFilter === 'done') {
    showDoneBtn.classList.add('active-filter')
  }

  taskList.replaceChildren()

  let visibleTasks = tasks

  if (currentFilter === 'active') {
    visibleTasks = visibleTasks.filter((task) => task['done'] === false)
  }

  if (currentFilter === 'done') {
    visibleTasks = visibleTasks.filter((task) => task['done'] === true)
  }

  if (visibleTasks.length === 0) {
    const emptyMessages = {
      all: 'No tasks to display',
      active: 'No active tasks',
      done: 'No completed tasks',
    }
    const noTasksElement = document.createElement('li')
    noTasksElement.textContent = emptyMessages[currentFilter]
    taskList.appendChild(noTasksElement)
  }

  visibleTasks.forEach((task) => {
    const taskItem = document.createElement('li')
    taskItem.dataset.id = task['id']

    const checkbox = document.createElement('input')
    checkbox.type = 'checkbox'
    checkbox.checked = task['done']
    checkbox.dataset.action = 'toggle'

    const taskText = document.createElement('span')
    taskText.textContent = task['text']

    if (task['done']) {
      taskText.classList.add('completed')
    }

    const deleteButton = document.createElement('button')
    deleteButton.textContent = 'delete'
    deleteButton.classList.add('deleteBtn')
    deleteButton.dataset.action = 'delete'

    taskItem.appendChild(checkbox)
    taskItem.appendChild(taskText)
    taskItem.appendChild(deleteButton)

    taskList.appendChild(taskItem)
  })

  const remainingTasks = tasks.filter((task) => task['done'] === false)
  statusText.textContent = `${remainingTasks.length} ${remainingTasks.length === 1 ? 'task' : 'tasks'} remaining`
}

submitForm.addEventListener('submit', (event) => {
  event.preventDefault()

  const taskDescription = taskInput.value.trim()
  if (!taskDescription) return

  const id = crypto.randomUUID()

  const task = {
    text: taskDescription,
    id: id,
    done: false,
  }

  tasks.push(task)
  saveTasks()

  submitForm.reset()

  render()
})

taskList.addEventListener('click', (event) => {
  const action = event.target.dataset.action
  if (!action) return

  const taskItem = event.target.parentElement
  const taskId = taskItem.dataset.id

  if (action === 'delete') {
    tasks = tasks.filter((task) => taskId !== task.id)
    saveTasks()
  }

  if (action === 'toggle') {
    const selectedTask = tasks.find((task) => taskId === task['id'])

    if (selectedTask) {
      selectedTask.done = !selectedTask.done
    }

    saveTasks()
  }

  render()
})

function saveTasks() {
  const serializedTasks = JSON.stringify(tasks)
  localStorage.setItem('tasks', serializedTasks)
}

function loadTasks() {
  const savedTasks = localStorage.getItem('tasks')
  if (savedTasks === null) return

  try {
    const parsedTasks = JSON.parse(savedTasks)

    if (Array.isArray(parsedTasks)) {
      tasks = parsedTasks
    } else {
      tasks = []
    }
  } catch (error) {
    console.error(error)
    tasks = []
  }
}

loadTasks()
render()
