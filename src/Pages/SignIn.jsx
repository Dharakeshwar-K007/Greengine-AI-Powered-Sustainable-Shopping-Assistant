import React from "react";

const SignIn = () => {
  return (
    <div className="p-10 max-w-md mx-auto">
      <h2 className="text-3xl font-bold text-green-700 mb-4">🔐 Sign In</h2>
      <form className="space-y-4">
        <input
          type="email"
          placeholder="Email"
          className="w-full border border-gray-300 rounded p-2"
        />
        <input
          type="password"
          placeholder="Password"
          className="w-full border border-gray-300 rounded p-2"
        />
        <button className="w-full bg-green-600 text-white py-2 rounded hover:bg-green-700 transition">
          Sign In
        </button>
      </form>
    </div>
  );
};

export default SignIn;