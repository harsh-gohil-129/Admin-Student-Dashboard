import React, { useState, useEffect } from "react";
import LoginForm from "./components/LoginForm";
import AdminDashboard from "./components/AdminDashboard";
import AddStudentForm from "./components/AddStudentForm";
import StudentsList from "./components/StudentsList";
import EditStudentModal from "./components/EditStudentModal";
import StudentDashboard from "./components/StudentDashboard";
import StudentProgressCard from "./components/StudentProgressCard";
import SignupForm from "./components/SignupForm";
import { User, LogOut } from "lucide-react";
import { api } from "./services/api";

export default function MERNAuthApp() {
  const [currentView, setCurrentView] = useState("login"); // Possible values: 'login', 'signup', 'dashboard'
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(localStorage.getItem("token")); // Store JWT token
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  // Auth forms state
  const [loginData, setLoginData] = useState({ email: "", password: "" });
  const [signupData, setSignupData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
    role: "student",
    course: "MERN Bootcamp",
  });
  const [showPassword, setShowPassword] = useState(false);

  // Dashboard state
  const [students, setStudents] = useState([]);
  const [editingStudent, setEditingStudent] = useState(null);
  const [showAddForm, setShowAddForm] = useState(false);
  const [newStudent, setNewStudent] = useState({
    name: "",
    email: "",
    course: "",
  });
  const [editingProfile, setEditingProfile] = useState(false);
  const [profileData, setProfileData] = useState({
    name: "",
    email: "",
    course: "",
  });

  // ...existing code...

  // Check for existing token on component mount
  useEffect(() => {
    const storedToken = localStorage.getItem("token");
    const storedUser = localStorage.getItem("user");
    if (storedToken && storedUser) {
      setToken(storedToken);
      setUser(JSON.parse(storedUser));
      setCurrentView("dashboard");
    }
  }, []);

  useEffect(() => {
    if (user && user.role === "admin" && token) {
      const loadStudents = async () => {
        try {
          setLoading(true);
          const studentsData = await api.getAllStudents(token);
          setStudents(studentsData);
        } catch (err) {
          setError(err.message);
        } finally {
          setLoading(false);
        }
      };
      loadStudents();
    }
    if (user && user.role === "student") {
      setProfileData({
        name: user.name,
        email: user.email,
        course: user.course || "",
      });
    }
  }, [user, token]);

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      setLoading(true);
      setError("");
      const response = await api.login(loginData);

      // Store token and user data
      localStorage.setItem("token", response.token);
      localStorage.setItem("user", JSON.stringify(response.user));

      setToken(response.token);
      setUser(response.user);
      setCurrentView("dashboard");
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleSignup = async (e) => {
    e.preventDefault();
    if (signupData.password !== signupData.confirmPassword) {
      setError("Passwords do not match");
      return;
    }
    if (signupData.password.length < 6) {
      setError("Password must be at least 6 characters");
      return;
    }

    try {
      setLoading(true);
      setError("");
      await api.register(signupData);
      setSuccess("Account created successfully! Please login.");
      setCurrentView("login");
      setSignupData({
        name: "",
        email: "",
        password: "",
        confirmPassword: "",
        role: "student",
        course: "MERN Bootcamp",
      });
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    // Clear all stored data
    localStorage.removeItem("token");
    localStorage.removeItem("user");

    setUser(null);
    setToken(null);
    setCurrentView("login");
    setLoginData({ email: "", password: "" });
    setStudents([]);
    setError("");
    setSuccess("");
  };

  const handleAddStudent = async (e) => {
    e.preventDefault();
    if (!token) return;

    try {
      setLoading(true);
      const student = await api.createStudent(token, newStudent);
      setStudents([...students, student]);
      setNewStudent({ name: "", email: "", course: "" });
      setShowAddForm(false);
      setSuccess("Student added successfully");
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleUpdateStudent = async (e) => {
    e.preventDefault();
    if (!token || !editingStudent) return;

    try {
      setLoading(true);
      const updatedStudent = await api.updateStudent(token, editingStudent.id, {
        name: editingStudent.name,
        email: editingStudent.email,
        course: editingStudent.course,
      });
      setStudents(
        students.map((s) => (s.id === updatedStudent.id ? updatedStudent : s))
      );
      setEditingStudent(null);
      setSuccess("Student updated successfully");
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteStudent = async (id) => {
    if (!token) return;
    if (!window.confirm("Are you sure you want to delete this student?"))
      return;

    try {
      setLoading(true);
      await api.deleteStudent(token, id);
      setStudents(students.filter((s) => s.id !== id));
      setSuccess("Student deleted successfully");
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleUpdateProfile = async (e) => {
    e.preventDefault();
    if (!token) return;

    try {
      setLoading(true);
      const updatedUser = await api.updateProfile(token, profileData);

      // Update stored user data
      localStorage.setItem("user", JSON.stringify(updatedUser));
      setUser(updatedUser);
      setEditingProfile(false);
      setSuccess("Profile updated successfully");
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  // Clear messages after 5 seconds
  useEffect(() => {
    if (error || success) {
      const timer = setTimeout(() => {
        setError("");
        setSuccess("");
      }, 5000);
      return () => clearTimeout(timer);
    }
  }, [error, success]);

  // Login Page
  if (currentView === "login" && !user) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
        <div className="bg-white rounded-2xl shadow-xl w-full max-w-md p-8">
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold text-gray-800 mb-2">
              Welcome Back
            </h1>
            <p className="text-gray-600">Sign in to your account</p>
          </div>
          {success && (
            <div className="bg-green-50 border border-green-200 text-green-700 px-4 py-3 rounded-lg mb-4">
              {success}
            </div>
          )}
          <LoginForm
            loginData={loginData}
            setLoginData={setLoginData}
            showPassword={showPassword}
            setShowPassword={setShowPassword}
            handleLogin={handleLogin}
            loading={loading}
            error={error}
            success={success}
            setCurrentView={setCurrentView}
          />
        </div>
      </div>
    );
  }

  // Signup Page
  if (currentView === "signup" && !user) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-green-50 to-emerald-100 flex items-center justify-center p-4">
        <div className="bg-white rounded-2xl shadow-xl w-full max-w-md p-8">
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold text-gray-800 mb-2">
              Create Account
            </h1>
            <p className="text-gray-600">Join our learning platform</p>
          </div>
          <SignupForm
            signupData={signupData}
            setSignupData={setSignupData}
            handleSignup={handleSignup}
            loading={loading}
            error={error}
            success={success}
            setCurrentView={setCurrentView}
            setError={setError}
            setSuccess={setSuccess}
          />
        </div>
      </div>
    );
  }

  // Dashboard (Admin or Student)
  if (currentView === "dashboard" && user) {
    return (
      <div className="min-h-screen bg-gray-50">
        {/* Header */}
        <header className="bg-white shadow-sm border-b">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-center py-4">
              <div className="flex items-center space-x-4">
                <h1 className="text-2xl font-bold text-gray-900">
                  {user.role === "admin"
                    ? "Admin Dashboard"
                    : "Student Dashboard"}
                </h1>
                <span
                  className={`px-3 py-1 rounded-full text-xs font-semibold ${
                    user.role === "admin"
                      ? "bg-purple-100 text-purple-800"
                      : "bg-blue-100 text-blue-800"
                  }`}
                >
                  {user.role.charAt(0).toUpperCase() + user.role.slice(1)}
                </span>
              </div>
              <div className="flex items-center space-x-4">
                <div className="flex items-center text-gray-700">
                  <User className="w-5 h-5 mr-1" />
                  <span>{user.name}</span>
                </div>
                <button
                  onClick={handleLogout}
                  className="flex items-center text-gray-500 hover:text-gray-700 transition-colors"
                >
                  <LogOut className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>
        </header>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {/* Success/Error Messages */}
          {success && (
            <div className="bg-green-50 border border-green-200 text-green-700 px-4 py-3 rounded-lg mb-6">
              {success}
            </div>
          )}
          {error && (
            <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg mb-6">
              {error}
            </div>
          )}

          {/* Admin Dashboard */}
          {user.role === "admin" && (
            <div>
              <AdminDashboard onAddStudent={() => setShowAddForm(true)} />
              {showAddForm && (
                <AddStudentForm
                  newStudent={newStudent}
                  setNewStudent={setNewStudent}
                  handleAddStudent={handleAddStudent}
                  loading={loading}
                  setShowAddForm={setShowAddForm}
                />
              )}
              <StudentsList
                students={students}
                loading={loading}
                setEditingStudent={setEditingStudent}
                handleDeleteStudent={handleDeleteStudent}
              />
              <EditStudentModal
                editingStudent={editingStudent}
                setEditingStudent={setEditingStudent}
                handleUpdateStudent={handleUpdateStudent}
                loading={loading}
              />
            </div>
          )}

          {/* Student Dashboard */}
          {user.role === "student" && (
            <div>
              <StudentDashboard
                user={user}
                editingProfile={editingProfile}
                setEditingProfile={setEditingProfile}
                profileData={profileData}
                setProfileData={setProfileData}
                handleUpdateProfile={handleUpdateProfile}
                loading={loading}
              />
              <StudentProgressCard />
            </div>
          )}
        </div>
      </div>
    );
  }

  return null;
}
