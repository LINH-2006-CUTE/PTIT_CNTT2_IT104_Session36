"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
function total(order) {
    let total = 0;
    for (let i = 0; i < order.items.length; i++) {
        total += order.items[i].product.price * order.items[i].quantity;
    }
    return total;
}
function printOrder(order) {
    console.log(`ĐƠN HÀNG:#${order.orderId} - Khách hàng: ${order.customerName}`);
    console.log(`Địa chỉ giao hàng: ${order.deliveryAddress}`);
    console.log(`Ngày tạo: ${order.createdAt.toLocaleDateString()}`);
    console.log(`Sản phẩm:`);
    for (let i = 0; i < order.items.length; i++) {
        const item = order.items[i];
        const noteStr = item.note ? ` (note: ${item.note})` : '';
        console.log(`- ${item.product.name} × ${item.quantity} → ${item.product.price * item.quantity} VND${noteStr}`);
    }
    console.log(`Tổng cộng:${total(order)} VND`);
    console.log(`Trạng thái:${order.isPaid ? "ĐÃ THANH TOÁN" : "CHƯA THANH TOÁN"}`);
    if (order.note) {
        console.log(`Ghi chú:${order.note}`);
    }
}
const user = {
    orderId: "ORD001",
    customerName: "Nguyễn Văn A",
    items: [
        {
            product: { id: "P001", name: "Áo sơ mi", price: 250000 },
            quantity: 2,
            note: "Size M",
        },
        {
            product: { id: "P002", name: "Quần tây", price: 400000 },
            quantity: 1,
        },
    ],
    deliveryAddress: "123 Đường ABC,HN",
    isPaid: false,
    createdAt: new Date("2024-05-14"),
    note: "Giao hàng trong giờ hành chính",
};
printOrder(orderExample);
