import { Counts } from "./Counts";
import { useState, useEffect } from "react";

const [MOZZARELLA, CHEDDAR, PARMESAN, CABERNET, CHARDONNAY, MERLOT] = [
  "MOZZARELLA",
  "CHEDDAR",
  "PARMESAN",
  "CABERNET",
  "CHARDONNAY",
  "MERLOT",
];

export const OptimizationApp = () => {
  const [cheeseType, setCheeseType] = useState("");
  const [wine, setWine] = useState("");

  useEffect(() => {
    const whichWineGoesBest = () => {
      switch (cheeseType) {
        case MOZZARELLA:
          return setWine(CABERNET);
        case CHEDDAR:
          return setWine(CHARDONNAY);
        case PARMESAN:
          return setWine(MERLOT);
        default:
          return;
      }
    };

    let mounted = true;
    if (mounted) {
      whichWineGoesBest();
    }
    return () => {
      mounted = false;
    };
  }, [cheeseType]);

  return (
    <div>
      <h1>Select a cheese and we will tell you which wine goes best!</h1>
      <div>
        <button onClick={() => setCheeseType(MOZZARELLA)}>{MOZZARELLA}</button>
        <button onClick={() => setCheeseType(CHEDDAR)}>{CHEDDAR}</button>
        <button onClick={() => setCheeseType(PARMESAN)}>{PARMESAN}</button>
      </div>
      {cheeseType && (
        <p>
          For {cheeseType}, <span className="dark:text-yellow-500">{wine}</span>{" "}
          goes best.
        </p>
      )}
      <Counts />
    </div>
  );
};
