import React, { Component } from "react";

interface BuggyComponentState {
  count: number;
}

class BuggyComponent extends Component<{}, BuggyComponentState> {
  constructor(props: {}) {
    super(props);
    this.state = { count: 0 };
  }

  handleClick = () => {
    this.setState(({ count }) => ({ count: count + 1 }));
  };

  render() {
    if (this.state.count === 5) {
      //TODO: Intentionally throw an error when count reaches 5
    }

    return (
      <div>
        <h2>Buggy Component</h2>
        <p>Click the button to increase the count. It will break at 5!</p>
        <button onClick={this.handleClick}>Click Me</button>
        <p>Count: {this.state.count}</p>
      </div>
    );
  }
}

export default BuggyComponent;
