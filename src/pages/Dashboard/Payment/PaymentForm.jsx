// src/pages/Dashboard/PaymentForm.jsx
import { CardElement, useElements, useStripe } from "@stripe/react-stripe-js";
import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import useAuth from "../../../hooks/useAuth";

const PaymentForm = () => {
  const { user } = useAuth();
  const stripe = useStripe();
  const elements = useElements();
  const { bookingId } = useParams();
  const navigate = useNavigate();

  const [booking, setBooking] = useState(null);
  const [clientSecret, setClientSecret] = useState("");
  const [processing, setProcessing] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  useEffect(() => {
    const fetchBooking = async () => {
      try {
        // TODO: Replace with your real booking API
        const dummy = {
          _id: bookingId,
          packageName: "Sundarban Adventure",
          price: 12000,
        };
        setBooking(dummy);

        const res = await fetch("https://your-server.com/create-payment-intent", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ price: dummy.price }),
        });

        const data = await res.json();
        setClientSecret(data.clientSecret);
      } catch (err) {
        console.error(err);
      }
    };

    fetchBooking();
  }, [bookingId]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!stripe || !elements || !clientSecret) return;

    setProcessing(true);
    setError("");
    setSuccess("");

    const card = elements.getElement(CardElement);
    const { error: methodErr, paymentMethod } = await stripe.createPaymentMethod({
      type: "card",
      card,
    });

    if (methodErr) {
      setError(methodErr.message);
      setProcessing(false);
      return;
    }

    const { paymentIntent, error: confirmErr } = await stripe.confirmCardPayment(clientSecret, {
      payment_method: paymentMethod.id,
    });

    if (confirmErr) {
      setError(confirmErr.message);
      setProcessing(false);
      return;
    }

    const paymentInfo = {
      bookingId,
      email: user.email,
      transactionId: paymentIntent.id,
      price: booking.price,
      date: new Date(),
      status: "In Review",
    };

    try {
      await fetch("https://your-server.com/payments", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(paymentInfo),
      });

      setSuccess("Payment successful!");
      navigate("/dashboard/my-bookings");
    } catch (err) {
      setError(err);
    } finally {
      setProcessing(false);
    }
  };

  if (!booking) return <p className="p-5">Loading booking info...</p>;

  return (
    <div className="max-w-md mx-auto p-6 shadow-md rounded bg-white mt-5">
      <h2 className="text-xl font-bold mb-4">Pay for {booking.packageName}</h2>
      <p className="mb-2">Amount: ৳{booking.price}</p>

      <form onSubmit={handleSubmit} className="space-y-4">
        <CardElement
          options={{
            style: {
              base: { fontSize: "16px", color: "#424770" },
              invalid: { color: "#9e2146" },
            },
          }}
        />

        {error && <p className="text-red-600">{error}</p>}
        {success && <p className="text-green-600">{success}</p>}

        <button
          type="submit"
          disabled={!stripe || !clientSecret || processing}
          className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
        >
          {processing ? "Processing..." : "Pay Now"}
        </button>
      </form>
    </div>
  );
};

export default PaymentForm;
