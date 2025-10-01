import React, { useState, useEffect, useCallback, useRef } from "react";
import { useItemsData } from "./useItemsData";

export const TriStateCheckbox = () => {
  const [parentChecked, setParentChecked] = useState<boolean>(false);
  const [childChecked, setChildChecked] = useState<boolean[]>([]);
  const parentRef = useRef<HTMLInputElement>(null);
  const items = useItemsData();

  const handleParentChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const currentVal = !parentChecked
    setParentChecked(currentVal);
     const localChildChecked = [...childChecked];
     for(let i = 0;i<localChildChecked.length;i++) {
      localChildChecked[i] = currentVal ? true: false;
     }
     setChildChecked([...localChildChecked]);
  }, [childChecked]);

  const handleChildChange = useCallback((idx: number) => (e: React.ChangeEvent<HTMLInputElement>) => {
    if(!parentRef?.current)return;
    let totalChecked = 0;
    const localChildChecked = [...childChecked];
    localChildChecked[idx] = e.target.checked;
    localChildChecked.forEach((item) => {
      if(item) totalChecked += 1;
    })
    setChildChecked(localChildChecked);
    if(totalChecked === items.length) {
      setParentChecked(true);
      parentRef.current.indeterminate = false;
    } else if (totalChecked > 0) {
      parentRef.current.indeterminate = true;
    }else {
      setParentChecked(false);
      parentRef.current.indeterminate = false;
    }
  }, [childChecked, parentRef]);

  const init = useCallback(() => {
    const localChildChecked = Array(items.length).fill(false);
    setChildChecked(localChildChecked);
  }, [])

  useEffect(() => {
    init()
  }, [init]);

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
              onChange={handleChildChange(index)}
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
