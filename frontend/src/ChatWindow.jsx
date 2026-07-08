import { useContext } from "react"
import { useEffect } from "react"
import { useState } from "react"
import SocketContext from "./Context/Socketcontext"
import { useNavigate } from "react-router-dom"

const ChatWindow = ({username, roomname})=> {
    const navigate = useNavigate()
    const savedusername = localStorage.getItem("username")
    const savedroomname = localStorage.getItem("roomjoined")
    
    const [msgList, setMsgList] = useState([])
    const socket = useContext(SocketContext)
    const [message, setMessage] = useState("")
    const handleSend=(e)=> {
        e.preventDefault()
        socket.emit("sendmsg", {"message":message, "username":savedusername
            , "roomname":savedroomname})
        setMessage("")
    }
    const handleRecieve=(data)=> {
        console.log('Recieved msg- ', data.message);
        setMsgList(prev=>[...prev, data])
    }

    const handleLeave = ()=> {
        socket.emit("leaveroom", {"roomname":savedroomname, "username":savedusername})
        localStorage.removeItem("roomname")
        navigate('/joinroom')
    }

    useEffect(()=> {
        if (!savedusername) {
        navigate('/createusername')
        }
        if (!savedroomname) {
            navigate('/joinroom')
    }
    }, [savedroomname, savedusername, navigate])
    useEffect(()=> {

        socket.on("recievemsg", handleRecieve)
         
        return () =>{
            socket.off("recievemsg", handleRecieve)
        }
    }, [socket])

    //when page reloads a new socket gets created which is not in any room, so join the room when reload using useeffect

    useEffect(()=>{
        const handleConnect=()=> {
            socket.emit("joinroom", {"username":savedusername, "roomname":savedroomname})
        }
        socket.on("connect", handleConnect)
        return() =>(socket.off("connect", handleConnect))
    }, [savedroomname, savedusername, socket])

    return (
        <div>
            <h1>{savedroomname}</h1>
            <button onClick={handleLeave}>Leave room</button>
            <form onSubmit={handleSend}>
                <input type="text" value={message} name="messageInput" onChange={(e)=>setMessage(e.target.value)}/>
                <button type="submit">Send</button>
            </form>
            {
                msgList.map((msg, index)=> {
                    return <p key={index}>{msg.username}- {msg.message}</p>
                })
            }

        </div>
    )
}
export default ChatWindow