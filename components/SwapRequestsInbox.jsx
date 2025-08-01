import { useEffect, useState } from "react";
import { supabase } from "../lib/supabaseClient";
import "./inbox.css";

export default function SwapRequestsInbox({ currentUserId }) {
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);

  // Fetch incoming requests
  const fetchIncomingRequests = async () => {
    setLoading(true);
  const { data, error } = await supabase
  .from("swap_requests")
  .select("*")
  .eq("to_user_id", currentUserId)
  .eq("status", "pending")

    if (error) {
      console.error("Error fetching swap requests:", error);
    } else {
      setRequests(data || []);
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchIncomingRequests();
  }, [currentUserId]);

  const respondToRequest = async (requestId, decision) => {
    const { error } = await supabase
      .from("swap_requests")
      .update({ status: decision })
      .eq("id", requestId);

    if (error) {
      console.error(`Error updating request:`, error);
      alert("Failed to update request.");
    } else {
      alert(`Request ${decision}.`);
      fetchIncomingRequests(); // Refresh
    }
  };

  const getStatusBadge = (status) => {
  if (status === "accepted")
    return "🟢 Accepted";
  if (status === "rejected")
    return "🔴 Rejected";
  return "🟡 Pending";
};


  return (
<div className="inbox-card">
  <h2 className="inbox-title">📨 Incoming Swap Requests</h2>

  {loading ? (
    <p className="inbox-loading">⏳ Loading...</p>
  ) : requests.length === 0 ? (
    <p className="inbox-empty">No pending requests.</p>
  ) : (
    <ul className="inbox-list space-y-4">
      {requests.map((req) => (
        <li key={req.id} className="inbox-request-card border border-gray-200 p-4 rounded-lg shadow-sm bg-white">
          <div className="inbox-details space-y-1 text-sm text-gray-700">
            <p>👤 <strong>From:</strong> {req.from_user_id}</p>
            <p>📦 <strong>Item:</strong> {req.item_requested}</p>
            <p>🧠 <strong>Suggestion:</strong> <em>{req.suggestion}</em></p>
            <p className="badge status-badge">{getStatusBadge(req.status)}</p>

            {/* Cultural Metrics (only if present) */}
            {req.entity_id !== undefined && (
              <p>🔥 <strong>Entity ID:</strong> {req.entuty_id}</p>
            )}
            {req.popularity !== undefined && (
              <p>🔥 <strong>Popularity:</strong> {req.popularity.toFixed(3)}</p>
            )}
            {req.affinity !== undefined && (
              <p>🤝 <strong>Affinity:</strong> {req.affinity.toFixed(3)}</p>
            )}
            {req.audience_growth !== undefined && (
              <p>📈 <strong>Audience Growth:</strong> {req.audience_growth.toFixed(3)}</p>
            )}
          </div>

          {req.status === "pending" && (
            <div className="inbox-actions mt-3 flex space-x-2">
              <button
                onClick={() => respondToRequest(req.id, "accepted")}
                className="btn-accept px-3 py-1 bg-green-600 text-white text-sm rounded-md hover:bg-green-700"
              >
                ✅ Accept
              </button>
              <button
                onClick={() => respondToRequest(req.id, "rejected")}
                className="btn-reject px-3 py-1 bg-red-500 text-white text-sm rounded-md hover:bg-red-600"
              >
                ❌ Reject
              </button>
            </div>
          )}
        </li>
      ))}
    </ul>


  )}
</div>

  );
}
