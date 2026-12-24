import { Link, useSearchParams } from "react-router-dom";
import CreatePost from "../components/CreatePost";
import { useState } from "react";
import PostCard from "../components/PostCard";
export default function Home() {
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
        <h1 className="text-3xl font-bold text-blue-600 mb-6">
          Connectly
          <Link
            to="/profile"
            className="inline-block mb-5 font-semibold text-blue-600"
          >
            My Profile
          </Link>
        </h1>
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
