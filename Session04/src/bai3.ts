type Student = {
  name: string;
  age: number;
  email: string;
};
const studentA: Student = {
  name: "Le Nhat Linh",
  age: 19,
  email: "linh@gmail.com"
};

const introduceStudent = (student: Student): void => {
  console.log(
    `Tên tôi là ${student.name}, tôi ${student.age} tuổi và email của tôi là ${student.email}.`
  );
};
