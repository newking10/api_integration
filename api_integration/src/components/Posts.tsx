import { useEffect, useState } from "react";
import { deletePost, getPost } from "../api/PostApi";
import { Form } from "./Form";
import type { Post } from "./Form";//type only import

export const Posts: React.FC = () => {
  const [data, setData] = useState<Post[]>([]);
  const [updateDataApi, setUpdateDataApi] = useState<Partial<Post>>({});

  // Fetch posts from API

  useEffect(() => {
    const getPostData = async () => {
    try {
      const res = await getPost();
      setData(res.data);
    } catch (err) {
      console.log(err);
    }
  };
    getPostData();
  }, []);

  // Delete post
  const handleDeletePost = async (id: number) => {
    try {
      const res = await deletePost(id);
      if (res.status === 200) {
        setData((prev) => prev.filter((post) => post.id !== id));
      } else {
        console.log("Failed to delete post:", res.status);
      }
    } catch (error) {
      console.log(error);
    }
  };

  // Edit post
  const handleUpdatePost = (curElem: Post) => setUpdateDataApi(curElem);

  return (
    <div className="min-h-screen bg-gray-900 p-6">
      {/* Form Section */}
      <section className="max-w-3xl mx-auto mb-10">
        <Form
          data={data}
          setData={setData}
          updateDataApi={updateDataApi}
          setUpdateDataApi={setUpdateDataApi}
        />
      </section>

      {/* Posts Section */}
      <section className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {data.map((curElem, index) => (
          <li
            key={curElem.id}
            className="relative bg-gray-800 rounded-xl p-6 shadow-lg border border-gray-700 hover:border-blue-500 flex flex-col"
          >
            {/* Number badge */}
            <span className="absolute -top-3 -left-3 w-8 h-8 flex items-center justify-center rounded-full bg-blue-600 text-white text-sm font-bold shadow-md">
              {index + 1}
            </span>

            {/* Title */}
            <p className="text-lg font-semibold text-white mb-2">{curElem.title}</p>

            {/* Body */}
            <p className="text-gray-300 mb-4">{curElem.body}</p>

            {/* Buttons */}
            <div className="mt-auto flex gap-3">
              <button
                className="px-4 py-2 rounded-md bg-blue-600 text-white text-sm hover:bg-blue-700 transition"
                onClick={() => handleUpdatePost(curElem)}
              >
                Edit
              </button>
              <button
                className="px-4 py-2 rounded-md bg-red-600 text-white text-sm hover:bg-red-700 transition"
                onClick={() => handleDeletePost(curElem.id)}
              >
                Delete
              </button>
            </div>
          </li>
        ))}
      </section>
    </div>
  );
};
