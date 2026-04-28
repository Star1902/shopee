import * as cartService from "./services/cart.js";
import createItem from "./services/item.js";

const myCart = [];
const myWhishList = [];

console.log("Bem-vindo ao seu carrinho de compras!");


const item1 = await createItem("Fone de ouvido Bluetooth", 89.90, 1);
const item2 = await createItem("Teclado mecânico RGB", 249.99, 3);

await cartService.addItem(myCart, item1);
await cartService.addItem(myCart, item2);

await cartService.removeItem(myCart, item2);
await cartService.removeItem(myCart, item2);
await cartService.removeItem(myCart, item2);

await cartService.displaycart(myCart);

await cartService.calculateTotal(myCart);