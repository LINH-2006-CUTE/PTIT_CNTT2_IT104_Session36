import { Component } from "react";

interface AppState {
  theme: "light" | "dark";
}

class App extends Component<{}, AppState> {
  constructor(props: {}) {
    super(props);
    this.state = {
      theme: "light",
    };
  }

  themeStype = () => {
    if (this.state.theme === "light") {
      this.setState({ theme: "dark" });
    } else {
      this.setState({ theme: "light" });
    }
  };


  render() {
    let appStyle = {};
    if (this.state.theme === "light") {
      appStyle = {
        backgroundColor: "#fff",
        color: "#000",
        height: "100vh",
        textAlign: "center",
        paddingTop: "50px",
      };
    } else {
      appStyle = {
        backgroundColor: "#333",
        color: "#fff",
        height: "100vh",
        textAlign: "center",
        paddingTop: "50px",
      };
    }

    let textTheme = "";
    if (this.state.theme === "light") {
      textTheme = "Sáng";
    } else {
      textTheme = "Tối";
    }


    return (
      <div style={appStyle}>
        <p>
          <b>Chê độ:{textTheme} </b>
        </p>
       
        <button onClick={this.themeStype} style={{ margin:"30px", padding: "20px" }}>
          Đổi Theme
        </button>
      </div>
    );
  }
}

export default App;
