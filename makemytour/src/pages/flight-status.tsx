
import { useEffect, useState } from "react";

type Flight = {
  id: number;
  flightNo: string;
  from: string;
  to: string;
  departure: string;
  arrival: string;
  status: string;
  reason: string;
};

export default function FlightStatus() {
  const [flights, setFlights] = useState<Flight[]>([]);
  const [alerts, setAlerts] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [permission, setPermission] = useState("default");

  useEffect(() => {
    if ("Notification" in window) {
      setPermission(Notification.permission);
    }

    fetch("http://localhost:8080/api/flights")
      .then((res) => {
        if (!res.ok) throw new Error("Failed to load flights");
        return res.json();
      })
      .then((data: Flight[]) => setFlights(data))
      .catch(() => {
        setError("Flights load nahi zale. Backend port 8080 check kara.");
      })
      .finally(() => setLoading(false));
  }, []);

  async function enableBrowserNotifications() {
    if (!("Notification" in window)) {
      alert("Your browser does not support notifications.");
      return;
    }

    try {
      const result = await Notification.requestPermission();
      setPermission(result);

      if (result === "granted") {
        new Notification("Tripora Flight Alerts", {
          body: "Browser notifications enabled successfully!",
        });
      } else {
        alert("Browser settings madhun notifications allow kara.");
      }
    } catch {
      alert("Notifications enable karta aale nahi.");
    }
  }

  function simulateUpdate(id: number) {
    const flight = flights.find((item) => item.id === id);
    if (!flight) return;

    const updatedStatus =
      flight.status === "On Time" ? "Delayed by 1h" : "On Time";

    const updatedReason =
      updatedStatus === "Delayed by 1h"
        ? "Simulated operational delay"
        : "Schedule updated in demo";

    setFlights((previous) =>
      previous.map((item) =>
        item.id === id
          ? { ...item, status: updatedStatus, reason: updatedReason }
          : item
      )
    );

    const message = `${flight.flightNo}: ${updatedStatus}`;
    setAlerts((previous) => [message, ...previous]);

    if (
      "Notification" in window &&
      Notification.permission === "granted"
    ) {
      new Notification(`Flight ${flight.flightNo} Update`, {
        body: `${updatedStatus}. ${updatedReason}`,
      });
    }
  }

  function getStatusColor(status: string) {
    if (status === "On Time") return "#15803d";
    if (status === "Boarding") return "#1d4ed8";
    return "#b91c1c";
  }

  return (
    <main
      style={{
        maxWidth: 1100,
        margin: "35px auto",
        padding: 20,
        fontFamily: "Arial, sans-serif",
        color: "#172033",
      }}
    >
      <header
        style={{
          background: "#102b55",
          color: "white",
          padding: 28,
          borderRadius: 16,
          marginBottom: 25,
        }}
      >
        <p style={{ color: "#b9d8ff" }}>TRIPORA · FLIGHT DASHBOARD</p>
        <h1>✈️ Live Flight Status</h1>
        <p>Track flights, delays and schedule updates.</p>
        <button
          type="button"
          onClick={enableBrowserNotifications}
          style={{
            background: "#15803d",
            color: "white",
            padding: "11px 16px",
            border: 0,
            borderRadius: 8,
            cursor: "pointer",
          }}
        >
          {permission === "granted"
            ? "Browser Notifications Enabled ✓"
            : "Enable Browser Notifications"}
        </button>
      </header>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(150px, 1fr))",
          gap: 15,
          marginBottom: 25,
        }}
      >
        {[
          ["Total Flights", flights.length],
          ["On Time", flights.filter((f) => f.status === "On Time").length],
          ["Delayed", flights.filter((f) => f.status === "Delayed by 1h").length],
          ["Boarding", flights.filter((f) => f.status === "Boarding").length],
        ].map(([label, count]) => (
          <div key={label} style={summaryStyle}>
            <p>{label}</p>
            <h2>{count}</h2>
          </div>
        ))}
      </div>

      {loading && <p>Loading flights...</p>}
      {error && <p style={{ color: "#b91c1c" }}>{error}</p>}

      {!loading && !error && flights.length === 0 && (
        <p>No flights found.</p>
      )}

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(270px, 1fr))",
          gap: 18,
        }}
      >
        {!loading &&
          !error &&
          flights.map((flight) => (
            <section key={flight.id} style={flightStyle}>
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  gap: 10,
                  flexWrap: "wrap",
                }}
              >
                <h2>{flight.flightNo}</h2>
                <span
                  style={{
                    background: getStatusColor(flight.status),
                    color: "white",
                    padding: "7px 11px",
                    borderRadius: 20,
                    fontSize: 12,
                    fontWeight: "bold",
                  }}
                >
                  {flight.status}
                </span>
              </div>

              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  gap: 8,
                  margin: "20px 0",
                }}
              >
                <div>
                  <h3>{flight.from}</h3>
                  <small>Departure</small>
                </div>
                <span style={{ fontSize: 22 }}>✈️ →</span>
                <div style={{ textAlign: "right" }}>
                  <h3>{flight.to}</h3>
                  <small>Arrival</small>
                </div>
              </div>

              <hr style={{ border: 0, borderTop: "1px solid #e5e7eb" }} />
              <p><strong>Departure:</strong> {flight.departure}</p>
              <p><strong>Estimated arrival:</strong> {flight.arrival}</p>

              <div
                style={{
                  background: "#f1f5f9",
                  padding: 12,
                  borderRadius: 9,
                  margin: "15px 0",
                }}
              >
                <strong>Update details</strong>
                <p>{flight.reason}</p>
              </div>

              <button
                type="button"
                onClick={() => simulateUpdate(flight.id)}
                style={{
                  width: "100%",
                  background: "#2563eb",
                  color: "white",
                  padding: 13,
                  border: 0,
                  borderRadius: 9,
                  cursor: "pointer",
                  fontSize: 15,
                  fontWeight: "bold",
                }}
              >
                Simulate Flight Update
              </button>
            </section>
          ))}
      </div>

      <section
        style={{
          marginTop: 30,
          border: "1px solid #dce3ed",
          borderRadius: 15,
          padding: 22,
          background: "white",
        }}
      >
        <h2>🔔 Flight Notifications</h2>

        {alerts.length === 0 ? (
          <p>No new alerts. Click a flight update button to test.</p>
        ) : (
          alerts.map((alert, index) => (
            <p
              key={`${alert}-${index}`}
              style={{
                background: "#eff6ff",
                padding: 12,
                borderRadius: 8,
                borderLeft: "4px solid #2563eb",
              }}
            >
              🔔 {alert}
            </p>
          ))
        )}
      </section>

      <p style={{ textAlign: "center", color: "#64748b", marginTop: 25 }}>
        Demo flight data · Status updates are simulated
      </p>
    </main>
  );
}

const summaryStyle = {
  background: "#f1f5f9",
  padding: 18,
  borderRadius: 12,
  border: "1px solid #e2e8f0",
};

const flightStyle = {
  border: "1px solid #dce3ed",
  borderRadius: 16,
  padding: 22,
  background: "white",
  boxShadow: "0 5px 18px rgba(20,40,80,0.07)",
};
