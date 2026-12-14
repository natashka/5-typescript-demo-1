import { HttpRequestBuilder } from "../12-builder/hw12.js";

interface Product {
  id: number;
  title: string;
  description: string;
}

interface IProductInfo {
  getInfo(url: string, id: number): Promise<Product>;
}

class ProductInfo implements IProductInfo {
  async getInfo(url: string, id: number):Promise<Product> {
    let product: Product = await new HttpRequestBuilder()
      .setUrl(`${url}/${id}`)
      .setType("GET")
      .setHeader("Accept", "application/json")
      .setHeader("Content-Type", "application/json")
      .exec();
    console.log(`Product info: ${product.id} ${product.title} - ${product.description}`);
    return product;
  }
}

class ProductInfoProxy implements IProductInfo {
  constructor(private productInfo: IProductInfo) {
  }

  async getInfo(url: string, id: number):Promise<Product> {
    if (id <= 10) {
      return this.productInfo.getInfo(url, id);
    } else {
      throw new Error(`Product with id ${id} not available.`);
    }
  }
}

const prod: ProductInfo = new ProductInfo();
const prodProxy: ProductInfoProxy = new ProductInfoProxy(prod);

await prodProxy.getInfo("https://dummyjson.com/products", 1);

