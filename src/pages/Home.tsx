import { Link, useSearchParams, useNavigate } from "react-router-dom";
import { api, clearAuthToken } from "../api";
import CreatePost from "../components/CreatePost";
import { useState, useEffect } from "react";
import PostCard from "../components/PostCard";
interface ApiPost {
  _id: string;
  body?: string;
  createdAt: string;
  commentsCount: string;
  likesCount: string;
  image?: string;
  user: {
    _id: string;
    name: string;
    userName: string;
    photo?: string;
  };
}
interface Post {
  id: string;
  name: string;
  body: string;
  createdAt: string;
  image?: string;
}
export default function Home() {
  const navigate = useNavigate();
  function handleLogout() {
    clearAuthToken();
    navigate("/login", { replace: true });
  }
  const [searchParams, setSearchParams] = useSearchParams();
  const postId = searchParams.get("post");
  const [posts, setPosts] = useState<Post[]>([]);
  const [refreshKey, setRefreshKey] = useState(0);
  useEffect(() => {
    async function getPosts() {
      try {
        const response = await api.get("/posts");
        const apiPosts: ApiPost[] = response.data.data.posts;

        const formattedPosts: Post[] = apiPosts.map((post) => ({
          id: post._id,
          name: post.user?.name ?? "Unknown User",
          body: post.body ?? "",
          image: post.image,
          createdAt: new Date(post.createdAt).toLocaleString(),
        }));

        setPosts(formattedPosts);
      } catch {
        console.log("Failed to load posts");
      }
    }

    getPosts();
  }, [refreshKey]);
  async function addPost(formData: FormData) {
    const response = await api.post("/posts", formData);

    if (response.data.success === false) {
      throw new Error("Failed to create post");
    }

    setRefreshKey((prev) => prev + 1);
  }
  async function deletePost(id: string) {
    const confirmed = window.confirm(
      "Are you sure you want to delete this post?",
    );

    if (!confirmed) return;

    try {
      const response = await api.delete("/posts/" + id);

      if (response.data?.success === false) {
        throw new Error("Failed to delete post");
      }

      setPosts((prevPosts) => prevPosts.filter((post) => post.id !== id));

      setSearchParams({});
    } catch {
      alert("Failed to delete post");
    }
  }
  async function editPost(id: string, newBody: string) {
    const formData = new FormData();

    formData.append("body", newBody);

    const response = await api.put("/posts/" + id, formData);

    if (response.data.success === false) {
      throw new Error("Failed to update post");
    }

    setRefreshKey((prev) => prev + 1);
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
              image={post.image}
              createdAt={post.createdAt}
              onDelete={() => deletePost(post.id)}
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
