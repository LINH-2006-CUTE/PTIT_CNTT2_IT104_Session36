import { Component } from "react";

interface Counter {
  count: number;
}

class Exx04 extends Component<{},Counter> {
  constructor(props:{}) {
    super(props);
    this.state = {
      count: 0
    };
  }

  changeCount = () => {
    this.setState({ count:this.state.count+1});
  };

  render() {
    return (
      <div>
        <h2>Số lần click: {this.state.count}</h2>
        <button onClick={this.changeCount}>Click me</button>
      </div>
    );
  }
}

export default Exx04;
