import { Link, useSearchParams, useNavigate } from "react-router-dom";
import { clearAuthToken } from "../api";
import CreatePost from "../components/CreatePost";
import { useState } from "react";
import PostCard from "../components/PostCard";
export default function Home() {
  const navigate = useNavigate();
  function handleLogout() {
    clearAuthToken();
    navigate("/login", { replace: true });
  }
  const [searchParams, setSearchParams] = useSearchParams();
  const postId = searchParams.get("post");
  const [posts, setPosts] = useState([
    {
      id: "1",
      name: "Moaz Amer",
      body: "Welcome to my first post on Connectly!",
      createdAt: "2 hours ago",
    },
    {
      id: "2",
      name: "Ahmed Ali",
      body: "Learning React and TypeScript today!",
      createdAt: "5 hours ago",
    },
  ]);
  function addPost(body: string) {
    const newPost = {
      id: crypto.randomUUID(),
      name: "Moaz Amer",
      body: body,
      createdAt: "Just now",
    };

    setPosts((prevPosts) => [newPost, ...prevPosts]);
  }
  function deletePost(id: string) {
    setPosts((prevPosts) => prevPosts.filter((post) => post.id !== id));
  }
  function editPost(id: string, newBody: string) {
    setPosts((prevPosts) =>
      prevPosts.map((post) =>
        post.id === id ? { ...post, body: newBody } : post,
      ),
    );
  }
  return (
    <main className="min-h-screen bg-gray-100 py-8 px-4">
      <div className="max-w-2xl mx-auto">
        <header className="flex flex-wrap items-center justify-between gap-4 bg-white rounded-2xl shadow-sm p-5 mb-6">
          <h1 className="text-3xl font-bold text-blue-600">Connectly</h1>

          <div className="flex items-center gap-4">
            <Link
              to="/profile"
              className="font-semibold text-blue-600 hover:underline"
            >
              My Profile
            </Link>

            <button
              type="button"
              onClick={handleLogout}
              className="bg-red-500 text-white px-4 py-2 rounded-xl hover:bg-red-600 transition cursor-pointer"
            >
              Logout
            </button>
          </div>
        </header>
        {!postId ? (
          <CreatePost onAddPost={addPost} />
        ) : (
          <button
            className="mb-5 text-blue-600 font-bold cursor-pointer"
            onClick={() => setSearchParams({})}
          >
            ← Back to Home
          </button>
        )}

        {posts.map((post) => (
          <div key={post.id} hidden={postId !== null && post.id !== postId}>
            <PostCard
              name={post.name}
              body={post.body}
              createdAt={post.createdAt}
              onDelete={() => {
                deletePost(post.id);
                setSearchParams({});
              }}
              onEdit={(newBody) => editPost(post.id, newBody)}
              onView={() => setSearchParams({ post: post.id })}
              isDetails={postId === post.id}
            />
          </div>
        ))}
      </div>
    </main>
  );
}
