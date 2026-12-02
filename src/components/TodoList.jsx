import React, { useState, useMemo } from 'react'
import TodoItem from './TodoItem'
import './TodoList.css'
import { useTodoStore } from '../context/todo/TodoContext'

const TodoList = () => {
  const { todos } = useTodoStore()
  const [search, setSearch] = useState('');

  const filteredTodos = useMemo(() => {
    if (search == '') {
      return todos
    }
    const q = search.toLowerCase()

    return todos.filter((todo) => todo.content
      .toLowerCase()
      .includes(q))
  },[todos,search])

  return (
    <div className='TodoList'>
      <h4>장보기 목록</h4>
      <input type="text"
        placeholder='검색어를 입력하세요'
        value={search}
        onChange={(e)=>setSearch(e.target.value)} />
      <div className="todos-wrapper">
        {filteredTodos.map((todo) => (
          <TodoItem key={todo.id} {...todo} />
        ))}
      </div>
    </div>
  )
}

export default TodoList
