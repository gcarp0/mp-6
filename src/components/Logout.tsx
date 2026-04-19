import { doGoogleLogout } from "../app/actions/index.js"

const Logout = () => {
    return (
        <form action={doGoogleLogout}>
            <button 
                type="submit" 
                className="px-6 py-2 rounded-full bg-blue-300 text-white shadow hover:bg-blue-400"
                >
                    Logout
            </button>
        </form>
    )
}

export default Logout;