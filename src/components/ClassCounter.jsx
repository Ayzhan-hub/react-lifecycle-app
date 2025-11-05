import { Component } from "react";

class ClassCounter extends Component {
  constructor(props) {
    super(props);
    this.state = {
      counter: 0,
      activeSize: "S",
    };
  }

  decrement = () => {
    this.setState(prevState => ({
      counter: prevState.counter - +this.props.number,
    }));
  };

  increment = () => {
    this.setState(prevState => ({
      counter: prevState.counter + +this.props.number,
    }));
  };

  changeSize = s => {
    this.setState(() => ({
      activeSize: s,
    }));
  };

  componentDidMount() {
    console.log("ClassCounter был монтирован");
  }

  componentDidUpdate(_, prevState) {
    if (this.state.counter !== prevState.counter) {
      console.log(`Классовый счетчик был изменен с ${prevState.counter} на ${this.state.counter}`);
    }

    if (this.state.activeSize !== prevState.activeSize) {
      console.log(
        `Размер классового счетчика был изменен с ${prevState.activeSize} на ${this.state.activeSize}`
      );
    }
  }

  componentWillUnmount() {
    console.log("ClassCounter был размонтирован");
  }

  render() {
    const sizes = ["S", "M", "L"];
    const counterClassNames = `counter-number ${
      this.state.activeSize === "S" ? "small" : this.state.activeSize === "M" ? "medium" : "large"
    }`;
    return (
      <div className="counter">
        <h2 className="counter-title">Классовый счетчик</h2>
        <div className="counter-body">
          <button className="counter-button counter-button__red" onClick={this.decrement}>
            -
          </button>
          <h2 className={counterClassNames}>{this.state.counter}</h2>
          <button className="counter-button counter-button__green" onClick={this.increment}>
            +
          </button>
        </div>
        <div className="counter-size-list">
          {sizes.map(size => (
            <div
              key={size}
              className={
                size === this.state.activeSize
                  ? "counter-size-item counter-size-item__active"
                  : "counter-size-item"
              }
              onClick={() => this.changeSize(size)}
            >
              {size}
            </div>
          ))}
        </div>
      </div>
    );
  }
}

export default ClassCounter;
