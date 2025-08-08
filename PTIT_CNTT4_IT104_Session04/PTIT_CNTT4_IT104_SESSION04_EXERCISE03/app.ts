interface Student {
  name: string;
  age: number;
  email: string;
}

let user: Student = {
  name: "Nguyễn Văn A",
  age: 20,
  email: "kooaw232@gmail.com",
};

const display = (student: Student) => {
  return `
        Tôi tên là ${student.name},
        tôi ${student.age} tuổi,
        email của tôi là ${student.email}
    `;
};

console.log(display(user));
