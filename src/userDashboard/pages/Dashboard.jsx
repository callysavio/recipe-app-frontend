import { SideBar } from "../components/SideBar"
function UserDashboard() {
    return (
        <div className="flex">
            <SideBar />
            <div className="ml-72 border-2 h-full">
                <h1>Welcome to the users dashboard</h1>

            </div>
        </div>
    )
}

export default UserDashboard
