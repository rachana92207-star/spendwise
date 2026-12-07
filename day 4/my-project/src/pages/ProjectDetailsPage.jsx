import { useEffect, useState } from "react";
import { Link, useParams } from "react-router";

function ProjectDetailsPage() {
  const { id } = useParams();
  const [repo, setRepo] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const loadRepo = async () => {
      setLoading(true);
      setError("");
      try {
        const res = await fetch(`https://api.github.com/repositories/${id}`);
        if (!res.ok) {
          throw new Error(`GitHub error: ${res.status}`);
        }
        setRepo(await res.json());
      } catch (err) {
        setError(err.message || "Could not load project");
      } finally {
        setLoading(false);
      }
    };
    loadRepo();
  }, [id]);

  if (loading) {
    return <p className="text-gray-600">Loading project...</p>;
  }

  if (error) {
    return (
      <div className="p-4 bg-red-50 border border-red-200 rounded-lg space-y-2">
        <p className="text-red-700 font-medium">Error: {error}</p>
        <Link to="/projects" className="text-sm text-indigo-600">
          ← Back to projects
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <Link to="/projects" className="text-sm text-indigo-600">
        ← Back to projects
      </Link>
      <h1 className="text-2xl font-bold text-gray-900">{repo.name}</h1>
      <p className="text-gray-600">{repo.description || "No description"}</p>
      <div className="flex gap-4 text-sm text-indigo-600">
        <span>{repo.language || "Code"}</span>
        <span>★ {repo.stargazers_count}</span>
        <span>Forks: {repo.forks_count}</span>
      </div>
      <a
        href={repo.html_url}
        target="_blank"
        rel="noreferrer"
        className="inline-block px-4 py-2 bg-indigo-600 text-white text-sm rounded-lg"
      >
        View on GitHub
      </a>
    </div>
  );
}

export default ProjectDetailsPage;