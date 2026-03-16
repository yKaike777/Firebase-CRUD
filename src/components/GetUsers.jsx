import { useState, useEffect } from 'react'
import { db } from "../firebase.js"
import { doc, collection, deleteDoc, onSnapshot } from "firebase/firestore"


function GetUsers(){
  const [users, setUsers] = useState([])

  // Pega os usuários do banco de dados (firebase) e atualiza automáticamente com o onSnapshot()
  useEffect(() => { 
    const unsubscribe = onSnapshot(collection(db, "users"), (snapshot) => {
      console.log("snapshot atualizado")
      const lista = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }))

      setUsers(lista)
    })

    return () => unsubscribe()
  }, [])

  return (
    <>
      {users.map((user) => (
        <tr key={user.id}>
          <td>{user.name}</td>
          <td>{user.email}</td>
          <td>
              <button onClick={() => deleteDoc(doc(db, "users", user.id))}>Deletar</button>
          </td>
        </tr>
      ))}    
    </>      

  )
}

export default GetUsers