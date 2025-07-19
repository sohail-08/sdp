import { useForm } from "react-hook-form";
import { useMutation, useQueryClient } from "@tanstack/react-query";
// import axios from "axios"; // Uncomment when backend is ready
import { toast } from "react-hot-toast";

const AddPackage = () => {
  const { register, handleSubmit, reset } = useForm();
  const queryClient = useQueryClient();

  const addPackageMutation = useMutation({
    mutationFn: async (newPackage) => {
      // const res = await axios.post("/api/packages", newPackage);
      // return res.data;
      console.log("Saving package to backend:", newPackage);
    },
    onSuccess: () => {
      toast.success("Package added successfully!");
      queryClient.invalidateQueries(["packages"]);
      reset();
    },
    onError: () => {
      toast.error("Failed to add package.");
    },
  });

  const onSubmit = (data) => {
    const packageData = {
      title: data.title,
      description: data.description,
      location: data.location,
      duration: data.duration,
      price: parseFloat(data.price),
      image: data.image,
      guideInfo: data.guideInfo,
      itinerary: data.itinerary,
      category: data.category,
      rating: 0,
      reviews: [],
      createdAt: new Date().toISOString(),
    };

    addPackageMutation.mutate(packageData);
  };

  return (
    <div className="max-w-3xl mx-auto p-6 bg-white rounded-xl shadow-md mt-6">
      <h2 className="text-2xl font-bold mb-4">Add New Tour Package</h2>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <div>
          <label className="font-semibold">Package Title</label>
          <input
            {...register("title", { required: true })}
            className="input input-bordered w-full"
            placeholder="Example: Cox's Bazar Sea Tour"
          />
        </div>

        <div>
          <label className="font-semibold">Short Description</label>
          <textarea
            {...register("description", { required: true })}
            className="textarea textarea-bordered w-full"
            placeholder="Write a short description..."
          ></textarea>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="font-semibold">Location</label>
            <input
              {...register("location", { required: true })}
              className="input input-bordered w-full"
              placeholder="e.g., Bandarban"
            />
          </div>

          <div>
            <label className="font-semibold">Duration (in days)</label>
            <input
              type="number"
              {...register("duration", { required: true })}
              className="input input-bordered w-full"
              placeholder="e.g., 5"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="font-semibold">Price (USD)</label>
            <input
              type="number"
              step="0.01"
              {...register("price", { required: true })}
              className="input input-bordered w-full"
              placeholder="e.g., 350"
            />
          </div>

          <div>
            <label className="font-semibold">Category</label>
            <select
              {...register("category", { required: true })}
              className="select select-bordered w-full"
            >
              <option value="Adventure">Adventure</option>
              <option value="Beach">Beach</option>
              <option value="Cultural">Cultural</option>
              <option value="Mountain">Mountain</option>
              <option value="Historical">Historical</option>
              <option value="Wildlife">Wildlife</option>
            </select>
          </div>
        </div>

        <div>
          <label className="font-semibold">Image URL</label>
          <input
            {...register("image", { required: true })}
            className="input input-bordered w-full"
            placeholder="https://example.com/photo.jpg"
          />
        </div>

        <div>
          <label className="font-semibold">Tour Guide Info</label>
          <textarea
            {...register("guideInfo")}
            className="textarea textarea-bordered w-full"
            placeholder="Details about guide..."
          ></textarea>
        </div>

        <div>
          <label className="font-semibold">Itinerary</label>
          <textarea
            {...register("itinerary")}
            className="textarea textarea-bordered w-full"
            placeholder="Day 1: Arrival, Day 2: Sightseeing, ..."
          ></textarea>
        </div>

        <button
          type="submit"
          className="btn btn-primary w-full mt-2"
          disabled={addPackageMutation.isLoading}
        >
          {addPackageMutation.isLoading ? "Submitting..." : "Add Package"}
        </button>
      </form>
    </div>
  );
};

export default AddPackage;
