import React from "react";
import { Link } from "react-router-dom";

export default function Nav() {
  return (
    <nav className="bg-white shadow-md p-4 flex gap-6 text-lg font-medium">
      <Link to="/" className="hover:text-blue-600">Home</Link>
      <Link to="/about" className="hover:text-blue-600">About</Link>
      <Link to="/contact" className="hover:text-blue-600">Contact</Link>
    </nav>
  );
}
