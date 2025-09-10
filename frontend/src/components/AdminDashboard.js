import React from "react";
import { Plus } from "lucide-react";

export default function AdminDashboard({ onAddStudent }) {
  return (
    <div className="flex justify-between items-center mb-6">
      <h2 className="text-xl font-semibold text-gray-800">Manage Students</h2>
      <button
        onClick={onAddStudent}
        className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-4 rounded-lg flex items-center transition-colors"
      >
        <Plus className="w-4 h-4 mr-2" />
        Add Student
      </button>
    </div>
  );
}
