import { User, Mail, Calendar, Briefcase, Key } from "lucide-react";
import { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import axios from "axios";
import { useParams } from "react-router-dom";
import { SideBar } from "../components/reusables/SideBar";

const UserDetails = () => {
  const { token } = useSelector((state) => state.auth);
  const [user, setUser] = useState(null);
  // const [username, setUsername] = useState(null)
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const { id } = useParams();

  useEffect(() => {
    const fetchUserDetails = async () => {
      try {
        setLoading(true);
        const res = await axios.get(
          `${import.meta.env.VITE_API_BASE_URL}/api/user/user-details/${id}`,
          {
            headers: { Authorization: `Bearer ${token}` },
          }
        );

        const fetchedUser = res.data.userDetails;
        // const username = res.data.username;

        if (!fetchedUser) {
          setError("No user found");
          return;
        }
        setUser(fetchedUser);
        // setUsername(username)
        setError("");
      } catch (error) {
        console.error(error);
        setError(
          error.response?.data?.message || "Failed to fetch user details"
        );
      } finally {
        setLoading(false);
      }
    };

    if (id) fetchUserDetails();
  }, [id, token]);

  if (loading)
    return <div className="p-8 text-gray-500">Loading user details...</div>;
  if (error) return <div className="p-8 text-red-500">{error}</div>;
  if (!user) return <div className="p-8 text-gray-500">User not found.</div>;

  return (
    <div className="flex justify-between">
      <SideBar />
      <div className="bg-white rounded-xl shadow-lg p-6 sm:p-8 w-[75%] ml-[270px] flex">
        {/* Header */}
        <div className="flex items-center mb-6 border-b pb-4">
          <div className="w-16 h-16 flex items-center justify-center bg-blue-100 text-blue-600 rounded-full font-bold text-xl uppercase">
            {user.name?.charAt(0)}
          </div>
          <div className="ml-4">
            <h2 className="text-2xl font-bold">{user.name}</h2>
            <p
              className={`text-sm font-semibold mt-1 px-2 py-0.5 rounded-full inline-block ${user.role === "Admin"
                ? "bg-red-100 text-red-800"
                : user.role === "Editor"
                  ? "bg-yellow-100 text-yellow-800"
                  : "bg-green-100 text-green-800"
                }`}
            >
              {user.role}
            </p>
          </div>
        </div>

        {/* Details */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <DetailItem
            icon={<Mail size={20} />}
            label="Email"
            value={user.email}
          />
          <DetailItem
            icon={<User size={20} />}
            label="Username"
            value={user?.username}
          />
          {user.createdAt && (
            <DetailItem
              icon={<Calendar size={20} />}
              label="Joined"
              value={new Date(user.createdAt).toLocaleDateString()}
            />
          )}
          <DetailItem
            icon={<Key size={20} />}
            label="User ID"
            value={user.id}
          />
          {user.team && (
            <DetailItem
              icon={<Briefcase size={20} />}
              label="Team"
              value={user.team}
            />
          )}
        </div>
      </div>
    </div>
  );
};

const DetailItem = ({ icon, label, value }) => (
  <div className="flex items-start space-x-3">
    <div className="text-gray-500">{icon}</div>
    <div>
      <p className="text-xs font-medium text-gray-500 uppercase">{label}</p>
      <p className="text-sm font-semibold">{value || "—"}</p>
    </div>
  </div>
);

export default UserDetails;
