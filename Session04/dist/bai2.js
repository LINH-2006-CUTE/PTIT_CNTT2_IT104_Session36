"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
let score = [8.5, 7.2, 9.0, 6.8, 7.5, 8.0, 6.9, 9.2, 7.8, 8.3];
let sum = 0;
for (let i = 0; i < score.length; i++) {
    sum += score[i];
}
let avg = sum / score.length;
console.log("Điểm tb:", avg);
