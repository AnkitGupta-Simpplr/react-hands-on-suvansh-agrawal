import React, { useState, useRef } from "react";

const items = [
  { id: "1", label: "Child Checkbox 1" },
  { id: "2", label: "Child Checkbox 2" },
  { id: "3", label: "Child Checkbox 3" },
];

export const TriStateCheckbox = () => {
  const [parentChecked, setParentChecked] = useState<boolean>(false);
  const childChecked = [false, false, false];
  const parentRef = useRef<HTMLInputElement>(null);

  const handleParentChange = () => {
    const newParentChecked = parentChecked !== true;
    setParentChecked(newParentChecked);
  };

  const handleChildChange = () => {};

  return (
    <div className="tri-state-checkbox">
      <div className="checkbox-wrapper">
        <input
          id="parent"
          type="checkbox"
          ref={parentRef}
          checked={parentChecked === true}
          onChange={handleParentChange}
        />
        <label htmlFor="parent" className="checkbox-label">
          Parent Checkbox
        </label>
      </div>
      <div style={{ marginLeft: "20px" }}>
        {items.map((item, index) => (
          <div key={item.id} className="checkbox-wrapper">
            <input
              type="checkbox"
              checked={childChecked[index] || false}
              onChange={handleChildChange}
              id={item.id}
            />
            <label htmlFor={item.id} className="checkbox-label">
              {item.label}
            </label>
          </div>
        ))}
      </div>
    </div>
  );
};
