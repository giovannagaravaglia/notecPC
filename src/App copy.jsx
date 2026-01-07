import { useState } from 'react'
import './App.css'
import supabase  from './supabaseClient'

function App() {
  const [note, setNote] = useState('')


  const handleSubmit = async () =>{
    const {data, error} = await supabase
    .from ('notes2')
    .insert ([{
        text: note
    }])

    if (error) {
      console.log('Erro ao enviar', error)
    } else {
      console.log('Sucesso ao enviar', data)
    }
  }


  return (
    <div>
      <input type="text" value={note} onChange = {(e) => setNote (e.target.value)} />
      <button onClick={handleSubmit}>enviar</button>
    </div>
  )
}

export default App
