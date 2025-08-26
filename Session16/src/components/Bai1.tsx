import { Component } from "react";

export default class Bai1 extends Component {
  render() {
    const subjects: string[] =["Toán","Văn","Anh","Hóa","Sinh"];

    return (
      <div>
        <h2>Danh sách môn học</h2>
        {subjects.map((subject,index) => (
          <div key={index}>{subject}</div>
        ))}
      </div>
    );
  }
}
