import { useState, useEffect } from "react";

export default function FunctionalCounter(props) {
  const [counter, setCounter] = useState(0);
  const [activeSize, setActiveSize] = useState("S");

  const sizes = ["S", "M", "L"];

  const counterClassNames = `counter-number ${
    activeSize === "S" ? "small" : activeSize === "M" ? "medium" : "large"
  }`;

  function decrement() {
    setCounter(counter - +props.number);
  }

  function increment() {
    setCounter(counter + +props.number);
  }

  function changeSize(sizeFromArgs) {
    setActiveSize(sizeFromArgs);
  }

  useEffect(() => {
    console.log("FunctionalCounter был монтирован");

    return () => {
      console.log("FunctionalCounter был размонтирован");
    };
  }, []);

  useEffect(() => {
    console.log(`Функциональный счетчик был изменен на ${counter}`);
  }, [counter]);

  useEffect(() => {
    console.log(`Размер функционального счетчика был изменен на ${activeSize}`);
  }, [activeSize]);

  return (
    <div className="counter">
      <h2 className="counter-title">Функциональный счетчик</h2>
      <div className="counter-body">
        <button className="counter-button counter-button__red" onClick={decrement}>
          -
        </button>
        <h2 className={counterClassNames}>{counter}</h2>
        <button className="counter-button counter-button__green" onClick={increment}>
          +
        </button>
      </div>

      <div className="counter-size-list">
        {sizes.map(size => (
          <div
            key={size}
            className={
              size === activeSize
                ? "counter-size-item counter-size-item__active"
                : "counter-size-item"
            }
            onClick={() => changeSize(size)}
          >
            {size}
          </div>
        ))}
      </div>
    </div>
  );
}
