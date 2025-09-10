import React from "react";
import { User, BookOpen, Calendar, Edit3 } from "lucide-react";

export default function StudentDashboard({
  user,
  editingProfile,
  setEditingProfile,
  profileData,
  setProfileData,
  handleUpdateProfile,
  loading,
}) {
  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <div className="flex justify-between items-start mb-6">
        <h2 className="text-xl font-semibold text-gray-800">My Profile</h2>
        {!editingProfile && (
          <button
            onClick={() => setEditingProfile(true)}
            className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-4 rounded-lg flex items-center transition-colors"
          >
            <Edit3 className="w-4 h-4 mr-2" />
            Edit Profile
          </button>
        )}
      </div>
      {editingProfile ? (
        <form onSubmit={handleUpdateProfile} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Full Name
              </label>
              <input
                type="text"
                value={profileData.name}
                onChange={(e) =>
                  setProfileData({ ...profileData, name: e.target.value })
                }
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Email Address
              </label>
              <input
                type="email"
                value={profileData.email}
                onChange={(e) =>
                  setProfileData({ ...profileData, email: e.target.value })
                }
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                required
              />
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Course
            </label>
            <select
              value={profileData.course}
              onChange={(e) =>
                setProfileData({ ...profileData, course: e.target.value })
              }
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              required
            >
              <option value="MERN Bootcamp">MERN Bootcamp</option>
              <option value="React Bootcamp">React Bootcamp</option>
              <option value="Full Stack Development">
                Full Stack Development
              </option>
              <option value="Node.js Mastery">Node.js Mastery</option>
            </select>
          </div>
          <div className="flex space-x-4">
            <button
              type="submit"
              disabled={loading}
              className="bg-green-600 hover:bg-green-700 disabled:bg-green-400 text-white font-semibold py-2 px-6 rounded-lg transition-colors"
            >
              {loading ? "Updating..." : "Update Profile"}
            </button>
            <button
              type="button"
              onClick={() => setEditingProfile(false)}
              className="bg-gray-500 hover:bg-gray-600 text-white font-semibold py-2 px-6 rounded-lg transition-colors"
            >
              Cancel
            </button>
          </div>
        </form>
      ) : (
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-gray-50 rounded-lg p-4">
              <div className="flex items-center mb-2">
                <User className="w-5 h-5 mr-2 text-gray-400" />
                <span className="text-sm font-medium text-gray-500">
                  Full Name
                </span>
              </div>
              <p className="text-lg font-semibold text-gray-900">{user.name}</p>
            </div>
            <div className="bg-gray-50 rounded-lg p-4">
              <div className="flex items-center mb-2">
                <span className="text-sm font-medium text-gray-500">
                  Email Address
                </span>
              </div>
              <p className="text-lg font-semibold text-gray-900">
                {user.email}
              </p>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-gray-50 rounded-lg p-4">
              <div className="flex items-center mb-2">
                <BookOpen className="w-5 h-5 mr-2 text-gray-400" />
                <span className="text-sm font-medium text-gray-500">
                  Current Course
                </span>
              </div>
              <p className="text-lg font-semibold text-gray-900">
                {user.course}
              </p>
            </div>
            <div className="bg-gray-50 rounded-lg p-4">
              <div className="flex items-center mb-2">
                <Calendar className="w-5 h-5 mr-2 text-gray-400" />
                <span className="text-sm font-medium text-gray-500">
                  Enrollment Date
                </span>
              </div>
              <p className="text-lg font-semibold text-gray-900">
                {user.enrollmentDate
                  ? new Date(user.enrollmentDate).toLocaleDateString()
                  : "N/A"}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
