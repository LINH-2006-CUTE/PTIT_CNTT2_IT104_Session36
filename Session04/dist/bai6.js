"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
function getFinalPrice(product) {
    if (product.discount) {
        return product.price - product.discount;
    }
    return product.price;
}
function printProduct(product) {
    console.log(`Tên: ${product.name}`);
    console.log(`Giá gốc: ${product.price.toLocaleString()} VND`);
    if (product.discount) {
        console.log(`Giá sau giảm:${getFinalPrice(product).toLocaleString()} VND`);
    }
    else {
        console.log("Sản phẩm không có giảm giá");
    }
    console.log(`Danh mục: ${product.category.name}`);
}
const listProduct = [
    {
        id: "1",
        name: "Áo sơ mi",
        price: 300000,
        discount: 60000,
        category: {
            name: "Thời trang nam"
        }
    },
    {
        id: "2",
        name: "Váy hoa",
        price: 700000,
        category: {
            name: "Thời trang nữ"
        }
    },
];
