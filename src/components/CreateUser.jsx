import { useState } from 'react'
import { db } from "../firebase.js"
import { collection, addDoc } from "firebase/firestore"

function CreateUser(){
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")

  async function criarUsuario() {
    try{
      await addDoc(collection(db, "users"), {
        name: name,
        email: email
      })

      setName("")
      setEmail("")
      alert("Usuário Criado!")
    } catch(error){
      console.error("Erro ao criar usuário: ", error)
    }
  }

  return(
    <div>
      <h2>Novo usuário</h2>

      <input type="text" value={name} onChange={(e) => setName(e.target.value)} placeholder='Nome'/>
      <input type="text" value={email} onChange={(e) => setEmail(e.target.value)} placeholder='Email'/>

      <button onClick={criarUsuario}>Criar Usuário</button>
    </div>
  )
}

export default CreateUser