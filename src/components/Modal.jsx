import React from 'react'
export default function Modal({ open, title, msg, onClose }){
  if(!open) return null
  return (<div className="modal" role="dialog" aria-modal="true"
              onClick={(e)=>{ if(e.target===e.currentTarget) onClose() }}>
      <div className="modal-card">
        <h2>{title}</h2>
        <p>{msg}</p>
      </div>
    </div>)
}