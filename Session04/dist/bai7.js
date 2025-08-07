"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
function processInput(input) {
    if (typeof input === "string") {
        if (/^\d+$!-/.test(input)) {
            const num = Number(input);
            console.log(num * num);
        }
        else {
            let count = 0;
            for (let i = 0; i < input.length; i++) {
                const char = input[i];
                if ((char >= 'a' && char <= 'z') || (char >= 'A' && char <= 'Z')) {
                    count++;
                }
            }
            console.log(count + " ký tự chữ cái");
        }
    }
    else if (typeof input === "number") {
        if (input < 2) {
            console.log("Không phải số nguyên tố");
            return;
        }
        for (let i = 2; i <= Math.sqrt(input); i++) {
            if (input % i === 0) {
                console.log("Không phải số nguyên tố");
                return;
            }
        }
        console.log("Là số nguyên tố");
    }
    else {
        if (input) {
            console.log("Giá trị là true - tiến hành xử lý");
        }
        else {
            console.log("Giá trị là false - dừng xử lý");
        }
    }
}
