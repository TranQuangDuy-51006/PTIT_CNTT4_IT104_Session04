function processInput(input: string | number | boolean) {
  if (typeof input == "string" && Number(input)) {
    return Number(input) * Number(input);
  } else if (typeof input == "string") {
    return input.match(/[a-zA-Z]/g)?.length;
  }
  if (typeof input == "number") {
    let check = 0;
    for (let i = 2; i < input / 2; i++) {
      if (input % i == 0) {
        check = 1;
      }
    }
    if (!check) {
      return `Là số nguyên tố`;
    }
    return `Không phải là số nguyên tố`;
  }
  if (typeof input == "boolean") {
    if (input) {
      return `Giá trị là true- tiến hành xử lý`;
    }
    return `Giá trị là false- dừng xử lý`;
  }
}
console.log(processInput("123"));
