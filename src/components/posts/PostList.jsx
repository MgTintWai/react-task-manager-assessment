import { useEffect, useState } from "react";
import LoadingSpinner from "./LoadingSpinner";

export default function PostList() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    // Define async function inside effect
    const fetchPosts = async () => {
      setLoading(true);
      setError("");

      try {
        const res = await fetch("https://jsonplaceholder.typicode.com/posts?_limit=10");
        if (!res.ok) throw new Error("Failed to fetch posts");
        const data = await res.json();
        setPosts(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    // Call the async function
    fetchPosts();
  }, []);

  if (loading) return <LoadingSpinner />;

  if (error)
    return (
      <div className="flex flex-col items-center justify-center min-h-screen text-center px-4">
        <h1 className="text-3xl font-bold text-red-600 mb-4">Oops!</h1>
        <p className="text-lg text-gray-700 mb-6">{error}</p>
        <button
          onClick={() => window.location.reload()} // or call fetchPosts via useRef
          className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition"
        >
          Retry
        </button>
      </div>
    );

  return (
    <ul className="space-y-2">
      {posts.map((post) => (
        <li
          key={post.id}
          className={`p-4 rounded-lg shadow ${
            post.title.length > 30 ? "bg-yellow-100" : "bg-white"
          }`}
        >
          {post.title}
        </li>
      ))}
    </ul>
  );
}
