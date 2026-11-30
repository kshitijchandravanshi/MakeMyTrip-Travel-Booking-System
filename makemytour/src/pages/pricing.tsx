
import { useState } from "react";
import Link from "next/link";

type PriceRecord = {
  time: string;
  price: number;
};

export default function Pricing() {
  const [basePrice] = useState(5000);
  const [demand, setDemand] = useState(1);
  const [season, setSeason] = useState("normal");
  const [history, setHistory] = useState<PriceRecord[]>([
    { time: "Start", price: 5000 },
  ]);
  const [frozenUntil, setFrozenUntil] = useState<number | null>(null);
  const [frozenPrice, setFrozenPrice] = useState<number | null>(null);
  const [message, setMessage] = useState("");

  const seasonMultiplier = season === "peak" ? 1.2 : 1;
  const currentPrice = Math.round(basePrice * demand * seasonMultiplier);
  const isFrozen = frozenUntil !== null && Date.now() < frozenUntil;
  const displayedPrice = isFrozen && frozenPrice !== null
    ? frozenPrice
    : currentPrice;

  function updatePrice() {
    if (isFrozen) {
      setMessage("Price is frozen. It cannot change until the freeze expires.");
      return;
    }

    const nextDemand = demand >= 1.5 ? 0.8 : demand + 0.25;
    setDemand(nextDemand);

    const nextPrice = Math.round(
      basePrice * nextDemand * seasonMultiplier
    );

    setHistory((old) => [
      ...old,
      {
        time: new Date().toLocaleTimeString(),
        price: nextPrice,
      },
    ]);

    setMessage("Price updated successfully!");
  }

  function freezePrice() {
    if (isFrozen) {
      setMessage("Your price is already frozen.");
      return;
    }

    setFrozenPrice(currentPrice);
    setFrozenUntil(Date.now() + 30 * 60 * 1000);
    setMessage("Price frozen for 30 minutes!");
  }

  function unfreezePrice() {
    setFrozenUntil(null);
    setFrozenPrice(null);
    setMessage("Price freeze removed.");
  }

  const maxPrice = Math.max(...history.map((item) => item.price), 6000);

  return (
    <main style={styles.page}>
      <header style={styles.header}>
        <Link href="/" style={styles.link}>← Back to Tripora</Link>
        <p style={{ color: "#bfebfe" }}>TRIPORA · SMART PRICING</p>
        <h1>💰 Dynamic Pricing Engine</h1>
        <p>Understand price changes before you book.</p>
      </header>

      <section style={styles.card}>
        <p style={styles.label}>Current booking price</p>
        <h2 style={{ fontSize: 42, margin: "10px 0" }}>
          ₹{displayedPrice.toLocaleString("en-IN")}
        </h2>
        <p>
          Base price: ₹{basePrice.toLocaleString("en-IN")}
        </p>
        <p>
          {isFrozen
            ? "🔒 Price frozen for this session"
            : "🔄 Price can change with demand and season"}
        </p>

        <div style={styles.buttonRow}>
          <button style={styles.button} onClick={updatePrice}>
            Simulate Price Update
          </button>
          <button style={styles.greenButton} onClick={freezePrice}>
            🔒 Freeze Price for 30 Minutes
          </button>
          {isFrozen && (
            <button style={styles.grayButton} onClick={unfreezePrice}>
              Unfreeze Price
            </button>
          )}
        </div>

        {message && <p role="status">{message}</p>}
      </section>

      <section style={styles.card}>
        <h2>Pricing Factors</h2>

        <label style={styles.label} htmlFor="demand">
          Travel demand
        </label>
        <select
          id="demand"
          style={styles.select}
          value={String(demand)}
          disabled={isFrozen}
          onChange={(event) => {
            const nextDemand = Number(event.target.value);
            setDemand(nextDemand);
            setHistory((old) => [
              ...old,
              {
                time: new Date().toLocaleTimeString(),
                price: Math.round(
                  basePrice * nextDemand * seasonMultiplier
                ),
              },
            ]);
            setMessage("Demand changed. Price recalculated.");
          }}
        >
          <option value="0.8">Low demand (-20%)</option>
          <option value="1">Normal demand</option>
          <option value="1.25">High demand (+25%)</option>
          <option value="1.5">Very high demand (+50%)</option>
        </select>

        <label style={styles.label} htmlFor="season">
          Travel season
        </label>
        <select
          id="season"
          style={styles.select}
          value={season}
          disabled={isFrozen}
          onChange={(event) => {
            const nextSeason = event.target.value;
            setSeason(nextSeason);
            const multiplier = nextSeason === "peak" ? 1.2 : 1;
            const price = Math.round(basePrice * demand * multiplier);
            setHistory((old) => [
              ...old,
              { time: new Date().toLocaleTimeString(), price },
            ]);
            setMessage("Season changed. Price recalculated.");
          }}
        >
          <option value="normal">Normal season</option>
          <option value="peak">Peak season / holiday (+20%)</option>
        </select>

        <p>
          <strong>Price calculation:</strong> Base price × Demand × Season
        </p>
        <p>
          <strong>Current factors:</strong> {demand}× demand,{" "}
          {season === "peak" ? "1.2× peak season" : "1× normal season"}
        </p>
      </section>

      <section style={styles.card}>
        <h2>📈 Price History</h2>
        <p style={{ color: "#64748b" }}>
          Demo history of prices calculated during this visit.
        </p>

        <div style={styles.chart}>
          {history.map((record, index) => (
            <div key={`${record.time}-${index}`} style={styles.barColumn}>
              <span style={{ fontSize: 12 }}>
                ₹{record.price.toLocaleString("en-IN")}
              </span>
              <div
                title={`Price ₹${record.price}`}
                style={{
                  ...styles.bar,
                  height: `${Math.max(8, (record.price / maxPrice) * 170)}px`,
                }}
              />
              <span style={styles.time}>{record.time}</span>
            </div>
          ))}
        </div>
      </section>

      <p style={{ textAlign: "center", color: "#64748b", fontSize: 13 }}>
        Demo pricing only — no real booking or payment is made.
      </p>
    </main>
  );
}

