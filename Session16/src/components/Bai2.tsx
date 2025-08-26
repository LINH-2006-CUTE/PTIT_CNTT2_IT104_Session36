import { Component } from "react";

type StateType = {
  isLogin: boolean;
};

export default class Bai2 extends Component<{}, StateType> {
  constructor(props: {}) {
    super(props);
    this.state = {
      isLogin: false
    };
  }

  handleChangeStatus = () => {
    this.setState({
      isLogin: !this.state.isLogin
    });
  };

  render() {
    if (this.state.isLogin) {
      return (
        <div>
          <h2>Xin chào, User!</h2>
          <button onClick={this.handleChangeStatus}>Đăng xuất</button>
        </div>
      );
    } else {
      return (
        <div>
          <h2>Vui lòng đăng nhập để tiếp tục</h2>
          <button onClick={this.handleChangeStatus}>Đăng nhập</button>
        </div>
      );
    }
  }
}
