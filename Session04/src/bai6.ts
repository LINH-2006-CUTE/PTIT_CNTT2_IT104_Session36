type Category = {
  id: string;
  name: string;
};

type Product = {
  name: string;
  price: number;
  category: Category;
  discount?: number; 
};


function getFinalPrice(product: Product): number {
  if (product.discount) {
    return product.price - product.discount;
  }
  return product.price;
}

function printProduct(product:Product): void {
  console.log(`Tên: ${product.name}`);
  console.log(`Giá gốc: ${product.price.toLocaleString()} VND`);
  if (product.discount) {
    console.log(`Giá sau giảm:${getFinalPrice(product).toLocaleString()} VND`);
  } else {
    console.log("Sản phẩm không có giảm giá");
  }
  console.log(`Danh mục: ${product.category.name}`);
}


const listProduct: Product[] = [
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

