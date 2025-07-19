import { useEffect, useState } from "react";
import useAuth from "../../../hooks/useAuth";
import { Link } from "react-router-dom";

const ManageStories = () => {
  const { user } = useAuth();
  const [stories, setStories] = useState([]);

  // Dummy fetch for now, replace with API call later
  useEffect(() => {
    // Replace this with actual API later
    const dummyStories = [
      {
        _id: "1",
        title: "Trip to Cox’s Bazar",
        images: [
          "https://source.unsplash.com/400x300/?beach",
          "https://source.unsplash.com/400x300/?sea",
        ],
        description: "It was an amazing trip to the longest sea beach in the world.",
      },
      {
        _id: "2",
        title: "Exploring Sundarbans",
        images: [
          "https://source.unsplash.com/400x300/?forest",
          "https://source.unsplash.com/400x300/?tiger",
        ],
        description: "Saw Royal Bengal Tigers and had a jungle cruise!",
      },
    ];
    setStories(dummyStories);
  }, []);

  const handleDelete = (id) => {
    if (confirm("Are you sure you want to delete this story?")) {
      // TODO: API call to delete
      setStories((prev) => prev.filter((story) => story._id !== id));
    }
  };

  return (
    <div className="p-5">
      <h2 className="text-2xl font-bold mb-5">Manage Your Stories</h2>
      <div className="grid md:grid-cols-2 gap-6">
        {stories.map((story) => (
          <div key={story._id} className="border rounded-lg shadow p-4 bg-white">
            <h3 className="text-xl font-semibold mb-2">{story.title}</h3>
            <div className="grid grid-cols-2 gap-2 mb-3">
              {story.images.map((img, idx) => (
                <img key={idx} src={img} alt="story" className="rounded-lg h-32 object-cover" />
              ))}
            </div>
            <p className="text-gray-700 mb-3">{story.description}</p>
            <div className="flex justify-between">
              <Link
                to={`/dashboard/edit-story/${story._id}`}
                className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
              >
                Edit
              </Link>
              <button
                onClick={() => handleDelete(story._id)}
                className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600"
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ManageStories;
