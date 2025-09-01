import React from 'react'
import { BellOn, BellOff, Edit, Check, Trash } from '../icons.jsx'
export default function TodoItem({ t, onBell, onEdit, onComplete, onDelete }){
  const due = t.dueISO ? 'Reminder: ' + new Date(t.dueISO).toLocaleTimeString([], {hour:'2-digit', minute:'2-digit'}) + ' • ' + new Date(t.dueISO).toLocaleDateString() : 'No reminder time'
  return (<li className={'item' + (t.completed?' done':'')}>
    <div className="item-main"><div className="titles">
      <h3 className="t">{t.title}</h3>
      <p className="d">{t.desc}</p>
      <p className="due">{due}</p>
    </div></div>
    <div className="actions">
      <button className="icon" title="Toggle reminder" onClick={onBell}>{t.notify?<BellOn/>:<BellOff/>}</button>
      <button className="icon" title="Edit" onClick={onEdit}><Edit/></button>
      <button className="icon" title="Mark complete" onClick={onComplete}><Check/></button>
      <button className="icon" title="Delete" onClick={onDelete}><Trash/></button>
    </div>
  </li>)
}