import { useState , useEffect } from 'react'
import axios from 'axios'

function App() {
  const [ notes , setNotes ] = useState([])

  function fetchNotes(){
    axios.get('http://localhost:3000/api/notes')
    .then(res => {
      setNotes(res.data.notes || [])
    })
  }

  useEffect(() => {
    fetchNotes()
  } , [])  

  function handleSubmit(e){
    e.preventDefault()
    const { title , description } = e.target.elements
    axios.post('http://localhost:3000/api/notes', {
      title: title.value,
      description: description.value
    })
    .then(res => {
      fetchNotes()
      e.target.reset()
    })
    .catch(err => {
      console.log(err)
    })
  }

  function handleDelete(id){
    axios.delete(`http://localhost:3000/api/notes/${id}`)
    .then(() => {
      fetchNotes()
    })
  }

  return (
    <div>
      <form className='note-form' onSubmit={handleSubmit}>
        <input type="text" name="title" placeholder='Title' />
        <input type="text" name="description" placeholder='Description'/>
        <button>Add Note</button>
      </form>

      <div className="notes">
        {notes.map(note => (
          <div className="note" key={note._id}>
            <h1>{note.title}</h1>
            <p>{note.description}</p>
            <button onClick={() => handleDelete(note._id)}>Delete</button>
          </div>
        ))}
      </div>
    </div>
  )
}

export default App
