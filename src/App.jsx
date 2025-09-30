import { BrowserRouter as Router, Routes, Route } from "react-router-dom"
import Home from "./pages/Home"
import Contact from "./pages/Contact"
import Login from "./pages/Login"
import Register from "./pages/Register"
import VerifyOtp from "./pages/VerifyOtp"
import NotFound from "./pages/NotFound"
import About from "./pages/About"
import Dashboard from "./admin/pages/Dashboard"
import AllUsers from "./admin/pages/Users"
import Recipes from "./admin/pages/Recipes"
import ContactMessages from "./admin/pages/ContactMessages"
import Unauthorized from './pages/Unauthorized';
import ProtectedRoute from "./routes/protectedRoutes"
import UserDetails from "./admin/pages/UserDetails"
import EditUser from "./admin/pages/EditUser"
import RecipeDetails from './admin/pages/RecipeDetails';
import EditRecipe from "./admin/pages/EditRecipe"

// users dashboard pages
import UserDashboard from "./userDashboard/pages/Dashboard"
import Profile from "./userDashboard/pages/Profile"
import UserRecipes from "./userDashboard/pages/Recipes"

function App() {
  return (
    <Router>
      <Routes>
        {/* Public Routes */}
        <Route path="/" element={<Home />} />
        <Route path="/contact-us" element={<Contact />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/about-us" element={<About />} />
        <Route path="/verify-otp" element={<VerifyOtp />} />
        <Route path="/unauthorized" element={<Unauthorized />} />
        <Route path="*" element={<NotFound />} />

        {/* Protected Admin Routes */}
        <Route element={<ProtectedRoute allowedRoles={["admin"]} />}>
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/users" element={<AllUsers />} />
          <Route path="/user-details/:id" element={<UserDetails />} />
          <Route path="/recipes" element={<Recipes />} />
          <Route path="/messages" element={<ContactMessages />} />
          <Route path="/edit-user/:id" element={<EditUser />} />
          <Route path="/recipe-details/:id" element={<RecipeDetails />} />
          <Route path="/edit-recipe/:id" element={<EditRecipe />} />
        </Route>

        {/* Users dashboard Routes */}
        <Route element={<ProtectedRoute allowedRoles={["regular"]} />}>
          <Route path="user-dashboard" element={<UserDashboard />} />
          <Route path="user-profile" element={<Profile />} />
          <Route path="user-recipes" element={<UserRecipes />} />
        </Route>
      </Routes>
    </Router>
  );
}

export default App;
