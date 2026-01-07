import { useState, useEffect } from "react"
import supabase from "./supabaseClient"
import './App.css' 


function App () {

  const [note, setNote] = useState ('');
  const [noteList, setNotelist] = useState([])

  const handleSubmit = async () =>{
    const {data, error} =  await supabase
      .from ('notes2')
      .insert ([{
        text: note
      }])

      if (error) console.log('erro:', error)
      else ('Enviado com sucesso')

      showNotes();
  }

  const showNotes = async () =>{
    const {data, error} = await supabase
    .from ('notes2')
    .select ('id, text')

    if (error) console.log ('ERRO:', error)
    else setNotelist (data)
  }

  const deleteNote = async (noteId) =>{
    const {data, error} = await supabase
    .from ('notes2')
    .delete()
    .eq('id', noteId)

    if (error) console.log (error)
    else showNotes();
  }



  

  useEffect (() =>{
    showNotes()
  }, [])

  



  return (
    <div>
      <input type="text" value={note} onChange={(e) => setNote(e.target.value)} />
      <button onClick={handleSubmit}>enviar</button>

      <div>
        {
          noteList.map(nt =>(

            <div key={nt.id} className="notelist">
              <span>{nt.text}</span>
              <span className="delete" onClick={() =>{deleteNote(Number(nt.id))}}>delete</span>
            </div>

          ))
        }


      </div>



    </div>
  )
}

export default App