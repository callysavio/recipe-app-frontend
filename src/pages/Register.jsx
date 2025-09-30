import { useState, useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { registerUser, clearAuthState } from "../redux/slices/authSlice";
import { Loader } from "lucide-react";
import { ToastContainer, toast } from "react-toastify";
import { useNavigate } from "react-router-dom";
import "react-toastify/dist/ReactToastify.css";
import Header from "../components/reusables/Header";

function Register() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { loading, error, user } = useSelector((state) => state.auth);

  const [data, setData] = useState({
    name: "",
    username: "",
    email: "",
    password: "",
    role: "regular",
  });

  const [confirmPassword, setConfirmPassword] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setData((prev) => ({ ...prev, [name]: value }));
  };

  const resetForm = () => {
    setData({
      name: "",
      username: "",
      email: "",
      password: "",
      role: "regular",
    });
    setConfirmPassword("");
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (data.password !== confirmPassword) {
      toast.warning("Passwords do not match!");
      return;
    }

    dispatch(clearAuthState()); // clear stale error/user before new register
    dispatch(registerUser(data));
  };

  useEffect(() => {
    if (user) {
      toast.success("Registration successful! Redirecting...");
      resetForm();
      const timer = setTimeout(() => {
        dispatch(clearAuthState()); // clean up after
        navigate("/login");
      }, 3000);
      return () => clearTimeout(timer);
    }

    if (error) {
      toast.error(error);
    }
  }, [user, error, navigate, dispatch]);

  return (
    <>
      <Header />
      <div className="border-2 w-[40%] mt-10 mx-auto p-4">
        <ToastContainer />
        <h1 className="text-xl font-bold mb-2">Registration</h1>
        <p className="mb-4">Become Our User to Access all Recipes</p>

        <form onSubmit={handleSubmit}>
          <input
            className="border-2 m-2 w-[90%] p-2"
            type="text"
            name="name"
            placeholder="Enter Name"
            required
            value={data.name}
            onChange={handleChange}
          />
          <input
            className="border-2 m-2 w-[90%] p-2"
            type="text"
            name="username"
            placeholder="Enter Username"
            required
            value={data.username}
            onChange={handleChange}
          />
          <input
            className="border-2 m-2 w-[90%] p-2"
            type="email"
            name="email"
            placeholder="Enter Email"
            required
            value={data.email}
            onChange={handleChange}
          />
          <input
            className="border-2 m-2 w-[90%] p-2"
            type="password"
            name="password"
            placeholder="Create Password"
            required
            value={data.password}
            onChange={handleChange}
          />
          <input
            className="border-2 m-2 w-[90%] p-2"
            type="password"
            placeholder="Confirm Password"
            required
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
          />
          <button
            className="border-2 m-2 w-[90%] p-2 bg-purple-600 text-white"
            type="submit"
            disabled={loading}
          >
            {loading ? <Loader className="animate-spin mx-auto" /> : "Register"}
          </button>
        </form>
      </div>
    </>
  );
}

export default Register;
