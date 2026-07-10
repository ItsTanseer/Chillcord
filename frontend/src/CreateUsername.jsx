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
        <div
  className="
    mx-auto mt-20
    w-[420px]
    rounded-3xl
    bg-gradient-to-br
    from-olive-bark-400/90
    via-brandy-500/80
    to-olive-bark-300/90
    backdrop-blur-xl
    border border-honey-bronze-500/30
    shadow-[0_20px_60px_rgba(119,47,26,0.35)]
    p-8
    flex flex-col
    items-center
    transition-all
    duration-300
    hover:scale-[1.02]
  "
>
    <h1
        className="
            font-orbitron
            text-4xl
            font-black
            tracking-[0.35em]
            text-honey-bronze
            drop-shadow-lg
        "
    >
        CHILLCORD
    </h1>

    <p className="font-exo text-honey-bronze-800 mt-2 mb-8 tracking-wide">
        Connect. Chat. Chill.
    </p>

    <form className="flex flex-col gap-5 w-full">
        <label className="
            text-honey-bronze-400 -mb-4
        ">Create a Username to continue</label>
        <input
            type="text"
            name="username"
            value={username}
            onChange={(e)=>{
                setUsername(e.target.value)
                localStorage.setItem("username", e.target.value)
            }}
            placeholder="Enter your username"
            className="
                w-full
                rounded-xl
                bg-olive-bark-200/80
                border
                border-honey-bronze-600/40
                px-5
                py-3
                text-honey-bronze-900
                placeholder:text-honey-bronze-700
                font-space-grotesk
                outline-none
                transition
                focus:border-atomic-tangerine
                focus:ring-2
                focus:ring-atomic-tangerine-500/30
            "
        />

        {username !== "" && (
            <Link
                to="/joinroom"
                className="
                    text-center
                    rounded-xl
                    py-3
                    font-exo
                    font-bold
                    tracking-wide
                    bg-atomic-tangerine
                    text-white
                    transition-all
                    duration-300
                    hover:bg-sandy-brown
                    hover:-translate-y-1
                    hover:shadow-[0_10px_25px_rgba(245,133,73,.45)]
                    active:scale-95
                    hover:text-green-700
                "
            >
                Create & Proceed →
            </Link>
        )}

    </form>
</div>
    )
}
export default CreateUsername