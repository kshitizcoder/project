import { Link } from "react-router-dom";

const NotFound = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="text-center">
        <h1 className="text-4xl font-bold mb-4">404</h1>
        <p>Oops! Page Not Found</p>

        <Link className="text-blue-500 hover:text-blue-700 underline" to="/">
          Return To Home
        </Link>
      </div>
    </div>
  );
};

export default NotFound;
