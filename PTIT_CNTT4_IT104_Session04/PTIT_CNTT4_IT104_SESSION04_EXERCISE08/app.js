"use strict";
function calculateOrderTotal(order) {
    return order.items.reduce((total, item) => {
        return total + item.product.price * item.quantity;
    }, 0);
}
function printOrder(order) {
    console.log(`Đơn hàng: #${order.orderId}`);
    console.log(`Khách hàng: ${order.customerName}`);
    console.log(`Sản phẩm:`);
    order.items.forEach((item) => {
        const total = item.product.price * item.quantity;
        console.log(`- ${item.product.name} x ${item.quantity} -> ${total.toLocaleString()} VND`);
    });
    console.log(`Tổng cộng: ${calculateOrderTotal(order).toLocaleString()} VND`);
    if (order.note) {
        console.log(`Ghi chú: ${order.note}`);
    }
}
const order = {
    orderId: "ORD001",
    customerName: "Nguyễn Văn A",
    note: "Giao sau 24h",
    items: [
        { product: { id: "P01", name: "Áo sơ mi", price: 250000 }, quantity: 2 },
        { product: { id: "P02", name: "Quần tây", price: 400000 }, quantity: 1 },
    ],
};
printOrder(order);
