import mongoose from "mongoose";

const RoomSchema = new mongoose.Schema( {
    roomname:String
})

const Rooms = mongoose.model('Rooms', RoomSchema);
export default Rooms