import { useDispatch, useSelector } from "react-redux";
import { RootState } from "../redux/store";
import { setPosts, addPost, updatePost, deletePost } from "../redux/postsSlice";
import axios from "axios";

export function usePosts() {
  const dispatch = useDispatch();
  const { posts } = useSelector((state: RootState) => state.posts);

  const fetchPosts = async () => {
    if (posts.length === 0) {
      // Only fetch if no posts in state
      const res = await axios.get(
        "https://jsonplaceholder.typicode.com/posts?_limit=10"
      );
      dispatch(setPosts(res.data));
    }
  };

  const createPost = async (data: any) => {
    const newPost = { id: Date.now(), ...data }; // generate unique ID
    dispatch(addPost(newPost));
  };

  const editPost = async (id: number, data: any) => {
    const updatedPost = { id, ...data };
    dispatch(updatePost(updatedPost));
  };

  const removePost = async (id: number) => {
    dispatch(deletePost(id));
  };

  return { posts, fetchPosts, createPost, editPost, removePost };
}
