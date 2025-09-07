"use client";

import { useEffect, useState } from "react";

export default function SuccessPage() {
  const [session, setSession] = useState(null);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const session_id = params.get("session_id");

    if (session_id) {
      fetch(`/api/session?session_id=${session_id}`)
        .then(res => res.json())
        .then(data => setSession(data));
    }
  }, []);

  if (!session) return <p>Loading receipt...</p>;

  return (
    <div className="max-w-lg mx-auto p-6 bg-white shadow rounded-xl">
      <h1 className="text-xl font-bold mb-4">Payment Successful 🎉</h1>

      <p><strong>Customer:</strong> {session.customer_details?.email}</p>
      <p><strong>Amount Paid:</strong> ₹{(session.amount_total / 100).toFixed(2)}</p>
      
      {session.payment_intent?.charges?.data[0]?.receipt_url && (
        <a
          href={session.payment_intent.charges.data[0].receipt_url}
          target="_blank"
          rel="noopener noreferrer"
          className="text-blue-600 underline mt-4 block"
        >
          View Receipt
        </a>
      )}
    </div>
  );
}
