import { useState, type KeyboardEvent } from 'react'
import './TodoItem.css'
import { useTodoStore } from '../context/todo/TodoContext';
import type { Todo } from '../type';

// const toInputDate = (time) => {
//   const d = new Date(time)
//   const mm = String(d.getMonth() + 1).padStart(2, '0');
//   const dd = String(d.getDate()).padStart(2, '0');

//   return `${d.getFullYear()}-${mm}-${dd}`
// }

type TodoItemProps = Todo

const TodoItem = ({ id, isDone, content, count }: TodoItemProps) => {
  const { updateTodo, deleteTodo, toggleTodo } = useTodoStore();

  const [isEdit, setIsEdit] = useState(false);
  const [editContent, setEditContent] = useState(content);
  const [editCount, setEditCount] = useState(String(count));

  const onChangeCheck = () => toggleTodo(id);


  const onClickUpdate = () => {
    if (isEdit) {
      if (!editContent.trim()) return;

      const parsedCount = Number(editCount);
      updateTodo(id, {
        content: editContent,
        count: Number.isFinite(parsedCount) ? parsedCount : 0,
      });
    }
    setIsEdit(!isEdit);
  };

  const onClickDelete = () => {
    deleteTodo(id);
  }

  const onKeyupEnter = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      onClickUpdate()
    }
  }

  return (
    <div className={`TodoItem${isDone ? " isDone" : ""}`}>
      <input type="checkbox" checked={isDone} onChange={onChangeCheck} />
      {isEdit ? (
        <>
          <input
            type="text"
            className='content'
            onKeyUp={onKeyupEnter}
            onChange={(e) => setEditContent(e.target.value)}
            value={editContent} />
          <input type="number"
            className='count'
            value={editCount}
            onChange={(e) => setEditCount(e.target.value)} />
        </>
      ) : (
        <>
          <div className="content">{content}</div>
          <div className="count">{count + "EA"}</div>
        </>
      )}
      <div className="btns-wrap">
        <button className='updateBtn' onClick={onClickUpdate}>{isEdit ? '저장' : '수정'}</button>
        <button className='deleteBtn' onClick={onClickDelete}>삭제</button>
      </div>
    </div>
  )
}

export default TodoItem
