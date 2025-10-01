import React, { useRef } from "react";

export const Counts = () => {
  const renderCount = useRef(1);
  return (
    <div>
      <p>
        Nothing has changed here but I've now rendered:{" "}
        <span>{renderCount.current++} time(s)</span>
      </p>
    </div>
  );
};
