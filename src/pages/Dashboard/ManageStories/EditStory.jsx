import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import useAuth from "../../../hooks/useAuth";


const EditStory = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const [story, setStory] = useState(null);
  const [newImages, setNewImages] = useState([]);
  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm();

  // Fetch story on load (replace with actual API call)
  useEffect(() => {
    const fetchStory = async () => {
      // TODO: Replace with actual fetch
      const dummyStory = {
        _id: id,
        title: "Trip to Cox’s Bazar",
        description: "It was an amazing trip to the longest sea beach.",
        images: [
          "https://source.unsplash.com/400x300/?beach",
          "https://source.unsplash.com/400x300/?sea",
        ],
      };
      setStory(dummyStory);
      setValue("title", dummyStory.title);
      setValue("description", dummyStory.description);
    };

    fetchStory();
  }, [id, setValue]);

  const handleRemoveImage = (img) => {
    // TODO: Make API call to remove image using $pull
    const confirmRemove = confirm("Remove this image?");
    if (confirmRemove) {
      setStory((prev) => ({
        ...prev,
        images: prev.images.filter((i) => i !== img),
      }));
      // Example API call:
      // await axios.put(`/api/stories/${id}/remove-image`, { image: img });
    }
  };

  const handleAddNewImages = (e) => {
    const files = Array.from(e.target.files);
    const urls = files.map((file) => URL.createObjectURL(file));
    setNewImages((prev) => [...prev, ...urls]);
  };

  const onSubmit = async (data) => {
    const updatedData = {
      title: data.title,
      description: data.description,
      newImages: newImages, // To be pushed via $push
    };

    // TODO: Make API call to update story
    // Example:
    // await axios.put(`/api/stories/${id}`, updatedData);

    alert("Story updated!");
    navigate("/dashboard/manage-stories");
  };

  if (!story) return <p className="p-5">Loading story...</p>;

  return (
    <div className="max-w-4xl mx-auto p-5">
      <h2 className="text-2xl font-bold mb-5">Edit Your Story</h2>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
        <div>
          <label className="block font-semibold mb-1">Title</label>
          <input
            {...register("title", { required: true })}
            className="w-full border p-2 rounded"
          />
          {errors.title && <p className="text-red-500 text-sm">Title is required</p>}
        </div>

        <div>
          <label className="block font-semibold mb-1">Description</label>
          <textarea
            {...register("description", { required: true })}
            className="w-full border p-2 rounded h-32"
          />
          {errors.description && (
            <p className="text-red-500 text-sm">Description is required</p>
          )}
        </div>

        <div>
          <label className="block font-semibold mb-2">Current Images</label>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {story.images.map((img, idx) => (
              <div key={idx} className="relative">
                <img src={img} alt="story" className="rounded-lg h-32 w-full object-cover" />
                <button
                  type="button"
                  onClick={() => handleRemoveImage(img)}
                  className="absolute top-2 right-2 bg-red-600 text-white text-xs px-2 py-1 rounded"
                >
                  Remove
                </button>
              </div>
            ))}
          </div>
        </div>

        <div>
          <label className="block font-semibold mb-1 mt-4">Add New Images</label>
          <input
            type="file"
            multiple
            accept="image/*"
            onChange={handleAddNewImages}
            className="border p-2 rounded w-full"
          />
          {newImages.length > 0 && (
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mt-3">
              {newImages.map((url, idx) => (
                <img
                  key={idx}
                  src={url}
                  alt="new preview"
                  className="rounded-lg h-32 w-full object-cover"
                />
              ))}
            </div>
          )}
        </div>

        <button
          type="submit"
          className="bg-blue-600 text-white px-5 py-2 rounded hover:bg-blue-700"
        >
          Save Changes
        </button>
      </form>
    </div>
  );
};

export default EditStory;
