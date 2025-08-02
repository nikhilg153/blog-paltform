"use client";
import { usePosts } from "../../../hooks/usePosts";
import { useForm } from "react-hook-form";
import { useRouter } from "next/navigation";
import PrivateRoute from "../../../utils/PrivateRoute";

export default function CreatePost() {
  const { createPost } = usePosts();
  const { register, handleSubmit } = useForm();
  const router = useRouter();

  const onSubmit = async (data: any) => {
    await createPost(data);
    router.push("/dashboard");
  };

  return (
    <PrivateRoute>
      <div className="max-w-2xl mx-auto p-6 bg-white rounded shadow">
        <h2 className="text-2xl font-bold mb-4 text-black">Create Post</h2>
        <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-3">
          <input
            {...register("title")}
            placeholder="Title"
            className="p-2 border rounded text-black"
          />
          <textarea
            {...register("body")}
            placeholder="Write your content here..."
            rows={8}
            className="p-2 border rounded text-black"
          />
          <button className="bg-green-500 text-white p-2 rounded cursor-pointer hover:bg-green-600">
            Save
          </button>
        </form>
      </div>
    </PrivateRoute>
  );
}
