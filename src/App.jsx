import React, { useEffect, useMemo, useState } from 'react'
import Header from './components/Header.jsx'
import AddForm from './components/AddForm.jsx'
import TabsSearch from './components/TabsSearch.jsx'
import Modal from './components/Modal.jsx'
import Toasts from './components/Toasts.jsx'
import TodoList from './components/TodoList.jsx'

const LS_KEY='todos-react.v1'; const THEME_KEY='theme'

function useLocalStorageState(key, initial){
  const [value, setValue] = useState(()=>{ try{const raw=localStorage.getItem(key); return raw?JSON.parse(raw):initial }catch{ return initial } })
  useEffect(()=>{ localStorage.setItem(key, JSON.stringify(value)) }, [key, value])
  return [value, setValue]
}

export default function App(){
  const [todos, setTodos] = useLocalStorageState(LS_KEY, [])
  const [tab, setTab] = useState('todo')
  const [query, setQuery] = useState('')
  const [toasts, setToasts] = useState([])
  const [modal, setModal] = useState({ open:false, title:'', msg:'' })
  const [theme, setTheme] = useState(()=> localStorage.getItem(THEME_KEY) || 'light')

  useEffect(()=>{ const r=document.documentElement; theme==='dark'?r.classList.add('dark'):r.classList.remove('dark'); localStorage.setItem(THEME_KEY, theme) },[theme])

  useEffect(()=>{ if('Notification' in window && Notification.permission!=='granted'){ try{ Notification.requestPermission() }catch{} } },[])

  useEffect(()=>{
    const tick = () => {
      const now = new Date()
      setTodos(prev => prev.map(t=>{
        if(t.completed || !t.notify || !t.dueISO || t.alerted) return t
        const due = new Date(t.dueISO)
        if(now >= due){
          setModal({ open:true, title:'Time to do', msg:t.title })
          if('Notification' in window && Notification.permission==='granted'){ try{ new Notification('Time to do', { body: t.title }) }catch{} }
          return { ...t, alerted:true }
        }
        return t
      }))
    }
    const id=setInterval(tick,20000); tick(); return ()=>clearInterval(id)
  },[setTodos])

  const filtered = useMemo(()=>{
    const q=query.trim().toLowerCase()
    return todos.filter(t=> !q || t.title.toLowerCase().includes(q) || (t.desc||'').toLowerCase().includes(q) )
  },[todos,query])

  const todoList = filtered.filter(t=>!t.completed).sort((a,b)=> new Date(a.dueISO||0) - new Date(b.dueISO||0))
  const doneList = filtered.filter(t=>t.completed).sort((a,b)=> new Date(a.dueISO||0) - new Date(b.dueISO||0))

  function toast(msg,type='success',ms=2200){ setToasts(ls=>[...ls,{id:crypto.randomUUID(),msg,type,ms}]) }
  function rmToast(id){ setToasts(ls=>ls.filter(x=>x.id!==id)) }

  function addTodo({title,desc,date,time}){
    if(!title){ toast('Vui lòng nhập tiêu đề','error'); return }
    const dueISO=(date&&time)?new Date(`${date}T${time}`).toISOString():(date?new Date(`${date}T00:00`).toISOString():'')
    setTodos(v=>[...v,{id:crypto.randomUUID(),title,desc,dueISO,completed:false,notify:true,alerted:false}]); toast('Đã thêm công việc!')
  }
  function toggleBell(id){
    setTodos(ls=>ls.map(t=> t.id===id?{...t,notify:!t.notify,alerted:!t.notify?false:t.alerted}:t))
    const t=todos.find(x=>x.id===id); if(t) toast(t.notify?'Đã tắt thông báo giờ':'Đã bật thông báo giờ','info')
  }
  function editTodo(id){
    const t=todos.find(x=>x.id===id); if(!t) return
    const newTitle=prompt('Sửa tiêu đề:',t.title); if(newTitle===null) return
    const newDesc=prompt('Sửa mô tả:',t.desc||''); if(newDesc===null) return
    const current=t.dueISO?new Date(t.dueISO).toISOString().slice(0,16).replace('T',' '):''
    const newTime=prompt('Sửa thời gian (YYYY-MM-DD HH:MM) - bỏ trống nếu không:',current)
    setTodos(ls=>ls.map(x=>{
      if(x.id!==id) return x
      let dueISO=x.dueISO
      if(newTime && newTime.trim()){ const d=new Date(newTime.replace(' ','T')); if(!isNaN(d)) dueISO=d.toISOString() } else { dueISO='' }
      return {...x,title:newTitle.trim()||x.title,desc:newDesc.trim(),dueISO,alerted:false}
    })); toast('Đã cập nhật công việc')
  }
  function toggleComplete(id){
    const t=todos.find(x=>x.id===id); setTodos(ls=>ls.map(x=> x.id===id?{...x,completed:!x.completed}:x)); if(t) setModal({open:true,title:'Completed',msg:t.title})
  }
  function removeTodo(id){ setTodos(ls=>ls.filter(t=>t.id!==id)); toast('Đã xóa công việc','error') }

  return (<>
    <Header theme={theme} onToggleTheme={()=>setTheme(theme==='dark'?'light':'dark')} />
    <main className="container">
      <AddForm onAdd={addTodo} />
      <TabsSearch tab={tab} setTab={setTab} query={query} setQuery={setQuery} />
      <section id="lists">
        <TodoList list={todoList} hidden={tab!=='todo'} onBell={toggleBell} onEdit={editTodo} onComplete={toggleComplete} onDelete={removeTodo} />
        <TodoList list={doneList} hidden={tab!=='done'} onBell={toggleBell} onEdit={editTodo} onComplete={toggleComplete} onDelete={removeTodo} />
      </section>
    </main>
    <Toasts list={toasts} remove={rmToast} />
    <Modal open={modal.open} title={modal.title} msg={modal.msg} onClose={()=>setModal({open:false,title:'',msg:''})} />
  </>)
}
