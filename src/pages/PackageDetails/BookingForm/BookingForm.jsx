import { useForm, Controller } from "react-hook-form";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";

const BookingForm = ({ packageName, user, guides }) => {
  const {
    register,
    handleSubmit,
    control,
    formState: { errors },
  } = useForm({
    defaultValues: {
      packageName: packageName || "",
      touristName: user?.name || "",
      touristEmail: user?.email || "",
      touristImage: user?.photoURL || "",
      price: "",
      tourDate: new Date(),
      tourGuide: "",
    },
  });

  const onSubmit = (data) => {
    console.log("Booking Data:", data);
    // TODO: Implement booking submission logic here
    alert("Booking submitted!");
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6 max-w-md mx-auto bg-white p-6 rounded-lg shadow-md">
      {/* Package Name (read-only) */}
      <div>
        <label className="block font-semibold mb-1">Name of the Package</label>
        <input
          type="text"
          {...register("packageName")}
          className="input input-bordered w-full bg-gray-100 cursor-not-allowed"
          readOnly
        />
      </div>

      {/* Tourist Name (read-only) */}
      <div>
        <label className="block font-semibold mb-1">Tourist Name</label>
        <input
          type="text"
          {...register("touristName")}
          className="input input-bordered w-full bg-gray-100 cursor-not-allowed"
          readOnly
        />
      </div>

      {/* Tourist Email (read-only) */}
      <div>
        <label className="block font-semibold mb-1">Tourist Email</label>
        <input
          type="email"
          {...register("touristEmail")}
          className="input input-bordered w-full bg-gray-100 cursor-not-allowed"
          readOnly
        />
      </div>

      {/* Tourist Image URL (read-only) */}
      <div>
        <label className="block font-semibold mb-1">Tourist Image URL</label>
        <input
          type="text"
          {...register("touristImage")}
          className="input input-bordered w-full bg-gray-100 cursor-not-allowed"
          readOnly
        />
      </div>

      {/* Price */}
      <div>
        <label className="block font-semibold mb-1">Price</label>
        <input
          type="number"
          {...register("price", { required: "Price is required", min: 0 })}
          placeholder="Enter price"
          className={`input input-bordered w-full ${errors.price ? "border-error" : ""}`}
        />
        {errors.price && <p className="text-error mt-1 text-sm">{errors.price.message}</p>}
      </div>

      {/* Tour Date */}
      <div>
        <label className="block font-semibold mb-1">Tour Date</label>
        <Controller
          control={control}
          name="tourDate"
          rules={{ required: "Tour date is required" }}
          render={({ field }) => (
            <DatePicker
              className={`input input-bordered w-full ${errors.tourDate ? "border-error" : ""}`}
              placeholderText="Select a date"
              selected={field.value}
              onChange={field.onChange}
              minDate={new Date()}
              dateFormat="MMMM d, yyyy"
            />
          )}
        />
        {errors.tourDate && <p className="text-error mt-1 text-sm">{errors.tourDate.message}</p>}
      </div>

      {/* Tour Guide Dropdown */}
      <div>
        <label className="block font-semibold mb-1">Tour Guide Name</label>
        <select
          {...register("tourGuide", { required: "Please select a tour guide" })}
          className={`select select-bordered w-full ${errors.tourGuide ? "border-error" : ""}`}
          defaultValue=""
        >
          <option value="" disabled>
            Select a tour guide
          </option>
          {guides.map((guide) => (
            <option key={guide.id} value={guide.name}>
              {guide.name}
            </option>
          ))}
        </select>
        {errors.tourGuide && <p className="text-error mt-1 text-sm">{errors.tourGuide.message}</p>}
      </div>

      <button
        type="submit"
        className="btn btn-primary w-full text-lg font-semibold"
      >
        Book Now
      </button>
    </form>
  );
};

export default BookingForm;
