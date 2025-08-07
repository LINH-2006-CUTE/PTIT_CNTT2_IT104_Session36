"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
function str(value) {
    if (typeof value === "string") {
        console.log(`${value.length} ký tự`);
    }
    else if (typeof value === "number") {
        if (value % 2 === 0) {
            console.log("số chẵn");
        }
        else {
            console.log("số lẻ");
        }
    }
}
