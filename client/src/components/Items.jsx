import axios from "axios";
import { FaTrash } from "react-icons/fa";

function Item({ id, image, description, deletePost }) {
  return (
    <div className="group overflow-hidden rounded-3xl bg-white shadow-lg transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl">
      {/* Image */}
      <div className="relative overflow-hidden">
        <img
          src={image}
          alt="Post"
          className="h-80 w-full object-cover transition duration-500 group-hover:scale-110"
        />

        {/* Delete Button */}
        <button
          onClick={() => deletePost(id)}
          className="absolute right-4 top-4 rounded-full bg-red-500 p-3 text-white shadow-lg transition cursor-pointer hover:bg-red-600"
        >
          <FaTrash />
        </button>
      </div>

      <div className="space-y-4 p-6">
        <div className="flex items-center justify-between">
          <span className="rounded-full bg-blue-100 px-3 py-1 text-sm font-semibold text-blue-600">
            📷 Image
          </span>

          <span className="text-sm text-gray-400">Just Now</span>
        </div>

        <p className="text-lg leading-8 text-gray-700">{description}</p>

        <button className="w-full rounded-xl bg-blue-600 py-3 font-semibold text-white transition hover:bg-blue-700">
          View Image
        </button>
      </div>
    </div>
  );
}

export default Item;
