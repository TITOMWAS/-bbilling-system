import React from "react";

function App() {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex flex-col items-center justify-center p-4">
      <div className="w-full max-w-md bg-white dark:bg-gray-800 rounded-xl shadow-lg p-8 flex flex-col items-center">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">MyRent Manager</h1>
        <p className="text-gray-600 dark:text-gray-300 mb-8 text-center">
          The all-in-one dashboard for landlords to manage apartments, tenants, and billing with ease.
        </p>
        <div className="flex gap-4 w-full">
          <button className="flex-1 py-2 px-4 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 transition">Login</button>
          <button className="flex-1 py-2 px-4 bg-gray-200 dark:bg-gray-700 text-gray-900 dark:text-white rounded-lg font-semibold hover:bg-gray-300 dark:hover:bg-gray-600 transition">Register</button>
        </div>
      </div>
      <footer className="mt-8 text-gray-400 text-xs">&copy; {new Date().getFullYear()} MyRent Manager</footer>
    </div>
  );
}

export default App;
