import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { api } from "../api";
import ChangePassword from "../components/ChangePassword";

interface User {
  name: string;
  email: string;
  username: string;
  photo?: string;
  gender?: string;
  dateOfBirth?: string;
}

export default function Profile() {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function getProfile() {
      try {
        const response = await api.get("/users/profile-data");

        setUser(response.data.data.user);
      } catch {
        setError("Unable to load profile. Please log in.");
      } finally {
        setLoading(false);
      }
    }

    getProfile();
  }, []);

  return (
    <main className="min-h-screen bg-gray-100 py-10 px-4">
      <div className="max-w-xl mx-auto">
        <Link to="/home" className="text-blue-600 font-bold">
          ← Back to Home
        </Link>

        <div className="bg-white rounded-2xl shadow-sm mt-5 overflow-hidden">
          <div className="h-36 bg-blue-600"></div>

          <div className="p-6 text-center">
            {loading && <p>Loading...</p>}

            {error && (
              <div>
                <p className="text-red-500">{error}</p>

                <Link to="/login" className="text-blue-600 font-bold">
                  Login
                </Link>
              </div>
            )}

            {user && (
              <>
                {user.photo && (
                  <img
                    src={user.photo}
                    alt={user.name}
                    className="w-28 h-28 rounded-full mx-auto -mt-20 border-4 border-white object-cover"
                  />
                )}

                <h1 className="text-2xl font-bold mt-4">{user.name}</h1>

                <p className="text-gray-500">@{user.username}</p>

                <div className="text-left mt-6 space-y-4">
                  <p>Email: {user.email}</p>

                  <p>Gender: {user.gender}</p>

                  <p>Date of Birth: {user.dateOfBirth?.slice(0, 10)}</p>
                </div>
              </>
            )}
          </div>
        </div>
        {user && <ChangePassword />}
      </div>
    </main>
  );
}
