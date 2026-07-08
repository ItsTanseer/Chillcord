import { useMemo } from "react"
import { useContext } from "react"
import { useState } from "react"
import {io} from 'socket.io-client'
import SocketContext from "./Context/Socketcontext"
import { useNavigate } from "react-router-dom"
import { useEffect } from "react"
const JoinRoom=({username,room, setRoom})=> {
    const api = import.meta.env.VITE_API
    
    const [rooms, setRooms] = useState([])
    
    const navigate = useNavigate()
    const socket = useContext(SocketContext)
    const savedusername = localStorage.getItem("username")
    if (!savedusername) navigate('/createusername')
    const joinroomHandler=(e)=> {
        e.preventDefault()
        socket.emit("joinroom", {"username":savedusername, "roomname":room})
        navigate('/chat')
    }

    useEffect(()=> {

        
         const getRooms =async ()=> {

            const response = await fetch(`${api}/getrooms`);
            const data = await response.json();
            setRooms(data.rooms)
            
        }
        getRooms()
       
        
    }, [])
    useEffect(()=> {
        console.log(rooms);
        
    }, [rooms])

    const changeUsernameHandler = ()=> {
        localStorage.removeItem("username")
    }
    return (
        <div>
            <form onSubmit={joinroomHandler}>
                <h1>Hii {savedusername}</h1>
                <button className="bg-blue-400" onClick={changeUsernameHandler}>Change username</button>
                <input type="text" name="roomname" onChange={(e)=>{
                setRoom(e.target.value)
                localStorage.setItem("roomjoined", e.target.value)
                }}></input>
                <button type="submit">Join</button>
                {
                    rooms.map((r, i)=> {
                        return (
                            <div className="flex flex-row gap-2">

                        <p key={i}>{r.roomname}</p>
                        <button className="bg-green-400 hover:bg-green-800" onClick={()=> {
                            setRoom(r.roomname)
                            localStorage.setItem("roomjoined",r.roomname)
                            joinroomHandler
                        }}>Join</button>
                            
                            </div>
                    );
                    })
                }
            </form>
        </div>
                )
            }
export default JoinRoom