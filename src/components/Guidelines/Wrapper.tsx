import { PropsWithChildren, ReactElement } from "react";
import { useSearchParams } from "react-router-dom";

export const GuideWrapper = ({
  children,
  Guidelines,
}: PropsWithChildren<{
  Guidelines: ReactElement;
}>) => {
  const [searchParams, setSearchParams] = useSearchParams();
  const showGuidelines =
    (searchParams.get("showGuidelines") ?? "true") === "true";

  return !showGuidelines ? (
    <div>
      {children}
      <button
        className="guidelinesButton"
        onClick={() => setSearchParams({ showGuidelines: "true" })}
      >
        Go to Guidelines
      </button>
    </div>
  ) : (
    <div className="guidelinesContainer">
      {Guidelines}
      <button onClick={() => setSearchParams({ showGuidelines: "false" })}>
        Start
      </button>
    </div>
  );
};
