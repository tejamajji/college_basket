import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="bg-white shadow-md p-4 flex justify-between">
      <Link to="/" className="font-bold text-xl text-blue-600">
        College Basket
      </Link>
      <div className="space-x-4">
        <Link to="/post" className="text-gray-700 hover:text-blue-600">Post</Link>
        <Link to="/login" className="text-gray-700 hover:text-blue-600">Login</Link>
      </div>
    </nav>
  );
}
