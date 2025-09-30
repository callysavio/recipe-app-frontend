import { Plus, Edit, Trash2, Eye, Search } from "lucide-react";
import { SideBar } from "../components/reusables/SideBar";
import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function Recipes() {
    const [recipes, setRecipe] = useState([]);
    const navigate = useNavigate();
    const fetchRecipes = async () => {
        try {
            const res = await axios.get(
                `${import.meta.env.VITE_API_BASE_URL}/api/recipe/all-recipes`
            );
            setRecipe(res.data.recipeDetails);
        } catch (e) {
            e.response?.data?.message || "Failed to load recipes";
        }
    };

    useEffect(() => {
        fetchRecipes();
    }, []);

    return (
        <div className="flex">
            <SideBar />
            <div className="flex-1 p-8 bg-gray-50 overflow-auto ml-64">
                <h2 className="text-3xl font-bold text-gray-800 mb-8">
                    Manage Recipes
                </h2>

                {/* Top Bar: Search and Add Button */}
                <div className="flex flex-col md:flex-row justify-between items-center mb-6 space-y-4 md:space-y-0">
                    <div className="relative flex items-center w-full md:w-1/3 max-w-sm">
                        <Search className="absolute left-3 text-gray-400" size={20} />
                        <input
                            type="text"
                            placeholder="Search recipes..."
                            className="w-full pl-10 pr-4 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                    </div>
                    <button className="flex items-center bg-green-600 text-white px-5 py-2 rounded-lg shadow-md hover:bg-green-700 transition-colors">
                        <Plus className="mr-2" size={20} /> Add New Recipe
                    </button>
                </div>

                {/* Recipes Table */}
                <div className="bg-white rounded-lg shadow-md overflow-hidden">
                    <div className="overflow-x-auto">
                        <table className="min-w-full divide-y divide-gray-200">
                            <thead className="bg-gray-100">
                                <tr>
                                    <th
                                        scope="col"
                                        className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
                                    >
                                        S/N
                                    </th>
                                    <th
                                        scope="col"
                                        className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
                                    >
                                        Title
                                    </th>

                                    <th
                                        scope="col"
                                        className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider"
                                    >
                                        Actions
                                    </th>
                                </tr>
                            </thead>
                            <tbody className="bg-white divide-y divide-gray-200">
                                {recipes.map((recipe, index) => (
                                    <tr
                                        key={recipe.id}
                                        className="hover:bg-gray-50 transition-colors"
                                    >
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <div className="text-sm font-medium text-gray-900">
                                                {index + 1}
                                            </div>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <div className="text-sm font-medium text-gray-900">
                                                {recipe.title}
                                            </div>
                                        </td>

                                        <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                                            <button
                                                className="text-green-600 hover:text-green-900 mr-4"
                                                title="View"
                                                onClick={() =>
                                                    navigate(`/recipe-details/${recipe._id}`)
                                                }
                                            >
                                                <Eye size={18} />
                                            </button>
                                            <button
                                                className="text-blue-600 hover:text-blue-900 mr-4"
                                                title="Edit"
                                                onClick={() => navigate(`/edit-recipe/${recipe._id}`)}
                                            >
                                                <Edit size={18} />
                                            </button>
                                            <button
                                                className="text-red-600 hover:text-red-900"
                                                title="Delete"
                                            >
                                                <Trash2 size={18} />
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>

                {/* Pagination (Placeholder) */}
                <div className="mt-6 flex justify-center">
                    <nav
                        className="relative z-0 inline-flex rounded-md shadow-sm -space-x-px"
                        aria-label="Pagination"
                    >
                        <a
                            href="#"
                            className="relative inline-flex items-center px-2 py-2 rounded-l-md border border-gray-300 bg-white text-sm font-medium text-gray-500 hover:bg-gray-50"
                        >
                            Previous
                        </a>
                        <a
                            href="#"
                            aria-current="page"
                            className="relative inline-flex items-center px-4 py-2 border border-gray-300 bg-blue-500 text-sm font-medium text-white hover:bg-blue-600"
                        >
                            1
                        </a>
                        <a
                            href="#"
                            className="relative inline-flex items-center px-4 py-2 border border-gray-300 bg-white text-sm font-medium text-gray-700 hover:bg-gray-50"
                        >
                            2
                        </a>
                        <a
                            href="#"
                            className="relative inline-flex items-center px-4 py-2 border border-gray-300 bg-white text-sm font-medium text-gray-700 hover:bg-gray-50"
                        >
                            3
                        </a>
                        <a
                            href="#"
                            className="relative inline-flex items-center px-2 py-2 rounded-r-md border border-gray-300 bg-white text-sm font-medium text-gray-500 hover:bg-gray-50"
                        >
                            Next
                        </a>
                    </nav>
                </div>
            </div>
        </div>
    );
}

export default Recipes;
