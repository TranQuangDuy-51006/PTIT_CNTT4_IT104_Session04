interface Product {
  id: string;

  name: string;

  price: number;

  category: {
    id: string;

    name: string;
  };

  discount?: number; // optional
}
const listProduct: Product[] = [
  {
    id: "P1",
    name: "Mũ (vua ngựa)",
    price: 100000,
    category: {
      id: "C1",
      name: "Thời trang",
    },
    discount: 0.1,
  },
  {
    id: "P2",
    name: "Điện thoại",
    price: 20000000,
    category: {
      id: "C2",
      name: "Điện tử",
    },
  },
  {
    id: "P3",
    name: "Chảo",
    price: 200000,
    category: {
      id: "C1",
      name: "Đồ da dụng",
    },
  },
];

function getFinalPrice(product: Product): number {
  let price = 0;
  if (product.discount) {
    price = product.price * product.discount;
  }
  return product.price - price;
}

function printProductInfo(product: Product): void {
  console.log(`
          Tên: ${product.name}
          Giá gốc: ${product.price.toLocaleString()} VND
          Giá sau giảm: ${getFinalPrice(product).toLocaleString()} VND
          Danh mục: ${product.category.name}
          `);
}

listProduct.forEach((value) => {
  printProductInfo(value);
});
