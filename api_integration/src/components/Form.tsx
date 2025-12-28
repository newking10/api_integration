import { useEffect, useState } from "react";
import { postData, updateData } from "../api/PostApi";
//define object
export type Post = {
  id: number;
  title: string;
  body: string;
};

interface FormProps {
  data: Post[];
  setData: React.Dispatch<React.SetStateAction<Post[]>>;
  updateDataApi: Partial<Post>;
  setUpdateDataApi: React.Dispatch<React.SetStateAction<Partial<Post>>>;
}

export const Form: React.FC<FormProps> = ({
  data,
  setData,
  updateDataApi,
  setUpdateDataApi,
}) => {
  const [addData, setAddData] = useState<{ title: string; body: string }>({
    title: "",
    body: "",
  });

  const isEmpty = Object.keys(updateDataApi).length === 0;

  // Populate form if editing
  useEffect(() => {
    if (!isEmpty) {
      const timer = setTimeout(() => {
        setAddData({
          title: updateDataApi.title || "",
          body: updateDataApi.body || "",
        });
      }, 0);

      return () => clearTimeout(timer);
    }
  }, [updateDataApi, isEmpty]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setAddData((prev) => ({ ...prev, [name]: value }));
  };

  const addPostData = async () => {
    const res = await postData(addData);
    if (res.status === 201) {
      setData([...data, res.data]);
      setAddData({ title: "", body: "" });
    }
  };

  const updatePostData = async () => {
    if (!updateDataApi.id) return;
    try {
      const res = await updateData(updateDataApi.id, addData);
      if (res.status === 200) {
        setData((prev) =>
          prev.map((curElem) => (curElem.id === res.data.id ? res.data : curElem))
        );
        setAddData({ title: "", body: "" });
        setUpdateDataApi({});
      }
    } catch (error) {
      console.log(error);
    }
  };

  const handleFormSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const submitter = (e.nativeEvent as SubmitEvent).submitter as HTMLButtonElement | null;
    if (!submitter) return;
    const action = submitter.value;
    if (action === "Add") addPostData();
    else if (action === "Edit") updatePostData();
  };

  return (
    <form
      onSubmit={handleFormSubmit}
      className="bg-gray-800 p-6 rounded-xl shadow-md flex flex-col gap-4 max-w-3xl mx-auto"
    >
      {/* Title Input */}
      <div className="flex flex-col">
        <label htmlFor="title" className="text-white font-semibold mb-1">
          Title
        </label>
        <input
          type="text"
          id="title"
          name="title"
          autoComplete="off"
          placeholder="Enter title"
          value={addData.title}
          onChange={handleInputChange}
          className="p-2 rounded-md border border-gray-600 bg-gray-900 text-white focus:outline-none focus:border-blue-500"
        />
      </div>

      {/* Body Input */}
      <div className="flex flex-col">
        <label htmlFor="body" className="text-white font-semibold mb-1">
          Body
        </label>
        <input
          type="text"
          id="body"
          name="body"
          autoComplete="off"
          placeholder="Enter post content"
          value={addData.body}
          onChange={handleInputChange}
          className="p-2 rounded-md border border-gray-600 bg-gray-900 text-white focus:outline-none focus:border-blue-500"
        />
      </div>

      {/* Submit Button */}
      <button
        type="submit"
        value={isEmpty ? "Add" : "Edit"}
        className="bg-blue-600 hover:bg-blue-700 text-white py-2 px-4 rounded-md font-semibold transition"
      >
        {isEmpty ? "Add" : "Edit"}
      </button>
    </form>
  );
};
