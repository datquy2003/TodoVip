import React from 'react'
export default function AddForm({ onAdd }){
  function submit(e){
    e.preventDefault()
    const f = e.target
    onAdd({ title:f.title.value.trim(), desc:f.desc.value.trim(), date:f.date.value, time:f.time.value })
    f.reset()
  }
  return (<form className="add-box" onSubmit={submit}>
    <div className="field"><label htmlFor="title">Title:</label><input id="title" name="title" placeholder="What's the title of your To Do?" /></div>
    <div className="field"><label htmlFor="desc">Description:</label><input id="desc" name="desc" placeholder="What's the description of your To Do?" /></div>
    <div className="field when"><label htmlFor="date">Date:</label><input id="date" name="date" type="date" /></div>
    <div className="field when"><label htmlFor="time">Time:</label><input id="time" name="time" type="time" /></div>
    <button className="accent" type="submit">Add</button>
  </form>)
}