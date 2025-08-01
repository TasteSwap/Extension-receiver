
import React, { useEffect, useState } from "react";
import SwapRequestsInbox from "../components/SwapRequestsInbox";
import "./popup.css"

export default function Popup() {
  const [currentUserId, setCurrentUserId] = useState(null);

  useEffect(() => {
    const storedId = localStorage.getItem("tasteSwapUserId");
    console.log("📦 Stored user ID:", storedId);
    if (storedId) {
      setCurrentUserId(storedId);
    } else {
      const newId = crypto.randomUUID();
      localStorage.setItem("tasteSwapUserId", newId);
      setCurrentUserId(newId);
    }
  }, []);

  return (
<div className="inbox-wrapper">
  <h1 className="inbox-heading">🔁 TasteSwap Inbox</h1>

  {currentUserId ? (
    <SwapRequestsInbox currentUserId={currentUserId} />
  ) : (
    <p className="inbox-loading">⏳ Loading your swap requests...</p>
  )}
</div>

  );
}
