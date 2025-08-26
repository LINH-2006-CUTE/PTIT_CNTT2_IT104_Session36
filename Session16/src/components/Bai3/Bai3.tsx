import { Component } from "react";
import "./Bai3.css";

export default class Bai3 extends Component {
  render() {
    return (
      <div className="btn-container">
        <button className="btn primary">Primary</button>
        <button className="btn secondary">Secondary</button>
        <button className="btn success">Success</button>
        <button className="btn warning">Warning</button>
        <button className="btn danger">Danger</button>
        <button className="btn info">Info</button>
        <button className="btn light">Light</button>
        <button className="btn dark">Dark</button>
        <a href="#" className="btn link">Link</a>
      </div>
    );
  }
}
