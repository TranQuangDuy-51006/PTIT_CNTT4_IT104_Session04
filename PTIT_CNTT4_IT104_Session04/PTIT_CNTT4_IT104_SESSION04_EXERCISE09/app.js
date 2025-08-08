"use strict";
const invoice = {
    invoiceId: "INV001",
    createdAt: new Date("2024-05-14"),
    orders: [
        {
            orderId: "ORD001",
            customerName: "Nguyễn Văn A",
            deliveryAddress: "Hà Nội",
            isPaid: true,
            items: [
                {
                    product: { id: "P01", name: "Áo", price: 250000 },
                    quantity: 2,
                },
                {
                    product: { id: "P02", name: "Quần hoa", price: 400000 },
                    quantity: 1,
                },
            ],
        },
        {
            orderId: "ORD002",
            customerName: "Trần Thị B",
            deliveryAddress: "TP HCM",
            isPaid: false,
            items: [
                {
                    product: { id: "P03", name: "Áo khoác", price: 700000 },
                    quantity: 1,
                    note: "size M",
                },
            ],
        },
    ],
};
function calculateOrderTotal(order) {
    return order.items.reduce((total, item) => {
        return total + item.product.price * item.quantity;
    }, 0);
}
function calculateInvoiceTotal(invoice) {
    return invoice.orders.reduce((total, order) => {
        return total + calculateOrderTotal(order);
    }, 0);
}
function printInvoice(invoice) {
    console.log(`
HÓA ĐƠN: #${invoice.invoiceId} - Ngày tạo: ${invoice.createdAt.toISOString().split("T")[0]}
-----------------------------------------------------------${invoice.orders
        .map((order) => `
ĐƠN HÀNG: #${order.orderId} - ${order.customerName}
${order.items
        .map((item) => {
        const total = item.product.price * item.quantity;
        const noteText = item.note ? ` (note: ${item.note})` : "";
        return `- ${item.product.name} x ${item.quantity} -> ${total.toLocaleString()} VND${noteText}`;
    })
        .join("\n")}
Tổng đơn: ${calculateOrderTotal(order).toLocaleString()} VND
Trạng thái: ${order.isPaid ? "ĐÃ THANH TOÁN" : "CHƯA THANH TOÁN"}`)
        .join("\n")}
>> Tổng cộng hóa đơn: ${calculateInvoiceTotal(invoice).toLocaleString()} VND
`);
}
printInvoice(invoice);
