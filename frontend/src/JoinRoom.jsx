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
            joinroom()
            
    }
    const joinroom=()=> {
        console.log('Join room function called');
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
        navigate('/createusername')
    }
    return (
        <div className="min-h-screen flex items-center justify-center bg-honey-bronze p-6">

    <div
        className="
            w-full
            max-w-xl
            rounded-3xl
            bg-gradient-to-br
            from-olive-bark-400/95
            via-brandy-500/90
            to-olive-bark-300/95
            border border-honey-bronze-600/30
            shadow-[0_20px_60px_rgba(119,47,26,0.35)]
            backdrop-blur-xl
            p-8
        "
    >

        {/* Header */}

        <div className="text-center mb-8">
            <h1 className="font-orbitron text-4xl tracking-[0.3em] text-honey-bronze font-black">
                CHILLCORD
            </h1>

            <p className="mt-3 text-honey-bronze-800 font-exo">
                Welcome back,
                <span className="font-bold text-white">
                    {" "}{savedusername}
                </span>
            </p>

            <button
                
                onClick={changeUsernameHandler}
                className="
                    mt-4
                    rounded-xl
                    border
                    border-honey-bronze-600
                    px-4
                    py-2
                    font-space-grotesk
                    text-honey-bronze
                    hover:bg-honey-bronze
                    hover:text-brandy
                    transition
                "
            >
                Change Username
            </button>
        </div>

        {/* Join Room */}

        <form
            onSubmit={joinroomHandler}
            className="flex flex-col gap-5"
        >

            <input
                type="text"
                placeholder="Enter room name..."
                className="
                    rounded-xl
                    bg-olive-bark-200/70
                    border
                    border-honey-bronze-600/40
                    px-5
                    py-3
                    text-honey-bronze-900
                    placeholder:text-honey-bronze-700
                    outline-none
                    font-space-grotesk
                    focus:border-atomic-tangerine
                    focus:ring-2
                    focus:ring-atomic-tangerine-500/30
                "
                onChange={(e)=>{
                    setRoom(e.target.value)
                    localStorage.setItem("roomjoined", e.target.value)
                }}
            />

            <button
                type="submit"
                className="
                    rounded-xl
                    bg-atomic-tangerine
                    py-3
                    text-white
                    font-exo
                    font-bold
                    tracking-wide
                    hover:bg-sandy-brown
                    hover:-translate-y-1
                    transition-all
                    duration-300
                    active:scale-95
                "
            >
                Join Room
            </button>

        </form>

        {/* Divider */}

        <div className="my-8 border-t border-honey-bronze-700/30"></div>

        {/* Available Rooms */}

        <div>

            <h2 className="mb-4 font-orbitron tracking-widest text-honey-bronze text-lg">
                AVAILABLE ROOMS
            </h2>

            <div className="space-y-3">

                {rooms.map((r, i) => (

                    <div
                        key={i}
                        className="
                            flex
                            items-center
                            justify-between
                            rounded-2xl
                            bg-olive-bark-200/50
                            border
                            border-honey-bronze-600/20
                            px-5
                            py-4
                            transition
                            hover:bg-olive-bark-200/80
                            hover:translate-x-1
                        "
                    >

                        <p className="font-space-grotesk text-honey-bronze-900 font-semibold">
                            {r.roomname}
                        </p>

                        <button
                            type="button"
                            onClick={()=>{
                                setRoom(r.roomname);
                                localStorage.setItem("roomjoined", r.roomname);
                                joinroom()
                            }}
                            className="
                                rounded-lg
                                bg-honey-bronze
                                px-4
                                py-2
                                font-bold
                                text-brandy
                                hover:bg-atomic-tangerine
                                hover:text-white
                                transition-all
                            "
                        >
                            Join
                        </button>

                    </div>

                ))}

            </div>

        </div>

    </div>

</div>
                )
            }
export default JoinRoom