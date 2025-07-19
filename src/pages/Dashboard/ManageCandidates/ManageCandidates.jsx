import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
// import axios from "axios"; // Uncomment when backend is ready
import Swal from "sweetalert2";
import { FaCheckCircle, FaTimesCircle } from "react-icons/fa";

const ManageCandidates = () => {
  const queryClient = useQueryClient();

  // Fetch all applications
  const { data: candidates = [], isLoading } = useQuery({
    queryKey: ["candidates"],
    queryFn: async () => {
      // const res = await axios.get("/api/applications");
      // return res.data;

      // Mock data for frontend development
      return [
        {
          _id: "1",
          userId: "u101",
          name: "Sohail Ahmed",
          email: "sohail@example.com",
          role: "tourist",
          applicationTitle: "Passionate Tour Guide",
          reason: "I love exploring and sharing stories.",
          cvLink: "https://example.com/cv/sohail.pdf",
        },
        {
          _id: "2",
          userId: "u102",
          name: "Rafiq Khan",
          email: "rafiq@example.com",
          role: "tourist",
          applicationTitle: "Experienced in Sylhet Tours",
          reason: "I've led 50+ tours in Sylhet region.",
          cvLink: "https://example.com/cv/rafiq.pdf",
        },
      ];
    },
  });

  // Accept handler: Promote to tour-guide and delete application
  const handleAccept = async (candidate) => {
    const confirm = await Swal.fire({
      title: "Accept Candidate?",
      text: `Are you sure you want to promote ${candidate.name} to Tour Guide?`,
      icon: "question",
      showCancelButton: true,
      confirmButtonText: "Yes, Accept",
    });

    if (confirm.isConfirmed) {
      // await axios.patch(`/api/users/${candidate.userId}/role`, { role: "guide" });
      // await axios.delete(`/api/applications/${candidate._id}`);

      console.log(`Accepted: ${candidate.name}`);
      queryClient.invalidateQueries(["candidates"]);

      Swal.fire("Accepted!", `${candidate.name} is now a Tour Guide.`, "success");
    }
  };

  // Reject handler: Just delete application
  const handleReject = async (candidate) => {
    const confirm = await Swal.fire({
      title: "Reject Candidate?",
      text: `Are you sure you want to reject ${candidate.name}'s application?`,
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Yes, Reject",
    });

    if (confirm.isConfirmed) {
      // await axios.delete(`/api/applications/${candidate._id}`);

      console.log(`Rejected: ${candidate.name}`);
      queryClient.invalidateQueries(["candidates"]);

      Swal.fire("Rejected!", `${candidate.name}'s application has been removed.`, "info");
    }
  };

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-4">Manage Tour Guide Applications</h2>

      <div className="overflow-x-auto shadow-md rounded-lg border">
        {isLoading ? (
          <p className="p-4">Loading applications...</p>
        ) : (
          <table className="table w-full">
            <thead className="bg-gray-100 text-sm">
              <tr>
                <th>#</th>
                <th>Name</th>
                <th>Email</th>
                <th>Application Title</th>
                <th>Reason</th>
                <th>CV</th>
                <th>Role</th>
                <th className="text-center">Actions</th>
              </tr>
            </thead>
            <tbody>
              {candidates.length === 0 ? (
                <tr>
                  <td colSpan="8" className="text-center p-4 text-gray-500">
                    No applications found.
                  </td>
                </tr>
              ) : (
                candidates.map((candidate, idx) => (
                  <tr key={candidate._id}>
                    <td>{idx + 1}</td>
                    <td>{candidate.name}</td>
                    <td>{candidate.email}</td>
                    <td>{candidate.applicationTitle}</td>
                    <td>{candidate.reason}</td>
                    <td>
                      <a
                        href={candidate.cvLink}
                        className="text-blue-500 underline"
                        target="_blank"
                        rel="noreferrer"
                      >
                        View CV
                      </a>
                    </td>
                    <td className="capitalize">{candidate.role}</td>
                    <td className="text-center space-x-2">
                      <button
                        onClick={() => handleAccept(candidate)}
                        className="btn btn-sm btn-success tooltip"
                        data-tip="Accept"
                      >
                        <FaCheckCircle />
                      </button>
                      <button
                        onClick={() => handleReject(candidate)}
                        className="btn btn-sm btn-error tooltip"
                        data-tip="Reject"
                      >
                        <FaTimesCircle />
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
};

export default ManageCandidates;
