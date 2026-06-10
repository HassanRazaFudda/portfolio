"use client";

const stats = [
  { value: "50,000+", label: "Concurrent Users Handled", sublabel: "with sub-10s latency", tag: "THROUGHPUT" },
  { value: "40%", label: "Faster App Delivery Cycles", sublabel: "via CI/CD optimization", tag: "VELOCITY" },
  { value: "22+", label: "Database Collections Migrated", sublabel: "with zero data loss", tag: "DATA INTEGRITY" },
];

export default function Stats() {
  return (
    <section className="section">
      <div className="container-main">
        <div className="grid-3">
          {stats.map((stat, i) => (
            <div key={i} className="bento-card" style={{ padding: "1.5rem", display: "flex", flexDirection: "column", justifyContent: "space-between", minHeight: "160px" }}>
              <span className="text-label" style={{ color: "#A3A3A3" }}>{stat.tag}</span>
              <div style={{ marginTop: "1rem" }}>
                <span style={{ display: "block", fontSize: "3rem", fontWeight: 700, color: "white", lineHeight: 1 }}>{stat.value}</span>
                <span style={{ display: "block", color: "#e5e2e1", fontWeight: 500, marginTop: "0.5rem" }}>{stat.label}</span>
                <span style={{ display: "block", color: "#A3A3A3", fontSize: "0.875rem", marginTop: "0.25rem" }}>{stat.sublabel}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
