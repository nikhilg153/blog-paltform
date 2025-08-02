"use client";
import { useEffect } from "react";
import { usePosts } from "../../hooks/usePosts";
import Link from "next/link";
import PrivateRoute from "../../utils/PrivateRoute";

export default function Dashboard() {
  const { posts, fetchPosts, removePost } = usePosts();

  useEffect(() => {
    fetchPosts();
  }, []);

  return (
    <PrivateRoute>
      <div className="max-w-4xl mx-auto">
        <div className="flex justify-between mb-4">
          <h1 className="text-2xl font-bold">Posts</h1>
          <Link
            href="/posts/new"
            className="bg-green-500 text-white px-4 py-2 rounded"
          >
            Create Post
          </Link>
        </div>
        {posts.length === 0 ? (
          <p className="text-gray-500">No posts yet. Create your first post!</p>
        ) : (
          posts.map((post: any) => (
            <div key={post.id} className="p-4 bg-white shadow mb-3 rounded">
              <h2 className="text-xl font-semibold text-black">{post.title}</h2>
              <p className="text-gray-600">{post.body}</p>
              <div className="flex gap-2 mt-2">
                <Link
                  href={`/posts/${post.id}/edit`}
                  className="text-blue-500 hover:text-blue-700"
                >
                  Edit
                </Link>
                <button
                  onClick={() => removePost(post.id)}
                  className="text-red-500 cursor-pointer hover:text-red-700"
                >
                  Delete
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </PrivateRoute>
  );
}
