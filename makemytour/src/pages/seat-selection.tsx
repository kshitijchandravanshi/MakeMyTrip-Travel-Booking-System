
import { useState } from "react";
import Head from "next/head";

type Seat = {
  id: string;
  type: "standard" | "premium" | "booked";
};

const seats: Seat[] = Array.from({ length: 30 }, (_, i) => ({
  id: `${Math.floor(i / 6) + 1}${String.fromCharCode(65 + (i % 6))}`,
  type: [4, 9, 14, 20, 25].includes(i)
    ? "booked"
    : [2, 3, 8, 15, 16, 21].includes(i)
    ? "premium"
    : "standard",
}));

const rooms = [
  {
    id: 1,
    name: "Standard Room",
    price: 2500,
    description: "Comfortable room with essential facilities",
    image: "https://images.unsplash.com/photo-1611892440504-42a792e24d32?w=700",
  },
  {
    id: 2,
    name: "Deluxe Room",
    price: 4000,
    description: "Spacious room with a beautiful view",
    image: "https://images.unsplash.com/photo-1590490360182-c33d57733427?w=700",
  },
  {
    id: 3,
    name: "Premium Suite",
    price: 6500,
    description: "Luxury stay with premium facilities",
    image: "https://images.unsplash.com/photo-1611892440504-42a792e24d32?w=700",
  },
];

