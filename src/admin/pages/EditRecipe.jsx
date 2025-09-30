import { SideBar } from "../components/reusables/SideBar";
import { useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";
function EditRecipe() {
    const [formData, setFormData] = useState({
        title: "",
        ingredients: "",
        video: "",
        image: null, // Change this to null to hold the file object
        instructions: "",
    });

    // Add state to store the filename for display
    const [imageName, setImageName] = useState("");

    const handleEditFormChange = (e) => {
        const { name, files, value } = e.target;

        // Check if the changed input is the file input
        if (name === "image" && files && files.length > 0) {
            const file = files[0];
            setFormData((prev) => ({ ...prev, [name]: file }));
            setImageName(file.name); // Store the file name for display
        } else {
            // Handle other form inputs normally
            setFormData((prev) => ({ ...prev, [name]: value }));
        }
    };

    const {id} = useParams()

    // handle submit and API call
    const handleUpdateRecipe = async() => {
        const res = await axios(p)
    }

    return (
        <div className="flex">
            <SideBar />
            <div className="ml-96">
                <h1>Welcome Admin, Edit Recipe</h1>

                <form
                    method="POST"
                    className="bg-blue-800 text-white p-10"
                    encType="multipart/form-data"
                >
                    <div className="mb-4">
                        <label className="block text-sm font-medium mb-1">Title</label>
                        <input
                            type="text"
                            name="title"
                            value={formData.title}
                            onChange={handleEditFormChange}
                            className="w-full px-3 py-2 border rounded-md"
                        />
                    </div>

                    <div className="mb-4">
                        <label className="block text-sm font-medium mb-1">
                            Ingredients
                        </label>
                        <input
                            type="text"
                            name="ingredients"
                            value={formData.ingredients}
                            onChange={handleEditFormChange}
                            className="w-full px-3 py-2 border rounded-md"
                        />
                    </div>

                    <div className="mb-4">
                        <label className="block text-sm font-medium mb-1">
                            Instructions
                        </label>
                        <input
                            type="text"
                            name="instructions"
                            value={formData.instructions}
                            onChange={handleEditFormChange}
                            className="w-full px-3 py-2 border rounded-md"
                        />
                    </div>

                    <div className="mb-4">
                        <label className="block text-sm font-medium mb-1">
                            Recipe Image
                        </label>
                        <input
                            type="file"
                            name="image"
                            onChange={handleEditFormChange}
                            className="w-full px-3 py-2 border rounded-md"
                            accept=".jpg, .jpeg, .png"
                        />
                        {/* Display the selected filename */}
                        {imageName && (
                            <p className="mt-2 text-sm text-gray-200">
                                Selected file: <span className="font-semibold">{imageName}</span>
                            </p>
                        )}
                    </div>
                    <div className="mb-4">
                        <label className="block text-sm font-medium mb-1">Video URL</label>
                        <input
                            type="url"
                            name="video"
                            value={formData.video}
                            onChange={handleEditFormChange}
                            className="w-full px-3 py-2 border rounded-md"
                        />
                    </div>
                    <div className="mb-4 ">
                        <input
                            type="submit"
                            className="w-full px-3 py-2 border rounded-md cursor-pointer"
                            value="Update Recipe"
                        />
                    </div>
                </form>
            </div>
        </div>
    );
}

export default EditRecipe;