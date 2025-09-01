import React, { useEffect } from 'react'
function Toast({ t, onDone }){
  useEffect(()=>{ const id=setTimeout(onDone, t.ms??2200); return ()=>clearTimeout(id) },[])
  return <div className={'toast ' + (t.type||'success')}>{t.msg}</div>
}
export default function Toasts({ list, remove }){
  return (<div id="toastWrap" className="toast-wrap" aria-live="polite" aria-atomic="true">
    {list.map(t=> <Toast key={t.id} t={t} onDone={()=>remove(t.id)} />)}
  </div>)
}