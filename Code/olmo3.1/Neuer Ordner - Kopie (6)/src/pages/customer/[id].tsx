import React from "react";
import KundenDetail from "../components/KundenDetail";

export default function CustomerDetail({ params }: { params: { id: string } }) {
  return (
    <div>
      <h1>Kundenbearbeitung</h1>
      <KundenDetail params={params} />
    </div>
  );
}