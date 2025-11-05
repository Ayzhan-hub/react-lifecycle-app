import { useState } from "react";
import FunctionalCounter from "./FunctionalCounter";
import ClassCounter from "./ClassCounter";

export default function Wrapper() {
  const [isOpen, setIsOpen] = useState(false);

  function handleClickToggleCounter() {
    setIsOpen(!isOpen);
  }

  return (
    <div className="container">
      <button className="toggle-btn" onClick={handleClickToggleCounter}>
        {isOpen ? "Скрыть" : "Показать"}
      </button>
      {isOpen && (
        <>
          <FunctionalCounter number={10} />
          <ClassCounter number={5} />
        </>
      )}
    </div>
  );
}
