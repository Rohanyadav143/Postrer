import React from "react";
import axios from "axios";
import { FaImage, FaUpload } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import { useState } from "react";

function Form() {
  const [image, setImage] = useState(null);
  const [description, setDescription] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const postData = async (e) => {
    e.preventDefault();
    try {
      setLoading(true);
      const formData = new FormData();

      formData.append("image", image);
      formData.append("description", description);

      await axios.post(`${import.meta.env.VITE_BACKEND_URL}/posts`, formData);

      navigate("/");
    } catch (error) {
      console.log("Error", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-100 flex items-center justify-center px-4 py-10">
      <div className="w-full max-w-xl rounded-3xl bg-white p-8 shadow-2xl">
        {/* Heading */}
        <div className="mb-8 text-center">
          <div className="mx-auto mb-4 flex h-20 w-20 items-center justify-center rounded-full bg-blue-100">
            <FaImage className="text-4xl text-blue-600" />
          </div>

          <h1 className="text-4xl font-bold text-gray-800">Create New Post</h1>

          <p className="mt-2 text-gray-500">
            Upload your favorite image and share it with everyone.
          </p>
        </div>

        {/* Form */}
        <form className="space-y-6" onSubmit={postData}>
          {/* Image */}
          <div>
            <label className="mb-2 block font-semibold text-gray-700">
              Select Image
            </label>

            <input
              type="file"
              onChange={(e) => setImage(e.target.files[0])}
              className="block w-full cursor-pointer rounded-xl border border-gray-300 bg-gray-50 text-sm text-gray-600
              file:mr-4 file:rounded-lg file:border-0 file:bg-blue-600 file:px-5 file:py-3
              file:font-semibold file:text-white hover:file:bg-blue-700"
            />
          </div>

          {/* Description */}
          <div>
            <label className="mb-2 block font-semibold text-gray-700">
              Description
            </label>

            <textarea
              rows="5"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Write something about your image..."
              className="w-full rounded-xl border border-gray-300 p-4 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
            />
          </div>

          <button
            disabled={loading}
            className={`flex w-full cursor-pointer items-center justify-center gap-3 rounded-xl py-4 text-lg font-semibold text-white transition ${
              loading
                ? "cursor-not-allowed bg-gray-400"
                : "bg-blue-600 hover:bg-blue-700"
            }`}
            type="submit"
          >
            {loading ? (
              <>
                <svg
                  className="h-5 w-5 animate-spin"
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                >
                  <circle
                    className="opacity-25"
                    cx="12"
                    cy="12"
                    r="10"
                    stroke="currentColor"
                    strokeWidth="4"
                  ></circle>

                  <path
                    className="opacity-75"
                    fill="currentColor"
                    d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z"
                  ></path>
                </svg>
                Uploading...
              </>
            ) : (
              <>
                <FaUpload />
                Upload Post
              </>
            )}
          </button>
        </form>
      </div>
    </div>
  );
}

export default Form;
