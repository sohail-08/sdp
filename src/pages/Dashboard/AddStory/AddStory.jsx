import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import useAuth from "../../../hooks/useAuth";
import { useState } from "react";
import toast from "react-hot-toast";

const AddStory = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [selectedImages, setSelectedImages] = useState([]);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors }
  } = useForm();

  const onImageChange = (e) => {
    const files = Array.from(e.target.files);
    setSelectedImages(files);
  };

  const onSubmit = (data) => {
    const formData = new FormData();
    formData.append("title", data.title);
    formData.append("text", data.text);
    formData.append("authorName", user?.displayName || "Anonymous");
    formData.append("authorEmail", user?.email);
    formData.append("authorPhoto", user?.photoURL || "");
    formData.append("date", new Date().toISOString());

    selectedImages.forEach((image) => {
      formData.append("images", image);
    });

    // For now, just log and mock success
    console.log("Story data:", {
      title: data.title,
      text: data.text,
      images: selectedImages
    });

    toast.success("Story added successfully!");
    reset();
    setSelectedImages([]);
    navigate("/dashboard/manage-stories");
  };

  return (
    <div className="max-w-4xl mx-auto p-6">
      <h2 className="text-2xl font-bold mb-6 text-center">Add Your Travel Story</h2>

      <form
        onSubmit={handleSubmit(onSubmit)}
        className="bg-white shadow-md p-6 rounded-lg space-y-4"
      >
        {/* Title */}
        <div>
          <label className="font-semibold block mb-1">Story Title</label>
          <input
            type="text"
            {...register("title", { required: true })}
            placeholder="Enter a title for your story"
            className="w-full border px-4 py-2 rounded"
          />
          {errors.title && <p className="text-red-500 text-sm">Title is required</p>}
        </div>

        {/* Text */}
        <div>
          <label className="font-semibold block mb-1">Story Text</label>
          <textarea
            {...register("text", { required: true })}
            rows={5}
            placeholder="Write your experience here..."
            className="w-full border px-4 py-2 rounded"
          ></textarea>
          {errors.text && <p className="text-red-500 text-sm">Text is required</p>}
        </div>

        {/* Image Upload */}
        <div>
          <label className="font-semibold block mb-1">Upload Images</label>
          <input
            type="file"
            accept="image/*"
            multiple
            {...register("images", { required: true })}
            onChange={onImageChange}
            className="w-full border px-2 py-2 rounded"
          />
          {errors.images && (
            <p className="text-red-500 text-sm">Please upload at least one image</p>
          )}
        </div>

        {/* Image Preview */}
        {selectedImages.length > 0 && (
          <div className="flex gap-3 flex-wrap mt-2">
            {selectedImages.map((img, idx) => (
              <img
                key={idx}
                src={URL.createObjectURL(img)}
                alt={`preview-${idx}`}
                className="w-24 h-24 object-cover rounded shadow"
              />
            ))}
          </div>
        )}

        {/* Submit */}
        <button
          type="submit"
          className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700"
        >
          Submit Story
        </button>
      </form>
    </div>
  );
};

export default AddStory;
