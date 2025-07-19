import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import useAuth from "../../../hooks/useAuth";

const MyBookings = () => {
  const { user } = useAuth();
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Fetch user's bookings from the server
    const fetchBookings = async () => {
      try {
        // TODO: Replace with real API call
        const dummyData = [
          {
            _id: "booking1",
            packageName: "Sundarban Adventure",
            guideName: "Rahim Uddin",
            tourDate: "2025-08-12",
            price: 12000,
            status: "Pending",
          },
          {
            _id: "booking2",
            packageName: "Cox's Bazar Beach Tour",
            guideName: "Karim Hossain",
            tourDate: "2025-09-05",
            price: 9500,
            status: "Accepted",
          },
        ];
        setBookings(dummyData);
        setLoading(false);
      } catch (error) {
        console.error("Error fetching bookings:", error);
      }
    };

    if (user?.email) {
      fetchBookings();
    }
  }, [user]);

  const handleCancel = async (bookingId) => {
    const confirmCancel = confirm("Are you sure you want to cancel this booking?");
    if (!confirmCancel) return;

    try {
      // TODO: Replace with DELETE API
      setBookings(prev => prev.filter(b => b._id !== bookingId));
      alert("Booking cancelled.");
    } catch (error) {
      console.error("Cancel error:", error);
    }
  };

  if (loading) return <p className="p-5">Loading bookings...</p>;

  return (
    <div className="p-5">
      <h2 className="text-2xl font-bold mb-5">My Bookings</h2>

      {bookings.length === 0 ? (
        <p>No bookings yet.</p>
      ) : (
        <div className="overflow-x-auto">
          <table className="table w-full border">
            <thead className="bg-gray-100">
              <tr>
                <th>#</th>
                <th>Package</th>
                <th>Guide</th>
                <th>Date</th>
                <th>Price (৳)</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {bookings.map((booking, idx) => (
                <tr key={booking._id} className="border-t">
                  <td>{idx + 1}</td>
                  <td>{booking.packageName}</td>
                  <td>{booking.guideName}</td>
                  <td>{booking.tourDate}</td>
                  <td>{booking.price}</td>
                  <td>
                    <span
                      className={`px-2 py-1 text-sm rounded ${
                        booking.status === "Accepted"
                          ? "bg-green-100 text-green-600"
                          : booking.status === "Rejected"
                          ? "bg-red-100 text-red-600"
                          : "bg-yellow-100 text-yellow-600"
                      }`}
                    >
                      {booking.status}
                    </span>
                  </td>
                  <td className="space-x-2">
                    {booking.status === "Pending" && (
                      <>
                        <Link
                          to={`/dashboard/payment/${booking._id}`}
                          className="bg-blue-600 text-white px-3 py-1 rounded hover:bg-blue-700"
                        >
                          Pay
                        </Link>
                        <button
                          onClick={() => handleCancel(booking._id)}
                          className="bg-red-600 text-white px-3 py-1 rounded hover:bg-red-700"
                        >
                          Cancel
                        </button>
                      </>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default MyBookings;
