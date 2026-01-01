import React from "react";

/*
  Header shows Connect on home (when not connected) and Disconnect on dashboard (when connected).
  onConnect: function to initiate connection
  onDisconnect: function to disconnect and redirect
  isConnected: boolean
  loading: boolean
*/
export default function Header({ onConnect, onDisconnect, isConnected, loading, walletAddress }) {
  const shortAddr = walletAddress ? (walletAddress.slice(0, 6) + '...' + walletAddress.slice(-4)) : null;
  return (
    <header className="header">
      <div className="header-inner">
        <div className="title">Holdify</div>
        <div className="actions">
          {shortAddr && <div className="addr">{shortAddr}</div>}
          {!isConnected ? (
            <button
              className="connect-btn"
              onClick={onConnect}
              disabled={loading}
              aria-busy={loading}
            >
              {loading ? "Connecting..." : "Connect Wallet"}
            </button>
          ) : (
            <button className="connect-btn" onClick={onDisconnect}>
              Disconnect
            </button>
          )}
        </div>
      </div>
    </header>
  );
}