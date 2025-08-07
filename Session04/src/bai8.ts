type Product = {
  readonly id: string;
  name: string;
  price: number;
};

type OrderItem = {
  product: Product;
  quantity: number;
};

type Order = {
  orderId: string;
  customerName: string;
  items: OrderItem[];
  note?: string;
};

function totalSal(order: Order): number {
  let total = 0;
  for (const item of order.items) {
    total += item.product.price * item.quantity;
  }
  return total;
}

// 3. Hàm in ra đơn hàng đẹp
function printOrder(order: Order): void {
  console.log(`Đơn hàng: #${order.orderId}`);
  console.log(`Khách hàng: ${order.customerName}`);
  console.log(`Sản phẩm:`);
  for (const item of order.items) {
    console.log(`- ${item.product.name} × ${item.quantity} → ${item.product.price * item.quantity} VND`);
  }
  console.log(`Tổng cộng: ${totalSal(order)} VND`);
  if (order.note) {
    console.log(`Ghi chú: ${order.note}`);
  }
}

const user: Order = {
  orderId: "ORD001",
  customerName: "Nguyễn Văn A",
  items: [
    {
      product: { id: "P001", name: "Áo sơ mi", price: 250000 },
      quantity: 2,
    },
    {
      product: { id: "P002", name: "Quần tây", price: 400000 },
      quantity: 1,
    },
  ],
  note: "Giao sau 18h",
};

printOrder(user);
