interface Product {
  readonly id: string;
  name: string;
  price: number;
}

interface OrderItem {
  product: Product;
  quantity: number;
  note?: string;
}

interface Order {
  orderId: string;
  customerName: string;
  items: OrderItem[];
  deliveryAddress: string;
  isPaid: boolean;
}

interface Invoice {
  invoiceId: string;
  orders: Order[];
  createdAt: Date;
}

const invoice: Invoice = {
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
          product: { id: "P01", name: "Áo balo", price: 250000 },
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

function calculateOrderTotal(order: Order) {
  return order.items.reduce((total, item) => {
    return total + item.product.price * item.quantity;
  }, 0);
}

function calculateInvoiceTotal(invoice: Invoice) {
  return invoice.orders.reduce((total, order) => {
    return total + calculateOrderTotal(order);
  }, 0);
}

function printInvoice(invoice: Invoice) {
  console.log(
    `HÓA ĐƠN: #${invoice.invoiceId} - Ngày tạo: ${
      invoice.createdAt.toISOString().split("T")[0]
    }`
  );
  console.log("--------------------------------------");

  invoice.orders.forEach((order) => {
    console.log(`\nĐƠN HÀNG: #${order.orderId} - ${order.customerName}`);

    order.items.forEach((item) => {
      const total = item.product.price * item.quantity;
      const noteText = item.note ? ` (note: ${item.note})` : "";
      console.log(
        `- ${item.product.name} x ${
          item.quantity
        } -> ${total.toLocaleString()} VND${noteText}`
      );
    });

    console.log(
      `\nTổng đơn: ${calculateOrderTotal(order).toLocaleString()} VND`
    );
    console.log(
      `\nTrạng thái: ${order.isPaid ? "ĐÃ THANH TOÁN" : "CHƯA THANH TOÁN"}`
    );
  });

  console.log(
    `\n>> Tổng cộng hóa đơn: ${calculateInvoiceTotal(
      invoice
    ).toLocaleString()} VND`
  );
}

printInvoice(invoice);
