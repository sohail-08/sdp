import { useState } from "react";
import { Dialog } from "@headlessui/react";
import { Button } from "@/components/ui/button"; // Adjust as per your UI setup
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
// import axios from "axios"; // Uncomment when backend is ready

const MyAssignedTours = () => {
  const [selectedTour, setSelectedTour] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const queryClient = useQueryClient();

  // Fetch assigned tours (Replace with real query)
  const { data: tours = [], isLoading } = useQuery({
    queryKey: ["assignedTours"],
    queryFn: async () => {
      // const res = await axios.get("/api/assigned-tours");
      // return res.data;
      return [
        {
          _id: "1",
          packageName: "Sundarbans Adventure",
          touristName: "John Doe",
          tourDate: "2025-08-15",
          price: 300,
          status: "In Review", // "Pending", "In Review", "Accepted", "Rejected"
        },
        {
          _id: "2",
          packageName: "Cox's Bazar Sunset",
          touristName: "Jane Smith",
          tourDate: "2025-09-01",
          price: 400,
          status: "Pending",
        },
      ];
    },
  });

  // Mutation for rejecting
  const rejectTourMutation = useMutation({
    mutationFn: async (id) => {
      // await axios.patch(`/api/tours/reject/${id}`);
      console.log(`Rejected tour with ID: ${id}`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries(["assignedTours"]);
      setIsModalOpen(false);
    },
  });

  // Mutation for accepting
  const acceptTourMutation = useMutation({
    mutationFn: async (id) => {
      // await axios.patch(`/api/tours/accept/${id}`);
      console.log(`Accepted tour with ID: ${id}`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries(["assignedTours"]);
    },
  });

  const openRejectModal = (tour) => {
    setSelectedTour(tour);
    setIsModalOpen(true);
  };

  const confirmReject = () => {
    if (selectedTour) {
      rejectTourMutation.mutate(selectedTour._id);
    }
  };

  return (
    <div className="p-6 overflow-x-auto">
      <h2 className="text-2xl font-bold mb-4">My Assigned Tours</h2>

      {isLoading ? (
        <p>Loading tours...</p>
      ) : (
        <table className="table w-full border">
          <thead className="bg-gray-100">
            <tr>
              <th>#</th>
              <th>Package</th>
              <th>Tourist</th>
              <th>Tour Date</th>
              <th>Price</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {tours.map((tour, index) => (
              <tr key={tour._id} className="hover">
                <td>{index + 1}</td>
                <td>{tour.packageName}</td>
                <td>{tour.touristName}</td>
                <td>{tour.tourDate}</td>
                <td>${tour.price}</td>
                <td>{tour.status}</td>
                <td className="space-x-2">
                  <Button
                    disabled={tour.status !== "In Review"}
                    onClick={() => acceptTourMutation.mutate(tour._id)}
                    className="btn btn-success btn-sm"
                  >
                    Accept
                  </Button>
                  {tour.status === "In Review" && (
                    <Button
                      onClick={() => openRejectModal(tour)}
                      className="btn btn-error btn-sm"
                    >
                      Reject
                    </Button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}

      {/* Reject Confirmation Modal */}
      <Dialog open={isModalOpen} onClose={() => setIsModalOpen(false)} className="relative z-50">
        <div className="fixed inset-0 bg-black/30 backdrop-blur-sm" aria-hidden="true" />
        <div className="fixed inset-0 flex items-center justify-center p-4">
          <Dialog.Panel className="bg-white p-6 rounded-xl shadow-xl max-w-md w-full">
            <Dialog.Title className="text-xl font-bold mb-2 text-red-600">Reject Tour?</Dialog.Title>
            <Dialog.Description>
              Are you sure you want to reject the tour:{" "}
              <span className="font-semibold">{selectedTour?.packageName}</span>?
            </Dialog.Description>
            <div className="mt-4 flex justify-end space-x-2">
              <Button className="btn" onClick={() => setIsModalOpen(false)}>
                Cancel
              </Button>
              <Button className="btn btn-error" onClick={confirmReject}>
                Confirm Reject
              </Button>
            </div>
          </Dialog.Panel>
        </div>
      </Dialog>
    </div>
  );
};

export default MyAssignedTours;
