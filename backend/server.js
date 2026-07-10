import connectDB from './db.js'
import express from 'express'
import { Server } from 'socket.io'
import http from 'http'
import dotenv from 'dotenv'
import Rooms from './Schema/Rooms.js'
import cors from 'cors'
dotenv.config()
connectDB()
const app = express()
const server = http.createServer(app)
const io = new Server(server, {
    cors: {
        origin: ['http://localhost:5173', "http://localhost:5173/joinroom"]
    }
})

app.use(cors( {
    origin: ['http://localhost:5173', "http://localhost:5173/joinroom"],
    
}))

io.on("connection", (socket) => {
    console.log("User ", socket.id, " connected");
    socket.on("joinroom", async (data) => {
        try {
            const room = await Rooms.findOne({ roomname: data.roomname })
            if (!room) {
                await Rooms.insertOne({ roomname: data.roomname })
            }
            socket.join(data.roomname)
            console.log(data.username, ' joined room ', data.roomname);
            io.emit("userjoinedroom", {"username":data.username, "roomname":data.roomname})
        }
        catch (err) {
            console.log("Error while joining room", err.message);

        }



    })
    socket.on("sendmsg", (data) => {
        io.to(data.roomname).emit("recievemsg", { "message": data.message, "username": data.username, "roomname": data.roomname })
        console.log(data.username, 'sent ', data.message, 'to ', data.roomname);
        
    })

    socket.on("leaveroom", (data)=> {
        socket.leave(data.roomname)
        console.log('User', data.username, ' left the room ', data.roomname);
        io.emit("userleftroom", {
            "username":data.username,
            "roomname":data.roomname
        })
        
    })

})

const port = process.env.PORT || 3000
app.get('/', (req, res) => {
    res.send('Server is running')
})

app.get('/getrooms', async (req, res) => {
    try {
        const rooms = await Rooms.find()
        return res.json({
            success: true,
            rooms: rooms
        })
    }
    catch (err) {
        console.log("Error while getting room data, ", err.message);
        res.status(500).json({
            success: false,
            message: err.message
        })
    }

    
})
server.listen(port, () => {
    console.log('Server running on port ', port);

})