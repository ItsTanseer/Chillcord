import { useContext } from "react"
import { useEffect } from "react"
import { useState } from "react"
import SocketContext from "./Context/Socketcontext"
import { useNavigate } from "react-router-dom"

const ChatWindow = ({ username, roomname }) => {
    const navigate = useNavigate()
    const savedusername = localStorage.getItem("username")
    const savedroomname = localStorage.getItem("roomjoined")
    const [alert, setAlert] = useState("")
    const [msgList, setMsgList] = useState([])
    const socket = useContext(SocketContext)
    const [message, setMessage] = useState("")



    const handleSend = (e) => {
        e.preventDefault()
        socket.emit("sendmsg", {
            "message": message, "username": savedusername
            , "roomname": savedroomname
        })
        setMessage("")
    }
    const handleRecieve = (data) => {
        console.log('Recieved msg- ', data.message);
        setMsgList(prev => [...prev, data])
    }

    const handleLeave = () => {
        socket.emit("leaveroom", { "roomname": savedroomname, "username": savedusername })
        localStorage.removeItem("roomjoined")
        navigate('/joinroom')
    }

    useEffect(() => {
        if (!savedusername) {
            navigate('/createusername')
        }
        if (!savedroomname) {
            navigate('/joinroom')
        }
    }, [savedroomname, savedusername, navigate])
    useEffect(() => {

        socket.on("recievemsg", handleRecieve)

        return () => {
            socket.off("recievemsg", handleRecieve)
        }
    }, [socket])

    //when page reloads a new socket gets created which is not in any room, so join the room when reload using useeffect

    useEffect(() => {
        const handleConnect = () => {
            socket.emit("joinroom", { "username": savedusername, "roomname": savedroomname })
        }
        const checkConnect =()=> {
            socket.on("userjoinedroom", (data)=> {
                if (data.roomname===savedroomname)
                setAlert(alert+data.username+"has joined this room")

            })
        }
        if (socket.connected) handleConnect()
        socket.on("connect", handleConnect)
        return () => (socket.off("connect", handleConnect))
    }, [savedroomname, savedusername, socket])

    //chat history
    useEffect(() => {
    const history = JSON.parse(localStorage.getItem("chathistory")) || {};

    history[savedroomname] = msgList;

    localStorage.setItem("chathistory", JSON.stringify(history));
}, [msgList, savedroomname]);

    useEffect(()=>{
        const history = JSON.parse(localStorage.getItem("chathistory")) || {}
        setMsgList(history[savedroomname] || [])
    }, [savedroomname])



    useEffect(() => {
    const newUserJoined = (data) => {
        if (data.roomname !== savedroomname) return;

        setAlert(`${data.username} joined the room`);
    };

    socket.on("userjoinedroom", newUserJoined);

    return () => {
        socket.off("userjoinedroom", newUserJoined);
    };
}, [socket, savedroomname]);

useEffect(() => {
    if (!alert) return;

    const timer = setTimeout(() => {
        setAlert("");
    }, 2000);

    return () => clearTimeout(timer);
}, [alert]);

useEffect(() => {
    const handleUserLeft = (data) => {
        if (data.roomname !== savedroomname) return;

        setAlert(`${data.username} left the room`);
    };

    socket.on("userleftroom", handleUserLeft);

    return () => {
        socket.off("userleftroom", handleUserLeft);
    };
}, [socket, savedroomname]);

    return (
        
        <div className="min-h-screen bg-honey-bronze flex items-center justify-center p-6">
                {alert && (
    <div
        className="
            fixed
            top-6
            left-1/2
            -translate-x-1/2
            z-50
            rounded-xl
            bg-brandy
            border
            border-honey-bronze-500
            px-6
            py-3
            text-honey-bronze
            shadow-2xl
            font-space-grotesk
        "
    >
        ✨ {alert}
    </div>
)}


            <div
                className="
            w-full
            max-w-4xl
            h-[80vh]
            rounded-3xl
            overflow-hidden
            bg-linear-to-br
            from-olive-bark-400/95
            via-brandy-500/90
            to-olive-bark-300/95
            border
            border-honey-bronze-600/30
            backdrop-blur-xl
            shadow-[0_20px_60px_rgba(119,47,26,.35)]
            flex
            flex-col
        "
            >

                {/* Header */}

                <div
                    className="
                flex
                items-center
                justify-between
                px-8
                py-5
                border-b
                border-honey-bronze-700/30
            "
                >
                    <div>
                        <h1 className="font-orbitron text-2xl text-honey-bronze tracking-widest">
                            #{savedroomname}
                        </h1>

                        <p className="text-honey-bronze-700 font-space-grotesk">
                            Chillcord Room
                        </p>
                    </div>

                    <button
                        onClick={handleLeave}
                        className="
                    rounded-xl
                    bg-brandy
                    px-5
                    py-2
                    text-honey-bronze
                    font-bold
                    hover:bg-red-700
                    transition
                "
                    >
                        Leave
                    </button>
                </div>

                {/* Messages */}

                <div
                    className="
                flex-1
                overflow-y-auto
                px-6
                py-6
                space-y-4
            "
                >

                    {

                        msgList.map((msg, index) => {
                        const isMe = msg.username === savedusername;
                    return (
                    <div
                        key={index}
                        className={`max-w-[75%] rounded-2xl p-4 ${isMe
                                ? "ml-auto bg-atomic-tangerine-500 text-white"
                                : "bg-olive-bark-200/70 text-honey-bronze-900"}`}
                    >

                       <h3
                            className={`font-orbitron text-sm mb-1 ${
                                isMe
                                    ? "text-olive-bark-200"
                                    : "text-atomic-tangerine"
                            }`}
                        >
                            {msg.username}
                        </h3>

                        <p
                            className="
                            font-space-grotesk
                            text-honey-bronze-900
                            wrap-break-words
                        "
                        >
                            {msg.message}
                        </p>

                    </div>

                    )})}

                </div>

                {/* Input */}

                <form
                    onSubmit={handleSend}
                    className="
                flex
                gap-4
                p-6
                border-t
                border-honey-bronze-700/30
            "
                >

                    <input
                        type="text"
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        placeholder="Type your message..."
                        className="
                    flex-1
                    rounded-xl
                    bg-olive-bark-200/80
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
                    />

                    <button
                        type="submit"
                        className="
                    rounded-xl
                    bg-atomic-tangerine
                    px-8
                    py-3
                    text-white
                    font-exo
                    font-bold
                    hover:bg-sandy-brown
                    hover:-translate-y-1
                    transition-all
                    active:scale-95
                "
                    >
                        Send
                    </button>

                </form>

            </div>

        </div>
    )
}
export default ChatWindow