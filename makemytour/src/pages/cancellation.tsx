
import { useState } from "react";
import Head from "next/head";
import Link from "next/link";

export default function Cancellation() {
  const [bookingId, setBookingId] = useState("");
  const [reason, setReason] = useState("Change of plans");
  const [cancelled, setCancelled] = useState(false);
  const [confirmed, setConfirmed] = useState(false);

  const bookingAmount = 5000;
  const refundPercentage = 50;
  const refundAmount = (bookingAmount * refundPercentage) / 100;

  function handleCancellation() {
    if (!bookingId.trim()) {
      alert("Please enter your Booking ID.");
      return;
    }

    setConfirmed(true);
    setCancelled(false);
  }

  return (
    <>
      <Head>
        <title>Cancellation & Refund | Tripora</title>
        <meta
          name="description"
          content="Manage your Tripora booking cancellation and refund."
        />
      </Head>

      <main className="min-h-screen bg-gray-100 px-4 py-10 text-gray-800">
        <div className="mx-auto max-w-3xl">
          <Link
            href="/"
            className="mb-6 inline-block text-blue-600 hover:underline"
          >
            ← Back to Tripora
          </Link>

          <div className="mb-8 text-center">
            <h1 className="text-3xl font-bold">Cancellation & Refund</h1>
            <p className="mt-2 text-gray-600">
              Manage your booking cancellation easily.
            </p>
          </div>

          <section className="rounded-2xl bg-white p-6 shadow-sm">
            <h2 className="mb-5 text-xl font-semibold">Booking Details</h2>

            <label className="mb-2 block font-medium">Booking ID</label>
            <input
              value={bookingId}
              onChange={(e) => setBookingId(e.target.value)}
              placeholder="Example: TRI12345"
              className="mb-5 w-full rounded-lg border border-gray-300 p-3 outline-none focus:border-blue-500"
            />

            <label className="mb-2 block font-medium">
              Reason for cancellation
            </label>
            <select
              value={reason}
              onChange={(e) => setReason(e.target.value)}
              className="mb-5 w-full rounded-lg border border-gray-300 bg-white p-3"
            >
              <option>Change of plans</option>
              <option>Flight cancelled</option>
              <option>Hotel issue</option>
              <option>Incorrect booking details</option>
              <option>Other</option>
            </select>

            <div className="mb-6 rounded-xl bg-blue-50 p-4">
              <h3 className="font-semibold">Demo Refund Policy</h3>
              <p className="mt-2 text-sm">
                This demo uses a sample booking amount of ₹5,000.
                The assumed refund is 50%, or ₹2,500.
              </p>
              <p className="mt-2 text-sm text-gray-600">
                Actual refunds depend on the booking and its cancellation
                policy. This demo does not process real payments.
              </p>
            </div>

            {!confirmed && (
              <button
                onClick={handleCancellation}
                className="w-full rounded-lg bg-red-600 px-5 py-3 font-semibold text-white hover:bg-red-700"
              >
                Request Cancellation
              </button>
            )}

            {confirmed && !cancelled && (
              <div className="rounded-xl border border-orange-200 bg-orange-50 p-5">
                <h3 className="text-lg font-bold">Confirm Cancellation?</h3>
                <p className="mt-2 text-sm">
                  Booking: {bookingId}
                </p>
                <p className="text-sm">Reason: {reason}</p>
                <p className="mt-3">
                  Estimated demo refund: <strong>₹{refundAmount}</strong>
                </p>

                <div className="mt-5 flex flex-wrap gap-3">
                  <button
                    onClick={() => {
                      setCancelled(true);
                      setConfirmed(false);
                    }}
                    className="rounded-lg bg-red-600 px-5 py-3 font-semibold text-white"
                  >
                    Confirm Cancellation
                  </button>

                  <button
                    onClick={() => setConfirmed(false)}
                    className="rounded-lg border border-gray-300 px-5 py-3"
                  >
                    Go Back
                  </button>
                </div>
              </div>
            )}

            {cancelled && (
              <div className="mt-4 rounded-xl border border-green-200 bg-green-50 p-5">
                <h3 className="text-xl font-bold text-green-700">
                  Cancellation Requested!
                </h3>
                <p className="mt-2">Booking ID: {bookingId}</p>
                <p>Refund estimate: ₹{refundAmount}</p>

                <div className="mt-5 space-y-3">
                  {[
                    "Cancellation Requested",
                    "Refund Processing",
                    "Refund Completed",
                  ].map((step, index) => (
                    <div key={step} className="flex items-center gap-3">
                      <span className="flex h-8 w-8 items-center justify-center rounded-full bg-green-600 font-bold text-white">
                        {index + 1}
                      </span>
                      <span>{step}</span>
                      {index === 0 && (
                        <span className="ml-auto text-sm font-semibold text-green-700">
                          Current
                        </span>
                      )}
                    </div>
                  ))}
                </div>

                <p className="mt-4 text-sm text-gray-600">
                  Demo only: the timeline is illustrative. No actual booking
                  is cancelled and no refund is initiated.
                </p>

                <button
                  onClick={() => {
                    setBookingId("");
                    setReason("Change of plans");
                    setCancelled(false);
                    setConfirmed(false);
                  }}
                  className="mt-5 rounded-lg bg-blue-600 px-5 py-3 font-semibold text-white"
                >
                  Test Another Booking
                </button>
              </div>
            )}
          </section>
        </div>
      </main>
    </>
  );
}
