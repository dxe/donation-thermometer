import React from "react";
import { Thermometer } from "./components/thermometer";

// Missing or non-numeric attributes count as 0.
const intAttr = (element: Element | undefined, name: string) => {
  const n = parseInt(element?.getAttribute(name) ?? "", 10);
  return Number.isFinite(n) ? n : 0;
};

const App = ({ domElement }: { domElement?: Element }) => {
  const startDate = domElement?.getAttribute("data-start-date") ?? "";
  const goal = intAttr(domElement, "data-goal");
  const offset = intAttr(domElement, "data-offset");
  const formId = domElement?.getAttribute("form-id") ?? "";
  return (
    <Thermometer
      startDate={startDate}
      goal={goal}
      offset={offset}
      formId={formId}
    />
  );
};

export default App;
