import { useEffect, useState } from "react";
import { useAuth } from "../../../hooks/useContext";
import ProfileModal from "./ProfileModal";
import { getProfile } from "../../../api/user.api";

const UserProfile = () => {
  const { user } = useAuth();
  const [isOpen, setIsOpen] = useState(false);
  const [profile, setProfile] = useState(null)

  const fetchUser = async () => {
    try {
      const data = await getProfile()
      setProfile(data.profile)

    } catch (error) {
      console.error(error)
    }
  }

  useEffect(() => {
    fetchUser()
  }, [])




 
  return (
    <div className="max-w-3xl mx-auto p-6">
      <div className="bg-white shadow rounded-lg p-6 space-y-4">
        <h2 className="text-2xl font-semibold">My Profile</h2>

        {/* Auth Info */}
        <div>
          <p><strong>Name:</strong> {user?.name}</p>
          <p><strong>Email:</strong> {user?.email}</p>
        </div>

        {/* Profile Info */}
        <div>
          <p><strong>Phone:</strong> {profile?.phone || "Not added"}</p>
          <p>
            <strong>Address:</strong>{" "}
            {profile
              ? `${profile.city}, ${profile.state}, ${profile.country} - ${profile.pincode}`
              : "Not added"}
          </p>
        </div>

        {/* Action */}
        <button
          onClick={() => setIsOpen(true)}
          className="mt-4 bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
        >
          {profile ? "Edit Profile" : "Add Profile"}
        </button>
      </div>

      {/* Modal */}
      {isOpen && (
        <ProfileModal
          profile={profile}
          onClose={() => setIsOpen(false)}
          onRefresh={fetchUser}
        />
      )}
    </div>
  );
};

export default UserProfile;
