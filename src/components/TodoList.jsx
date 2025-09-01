import React from 'react'
import TodoItem from './TodoItem.jsx'
export default function TodoList({ list, hidden, onBell, onEdit, onComplete, onDelete }){
  return (<ul className={'list ' + (hidden?'hidden':'')}>
    {list.map(t=> <TodoItem key={t.id} t={t}
      onBell={()=>onBell(t.id)} onEdit={()=>onEdit(t.id)} onComplete={()=>onComplete(t.id)} onDelete={()=>onDelete(t.id)} />)}
  </ul>)
}