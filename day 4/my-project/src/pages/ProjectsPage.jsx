import { useEffect, useState } from "react";

const GITHUB_USER = "octocat";

function ProjectsPage() {
  const [repos, setRepos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    let ignore = false;

    const loadRepos = async () => {
      try {
        const res = await fetch(
          `https://api.github.com/users/${GITHUB_USER}/repos?per_page=6&sort=updated`
        );
        if (!res.ok) {
          throw new Error(`GitHub error: ${res.status}`);
        }
        const data = await res.json();
        if (!ignore) setRepos(data);
      } catch (err) {
        if (!ignore) setError(err.message || "Could not load projects");
      } finally {
        if (!ignore) setLoading(false);
      }
    };

    loadRepos();

    return () => {
      ignore = true;
    };
  }, [reloadKey]);

  const handleRetry = () => {
    setLoading(true);
    setError("");
    setReloadKey((k) => k + 1);
  };

  if (loading) {
    return <p className="text-gray-600">Loading repositories...</p>;
  }

  if (error) {
    return (
      <div className="p-4 bg-red-50 border border-red-200 rounded-lg space-y-2">
        <p className="text-red-700 font-medium">Error: {error}</p>
        <button
          onClick={handleRetry}
          className="px-3 py-1.5 bg-red-600 text-white text-sm rounded-md cursor-pointer"
        >
          Retry
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-bold text-gray-900">
        GitHub Projects ({GITHUB_USER})
      </h1>
      <div className="grid gap-3 sm:grid-cols-2">
        {repos.map((repo) => (
          <a
            key={repo.id}
            href={repo.html_url}
            target="_blank"
            rel="noreferrer"
            className="block p-4 bg-white border border-gray-200 rounded-lg hover:border-indigo-400"
          >
            <h2 className="font-bold text-gray-900">{repo.name}</h2>
            <p className="text-sm text-gray-600 mt-1">
              {repo.description || "No description"}
            </p>
            <div className="flex gap-3 text-xs text-indigo-600 mt-3">
              <span>{repo.language || "Code"}</span>
              <span>★ {repo.stargazers_count}</span>
            </div>
          </a>
        ))}
      </div>
    </div>
  );
}

export default ProjectsPage;