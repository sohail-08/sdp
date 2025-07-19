import { useForm } from "react-hook-form";
import { useState } from "react";
import { Dialog } from "@headlessui/react";
import { Button } from "@/components/ui/button"; // adjust to your button setup

const JoinAsTourGuide = () => {
  const { register, handleSubmit, reset } = useForm();
  const [isOpen, setIsOpen] = useState(false);

  const onSubmit = (data) => {
    console.log("Application Data:", data);

    // TODO: Send application to backend API here
    // Example: axios.post('/api/apply-tour-guide', data)

    setIsOpen(true);
    reset();
  };

  return (
    <div className="max-w-2xl mx-auto p-6">
      <h2 className="text-2xl font-bold mb-4 text-center">Apply to Become a Tour Guide</h2>

      <form
        onSubmit={handleSubmit(onSubmit)}
        className="space-y-4 bg-white shadow-md rounded-lg p-6"
      >
        <div>
          <label className="block font-medium">Application Title</label>
          <input
            type="text"
            {...register("title", { required: true })}
            className="w-full mt-1 input input-bordered"
            placeholder="e.g. Experienced Travel Enthusiast"
          />
        </div>

        <div>
          <label className="block font-medium">Why do you want to be a Tour Guide?</label>
          <textarea
            {...register("reason", { required: true })}
            className="w-full mt-1 textarea textarea-bordered"
            rows="4"
            placeholder="Share your passion, experience, or interest"
          ></textarea>
        </div>

        <div>
          <label className="block font-medium">CV/Portfolio Link</label>
          <input
            type="url"
            {...register("cvLink", { required: true })}
            className="w-full mt-1 input input-bordered"
            placeholder="https://your-cv-link.com"
          />
        </div>

        <div className="text-center">
          <Button type="submit" className="btn btn-primary">
            Submit Application
          </Button>
        </div>
      </form>

      {/* Success Modal */}
      <Dialog open={isOpen} onClose={() => setIsOpen(false)} className="relative z-50">
        <div className="fixed inset-0 bg-black/30 backdrop-blur-sm" aria-hidden="true" />

        <div className="fixed inset-0 flex items-center justify-center p-4">
          <Dialog.Panel className="bg-white rounded-xl max-w-md w-full p-6 shadow-lg">
            <Dialog.Title className="text-xl font-bold mb-2">
              🎉 Application Submitted!
            </Dialog.Title>
            <Dialog.Description>
              Thank you for applying. Our team will review your request and get back to you soon.
            </Dialog.Description>
            <div className="mt-4 text-right">
              <Button onClick={() => setIsOpen(false)} className="btn btn-success">
                Close
              </Button>
            </div>
          </Dialog.Panel>
        </div>
      </Dialog>
    </div>
  );
};

export default JoinAsTourGuide;
