import React from "react";
import { Thermometer } from "./components/thermometer";

const App = ({ domElement }: { domElement?: Element }) => {
  const startDate = domElement?.getAttribute("data-start-date") ?? "";
  const goal = parseInt(domElement?.getAttribute("data-goal") ?? "0", 10);
  const offset = parseInt(domElement?.getAttribute("data-offset") ?? "0", 10);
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
