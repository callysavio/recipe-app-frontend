import { useParams } from "react-router-dom"
import axios from "axios"
import { useSelector } from "react-redux"
import { useState, useEffect } from "react"
import { SideBar } from "../components/reusables/SideBar";


function RecipeDetails() {
    // Destructure the 'id' property from the object
    const { id } = useParams()
    const { token } = useSelector((state) => state.auth)
    const [recipe, setRecipe] = useState({})

    // function to get recipe details
    const fetchRecipeDetails = async () => {
        try {
            const res = await axios.get(
                // Use the destructured 'id' variable
                `${import.meta.env.VITE_API_BASE_URL}/api/recipe/recipe-details/${id}`,
                {
                    headers: { Authorization: `Bearer ${token}` },
                }
            );
            // Change the key to match the backend response
            setRecipe(res.data.recipeDetails)
            console.log(res.data.recipeDetails)
        } catch (error) {
            console.error("Error fetching recipe details:", error);
        }
    };

    // Add an empty dependency array to useEffect to prevent an infinite loop
    useEffect(() => {
        if (id) {
            fetchRecipeDetails();
        }
    }, [id, token]);

    return (
        <div className="flex">
            <SideBar />
            <div className="ml-96">

            <h1>Welcome to the Recipe Details Page</h1>
            <div>
                <h1>{recipe.title}</h1>
                <p>{recipe.instructions}</p>
                <p>{recipe.ingredients === undefined ? "No Ingredients Found" : recipe.ingredients}</p>
                </div>
            </div>
        </div>
    );
}

export default RecipeDetails;