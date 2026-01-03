import PostList from "../components/posts/PostList"

export default function Posts() {
  return (
    <div className="min-h-screen bg-gray-50 p-4">
      <div className="mx-auto max-w-2xl">
        <h1 className="text-2xl font-bold mb-4 text-center">
          Latest Posts
        </h1>
        <PostList />
      </div>
    </div>
  );
}
