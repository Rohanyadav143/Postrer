import { useState, useEffect } from "react";
import Item from "../components/Items";
import axios from "axios";

function Home() {
  const [posts, setPosts] = useState([]);

  const deletePost = async (id) => {
    try {
      await axios.delete(`${import.meta.env.VITE_BACKEND_URL}/posts/${id}`);
      setPosts((prevPosts) => prevPosts.filter((post) => post._id !== id));
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await axios.get(
          `${import.meta.env.VITE_BACKEND_URL}/posts`,
        );
        setPosts(response.data.data);
      } catch (error) {
        console.log("Data fetch error");
      }
    };

    fetchData();
  }, []);

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Hero */}
      <div className="bg-gradient-to-r from-yellow-200 to-blue-300 py-20 text-center">
        <h1 className="text-5xl font-bold">Postrer Gallery</h1>

        <p className="mt-5 text-lg">
          Explore beautiful images uploaded by our community.
        </p>
      </div>

      <div className="mx-auto max-w-7xl px-6 py-14">
        {posts.length === 0 ? (
          <div className="flex flex-col items-center justify-center rounded-3xl bg-white py-20 shadow-lg">
            <div className="mb-6 text-7xl">📷</div>

            <h2 className="text-3xl font-bold text-gray-800">No Posts Yet</h2>

            <p className="mt-3 max-w-md text-center text-gray-500">
              It looks like there are no posts available right now. Upload your
              first image and start sharing with everyone.
            </p>

            <a
              href="/form"
              className="mt-8 rounded-xl bg-blue-600 px-8 py-3 font-semibold text-white transition hover:bg-blue-700"
            >
              Upload First Post
            </a>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {posts.map((post) => (
              <Item
                key={post._id}
                id={post._id}
                image={post.image}
                description={post.description}
                deletePost={deletePost}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default Home;
