import { useEffect, useState } from "react"
import { Link, useNavigate } from "react-router-dom"


const CreateUsername = ({username, setUsername})=> {
    const navigate = useNavigate()
    useEffect(()=> {
        const savedusername=localStorage.getItem("username")
        if (savedusername) {
            setUsername(username)
            navigate('/joinroom')
        }
    }, [])
    return (
        <div>
            <form>
                <input type="text" name="username" value={username} onChange={(e)=> {
                    setUsername(e.target.value)
                    localStorage.setItem("username", e.target.value)
                    }}></input>
                
                {username!=""? <Link className="bg-green-500" to={'/joinroom'}>Create and proceed</Link>:null}
            </form>
        </div>
    )
}
export default CreateUsername