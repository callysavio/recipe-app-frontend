import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { Loader } from "lucide-react";
import Header from "../components/reusables/Header";
import { loginUser } from "../redux/slices/loginSlice";

function Login() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { loading, error, tempToken } = useSelector((state) => state.login);

  const [credentials, setCredentials] = useState({
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setCredentials((prev) => ({ ...prev, [name]: value }));
  };

  const resetForm = () => {
    setCredentials({
      email: "",
      password: "",
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    dispatch(loginUser(credentials));
  };

  useEffect(() => {
    if (tempToken) {
      toast.success("Redirecting...");
      resetForm();
      const timer = setTimeout(() => {
        navigate("/verify-otp");
      }, 3000);
      return () => clearTimeout(timer);
    }

    if (error) {
      toast.error(error);
    }
  }, [error, tempToken, navigate]);

  return (
    <>
      <Header />
      <div className="border-2 w-[90%] sm:w-[40%] mt-10 mx-auto p-4 rounded shadow">
        <ToastContainer />
        <h1 className="text-xl font-bold mb-2">Login</h1>
        <p className="mb-4 text-gray-600">Login to your Dashboard</p>

        <form onSubmit={handleSubmit}>
          <input
            className="border-2 m-2 w-[90%] p-2 rounded"
            type="email"
            name="email"
            placeholder="Enter Email"
            required
            value={credentials.email}
            onChange={handleChange}
          />
          <input
            className="border-2 m-2 w-[90%] p-2 rounded"
            type="password"
            name="password"
            placeholder="Enter Password"
            required
            value={credentials.password}
            onChange={handleChange}
          />
          <button
            className="border-2 m-2 w-[90%] p-2 bg-purple-600 text-white rounded"
            type="submit"
            disabled={loading}
          >
            {loading ? <Loader className="animate-spin mx-auto" /> : "Login"}
          </button>
        </form>
      </div>
    </>
  );
}

export default Login;
