"use client";

import React from "react";

export default function ClientDemo({ children }) {
  const [count, setCount] = React.useState(0); // Client-side state that the reason for this component being a client component
  console.log("ClientDemo rendered");
  return (
    <div className="client-cmp">
      <h2>A React Client Component</h2>
      <p>
        Will be rendered on the client <strong>AND</strong> the server.
      </p>
      {children}
    </div>
  );
}
