import { useState } from 'react'
import {Navigate, Route, Routes} from 'react-router-dom'
import './App.css'
import JoinRoom from './JoinRoom'
import CreateUsername from './CreateUsername'
import SocketContext  from './Context/Socketcontext'
import ChatWindow from './ChatWindow'
import { useMemo } from 'react'
import { io } from 'socket.io-client'

function App() {
  const socket = useMemo(()=>io("http://localhost:3000/"), [])
  const [username, setUsername] =  useState("")
  const [roomname, setRoomName] = useState("")
  return (
    <>
      <h1>Chat app</h1>
      <SocketContext.Provider value={socket}>
        <Routes>
        <Route path='/joinroom' element={<JoinRoom username={username} room={roomname} setRoom={setRoomName}/>}/>
        <Route path='/createusername' element={<CreateUsername username={username} setUsername={setUsername}/>}/>
        <Route path='/chat' element={<ChatWindow username={username} roomname={roomname} />}/>
        <Route path='*' element={<Navigate to={'/createusername'} replace={true} />}/>
    </Routes>
      </SocketContext.Provider>
      
      
    </>
  )
}

export default App