const styles: Record<string, React.CSSProperties> = {
  page: {
    maxWidth: 1000,
    margin: "30px auto",
    padding: 18,
    fontFamily: "Arial, sans-serif",
    color: "#172033",
  },
  header: {
    background: "#102b55",
    color: "white",
    padding: 28,
    borderRadius: 16,
    marginBottom: 20,
  },
  link: { color: "#bfdbfe", textDecoration: "none" },
  card: {
    background: "white",
    border: "1px solid #dce3ed",
    borderRadius: 14,
    padding: 22,
    marginBottom: 20,
    boxShadow: "0 5px 18px rgba(20,40,80,0.06)",
  },
  label: {
    display: "block",
    fontWeight: "bold",
    margin: "12px 0 8px",
  },
  select: {
    width: "100%",
    padding: 12,
    border: "1px solid #cbd5e1",
    borderRadius: 8,
    marginBottom: 15,
    background: "white",
  },
  buttonRow: {
    display: "flex",
    gap: 10,
    flexWrap: "wrap",
    marginTop: 18,
  },
  button: {
    background: "#2563eb",
    color: "white",
    border: 0,
    padding: "12px 16px",
    borderRadius: 8,
    cursor: "pointer",
  },
  
  greenButton: {
    background: "#15803d",
    color: "white",
    border: 0,
    padding: "12px 16px",
    borderRadius: 8,
    cursor: "pointer",
  },
  grayButton: {
    background: "#475569",
    color: "white",
    border: 0,
    padding: "12px 16px",
    borderRadius: 8,
    cursor: "pointer",
  },
  chart: {
    display: "flex",
    alignItems: "flex-end",
    gap: 12,
    overflowX: "auto",
    minHeight: 240,
    padding: "20px 4px",
    borderBottom: "1px solid #cbd5e1",
  },
  barColumn: {
    minWidth: 90,
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "flex-end",
    gap: 8,
  },
  bar: {
    width: 45,
    background: "#3b82f6",
    borderRadius: "6px 6px 0 0",
    minHeight: 8,
  },
  time: {
    fontSize: 11,
    color: "#64748b",
    maxWidth: 100,
    overflowWrap: "anywhere",
    textAlign: "center",
  },
};