export default function SeatSelection() {
  const [tab, setTab] = useState<"flight" | "hotel">("flight");
  const [selectedSeat, setSelectedSeat] = useState<string[]>([]);
  const [selectedRoom, setSelectedRoom] = useState<number | null>(null);
  const [saved, setSaved] = useState(false);

  const seatPrice = (id: string) =>
    seats.find((seat) => seat.id === id)?.type === "premium" ? 1200 : 700;

  const totalSeatPrice = selectedSeat.reduce(
    (total, id) => total + seatPrice(id),
    0
  );

  const room = rooms.find((item) => item.id === selectedRoom);

  const toggleSeat = (seat: Seat) => {
    if (seat.type === "booked") return;

    setSelectedSeat((previous) =>
      previous.includes(seat.id)
        ? previous.filter((id) => id !== seat.id)
        : [...previous, seat.id]
    );
    setSaved(false);
  };

  return (
    <>
      <Head>
        <title>Seat & Room Selection | Tripora</title>
        <meta
          name="description"
          content="Choose your flight seats and hotel rooms with Tripora."
        />
      </Head>

      <main className="min-h-screen bg-slate-950 px-4 py-10 text-white">
        <div className="mx-auto max-w-6xl">
          <a href="/" className="text-blue-400 hover:underline">
            ← Back to Home
          </a>

          <div className="mb-8 mt-6 text-center">
            <h1 className="text-3xl font-bold md:text-4xl">
              Seat & Room Selection
            </h1>
            <p className="mt-2 text-slate-400">
              Customize your journey with Tripora
            </p>
          </div>

          <div className="mx-auto mb-8 flex max-w-md rounded-xl bg-slate-800 p-1">
            <button
              onClick={() => setTab("flight")}
              className={`flex-1 rounded-lg px-4 py-3 font-semibold ${
                tab === "flight" ? "bg-blue-600" : "text-slate-300"
              }`}
            >
              ✈ Flight Seats
            </button>
            <button
              onClick={() => setTab("hotel")}
              className={`flex-1 rounded-lg px-4 py-3 font-semibold ${
                tab === "hotel" ? "bg-blue-600" : "text-slate-300"
              }`}
            >
              🏨 Hotel Rooms
            </button>
          </div>

          {tab === "flight" ? (
            <section className="grid gap-8 md:grid-cols-2">
              <div className="rounded-2xl bg-slate-900 p-6">
                <h2 className="mb-2 text-xl font-bold">Choose your seats</h2>
                <p className="mb-6 text-sm text-slate-400">
                  Demo flight · Select one or more available seats
                </p>

                <div className="mb-6 flex flex-wrap justify-center gap-4 text-xs">
                  <span>🟩 Available</span>
                  <span>🟦 Selected</span>
                  <span>🟨 Premium</span>
                  <span>🟥 Booked</span>
                </div>

                <div className="mx-auto max-w-sm rounded-t-[100px] border-2 border-slate-600 px-5 pb-8 pt-12">
                  <div className="mb-6 text-center text-sm text-slate-400">
                    FRONT OF AIRCRAFT
                  </div>

                  <div className="grid grid-cols-6 gap-2">
                    {seats.map((seat) => {
                      const isSelected = selectedSeat.includes(seat.id);
                      const color = isSelected
                        ? "bg-blue-500"
                        : seat.type === "booked"
                        ? "bg-red-700 cursor-not-allowed"
                        : seat.type === "premium"
                        ? "bg-yellow-600 hover:bg-yellow-500"
                        : "bg-emerald-700 hover:bg-emerald-600";

                      return (
                        <button
                          key={seat.id}
                          disabled={seat.type === "booked"}
                          onClick={() => toggleSeat(seat)}
                          title={`${seat.id} - ${
                            seat.type === "premium" ? "Premium" : seat.type
                          }`}
                          className={`rounded-lg p-2 text-xs font-bold transition ${color}`}
                        >
                          {seat.id}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <p className="mt-5 text-center text-sm text-slate-400">
                  Premium seat: ₹1,200 · Standard seat: ₹700
                </p>
              </div>

              <div className="rounded-2xl bg-slate-900 p-6">
                <h2 className="text-xl font-bold">Your Selection</h2>

                <div className="my-6 rounded-xl bg-slate-800 p-5">
                  <p className="text-sm text-slate-400">Selected seats</p>
                  <p className="mt-2 text-lg font-semibold">
                    {selectedSeat.length
                      ? selectedSeat.join(", ")
                      : "No seats selected"}
                  </p>
                  <div className="mt-5 flex justify-between border-t border-slate-700 pt-4">
                    <span>Total</span>
                    <strong className="text-xl text-emerald-400">
                      ₹{totalSeatPrice.toLocaleString("en-IN")}
                    </strong>
                  </div>
                </div>

                <button
                  disabled={selectedSeat.length === 0}
                  onClick={() => setSaved(true)}
                  className="w-full rounded-xl bg-blue-600 py-3 font-semibold hover:bg-blue-500 disabled:cursor-not-allowed disabled:opacity-40"
                >
                  Save Seat Preferences
                </button>

                {saved && (
                  <p className="mt-4 text-center text-emerald-400">
                    ✓ Seat preferences saved for this demo session!
                  </p>
                )}
              </div>
            </section>
          ) : (
            <section>
              <h2 className="mb-2 text-2xl font-bold">Choose your hotel room</h2>
              <p className="mb-6 text-slate-400">
                Select a room that suits your budget and comfort.
              </p>

              <div className="grid gap-6 md:grid-cols-3">
                {rooms.map((item) => (
                  <div
                    key={item.id}
                    className={`overflow-hidden rounded-2xl border ${
                      selectedRoom === item.id
                        ? "border-blue-500"
                        : "border-slate-700"
                    } bg-slate-900`}
                  >
                    <img
                      src={item.image}
                      alt={item.name}
                      className="h-48 w-full object-cover"
                    />

                    <div className="p-5">
                      <h3 className="text-xl font-bold">{item.name}</h3>
                      <p className="mt-2 min-h-12 text-sm text-slate-400">
                        {item.description}
                      </p>
                      <p className="my-4 text-2xl font-bold text-emerald-400">
                        ₹{item.price.toLocaleString("en-IN")}
                        <span className="text-sm font-normal text-slate-400">
                          {" "} / night
                        </span>
                      </p>

                      <button
                        onClick={() => {
                          setSelectedRoom(item.id);
                          setSaved(false);
                        }}
                        className={`w-full rounded-xl py-3 font-semibold ${
                          selectedRoom === item.id
                            ? "bg-emerald-600"
                            : "bg-blue-600 hover:bg-blue-500"
                        }`}
                      >
                        {selectedRoom === item.id
                          ? "✓ Selected"
                          : "Select Room"}
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-8 rounded-2xl bg-slate-900 p-6">
                <h3 className="text-xl font-bold">Your Room Selection</h3>
                <p className="mt-3 text-slate-300">
                  {room ? room.name : "No room selected"}
                </p>
                <p className="mt-2 text-2xl font-bold text-emerald-400">
                  ₹{room ? room.price.toLocaleString("en-IN") : "0"} / night
                </p>

                <button
                  disabled={!selectedRoom}
                  onClick={() => setSaved(true)}
                  className="mt-5 w-full rounded-xl bg-blue-600 py-3 font-semibold hover:bg-blue-500 disabled:opacity-40 md:w-auto md:px-10"
                >
                  Save Room Preferences
                </button>

                {saved && (
                  <p className="mt-4 text-emerald-400">
                    ✓ Room preference saved for this demo session!
                  </p>
                )}
              </div>
            </section>
          )}

          <p className="mt-10 text-center text-xs text-slate-500">
            Demo feature: selections are not connected to live airline or hotel
            inventory and are not actual bookings.
          </p>
        </div>
      </main>
    </>
  );
}
