import React from "react";

export default function StudentProgressCard() {
  return (
    <div className="mt-8 bg-white rounded-lg shadow-md p-6">
      <h3 className="text-lg font-semibold text-gray-800 mb-4">
        Learning Progress
      </h3>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="text-center p-4 bg-blue-50 rounded-lg">
          <div className="text-2xl font-bold text-blue-600 mb-2">75%</div>
          <div className="text-sm text-gray-600">Course Completion</div>
        </div>
        <div className="text-center p-4 bg-green-50 rounded-lg">
          <div className="text-2xl font-bold text-green-600 mb-2">12</div>
          <div className="text-sm text-gray-600">Assignments Submitted</div>
        </div>
        <div className="text-center p-4 bg-yellow-50 rounded-lg">
          <div className="text-2xl font-bold text-yellow-600 mb-2">A-</div>
          <div className="text-sm text-gray-600">Current Grade</div>
        </div>
      </div>
    </div>
  );
}
