import React from 'react'
export default function TabsSearch({ tab, setTab, query, setQuery }){
  return (<section className="toolbar">
    <div className="tabs">
      <button className={'tab ' + (tab==='todo'?'active':'')} onClick={()=>setTab('todo')}>To Do</button>
      <button className={'tab ' + (tab==='done'?'active':'')} onClick={()=>setTab('done')}>Completed</button>
    </div>
    <input className="search" placeholder="Search... (không có thông báo)" value={query} onChange={e=>setQuery(e.target.value)} />
  </section>)
}