import React from "react";
import Dashboard from "../components/Dashboard";

export default function DashboardPage(props) {
  return (
    <section style={{ paddingTop: 6 }}>
      <h2>Collector Dashboard</h2>
      <Dashboard {...props} />
    </section>
  );
}