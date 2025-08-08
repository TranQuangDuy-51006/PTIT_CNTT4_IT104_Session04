"use strict";
let user = {
    name: "Nguyễn Văn A",
    age: 20,
    email: "kooaw232@gmail.com",
};
const display = (student) => {
    return `
        Tôi tên là ${student.name},
        tôi ${student.age} tuổi,
        email của tôi là ${student.email}
    `;
};
console.log(display(user));
