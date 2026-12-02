const LS_KEY = "todo-context-v1"

export const loadTodos = () => {
  try {
    const saved = JSON.parse(localStorage.getItem(LS_KEY))
    return Array.isArray(saved) ? saved : mull
  } catch (error) {
    return null
  }
}

export const saveTodos = (todos) => {
  localStorage.setItem(LS_KEY, JSON.stringify(todos))
}