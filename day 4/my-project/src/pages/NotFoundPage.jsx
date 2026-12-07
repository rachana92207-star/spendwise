import { Link } from "react-router";

function NotFoundPage() {
  return (
    <div className="text-center py-12 space-y-3">
      <h1 className="text-4xl font-bold text-gray-900">404</h1>
      <p className="text-gray-600">Oops! That page does not exist.</p>
      <Link
        to="/"
        className="inline-block px-4 py-2 bg-indigo-600 text-white text-sm rounded-lg"
      >
        Go Home
      </Link>
    </div>
  );
}

export default NotFoundPage;