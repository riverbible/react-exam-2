import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App' // ✅ ① 확장자 빼기
import { TodoProvider } from './context/todo/TodoContext'

createRoot(document.getElementById('root')!).render( // ✅ ② 끝에 !
  <StrictMode>
    <TodoProvider>
      <App />
    </TodoProvider>
  </StrictMode>
)