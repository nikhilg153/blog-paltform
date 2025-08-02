"use client";
import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { usePosts } from "../../../../hooks/usePosts";
import { useRouter, useParams } from "next/navigation";
import PrivateRoute from "../../../../utils/PrivateRoute";

export default function EditPost() {
  const { posts, editPost, fetchPosts } = usePosts();
  const { id } = useParams();
  const router = useRouter();
  const { register, handleSubmit, reset } = useForm();

  useEffect(() => {
    if (posts.length === 0) fetchPosts();
    const post = posts.find((p: any) => p.id === Number(id));
    if (post) reset(post);
  }, [posts]);

  const onSubmit = async (data: any) => {
    await editPost(Number(id), data);
    router.push("/dashboard");
  };

  return (
    <PrivateRoute>
      <div className="max-w-2xl mx-auto p-6 bg-white rounded shadow">
        <h2 className="text-2xl font-bold mb-4 text-black">Edit Post</h2>
        <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-3">
          <input
            {...register("title")}
            placeholder="Title"
            className="p-2 border rounded text-black"
          />
          <textarea
            {...register("body")}
            placeholder="Edit your content..."
            rows={8}
            className="p-2 border rounded text-black"
          />
          <button className="bg-blue-500 text-white p-2 rounded cursor-pointer hover:bg-blue-600">
            Update
          </button>
        </form>
      </div>
    </PrivateRoute>
  );
}
