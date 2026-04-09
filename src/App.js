import React, { useState } from "react";
import StyledComponent from "./components/StyledComponent";
import DateInputComponent from "./components/DateInputComponent";
import Lifecycle from "./components/LifeCycle";

const App = () => {
  const [date, setDate] = useState("");
  return (
    <>
      <DateInputComponent onDateChange={setDate} />
      <StyledComponent />
      <Lifecycle />
    </>
  );
};

export default App;
