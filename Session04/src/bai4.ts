function str(value: string | number): void {
  if (typeof value === "string") {
    console.log(`${value.length} ký tự`);
  } else if (typeof value === "number") {
    if (value% 2 === 0) {
      console.log("số chẵn");
    } else {
      console.log("số lẻ");
    }
  }
}
