"use strict";
function printStaffInfo(staff) {
    console.log(`
    Nhân viên: ${staff.name}(${staff.age} tuổi),
    Mã nhân viên: ${staff.employeeId}-phòng: ${staff.department}
    `);
}
let person = {
    name: "Nguyễn Văn A",
    age: 20,
    employeeId: "EMP001",
    department: "Kế toán",
};
printStaffInfo(person);
