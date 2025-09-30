import { useState } from "react";
import { SideBar } from "../components/reusables/SideBar";
import axios from "axios";
import { useParams } from "react-router-dom";
import { useSelector } from "react-redux";
function EditUser() {
    const [editFormData, setEditFormData] = useState({
        name: "",
        username: "",
        password: "",
        role: "",
    });
    const handleEditFormChange = (e) => {
        const { name, value } = e.target;
        setEditFormData((prev) => ({ ...prev, [name]: value }));
    };

    const BASE_URL = import.meta.env.VITE_API_BASE_URL

    const { id } = useParams();
    const { token } = useSelector((state) => state.auth);
    // function to handle Update user
    const handleUpdateUser = async () => {
        try {
            await axios.patch(
                `${BASE_URL}/api/user/update-profile/${id}`,
                editFormData,
                {
                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                }
            );
        } catch (e) {
            console.log(e.message);
        }
    };
    return (
        <div className="flex">
            <SideBar />
            <h1>Continue to Edit user information</h1>
            <div className="bg-white p-6 rounded-lg shadow-lg w-full max-w-md border-2 ml-32">
                <h2 className="text-xl font-semibold mb-4">Edit User</h2>

                <div className="mb-4">
                    <label className="block text-sm font-medium mb-1">Name</label>
                    <input
                        type="text"
                        name="name"
                        value={editFormData.name}
                        onChange={handleEditFormChange}
                        className="w-full px-3 py-2 border rounded-md"
                    />
                </div>

                <div className="mb-4">
                    <label className="block text-sm font-medium mb-1">Username</label>
                    <input
                        type="text"
                        name="username"
                        value={editFormData.username}
                        onChange={handleEditFormChange}
                        className="w-full px-3 py-2 border rounded-md"
                    />
                </div>

                <div className="mb-4">
                    <label className="block text-sm font-medium mb-1">Password</label>
                    <input
                        type="password"
                        name="password"
                        value={editFormData.password}
                        onChange={handleEditFormChange}
                        className="w-full px-3 py-2 border rounded-md"
                    />
                </div>

                <div className="mb-4">
                    <label className="block text-sm font-medium mb-1">Role</label>
                    <select
                        name="role"
                        value={editFormData.role}
                        onChange={handleEditFormChange}
                        className="w-full px-3 py-2 border rounded-md"
                    >
                        <option value="" disabled selected>Select a role</option>
                        <option value="admin">Admin</option>
                        <option value="regular">Regular</option>
                    </select>
                </div>

                <div className="flex justify-end space-x-3">
                    <button
                        onClick={() => history.go(-1)}
                        className="px-4 py-2 bg-gray-300 rounded hover:bg-gray-400"
                    >
                        Go back
                    </button>
                    <button
                        onClick={handleUpdateUser}
                        className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
                    >
                        Update
                    </button>
                </div>
            </div>
        </div>
    );
}

export default EditUser;
