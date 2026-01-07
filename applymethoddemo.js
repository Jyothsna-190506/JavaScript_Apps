//Apply mrthod demo
const productInfo = {
  ProductDetails: function (rating, price) {
    return this.pid + " " + this.pname + " " + rating + " " + price;
  },
};
const product1 = { pid: 101, pname: "laptop" };
console.log(productInfo.ProductDetails.apply(product1, [4.5, 45000]));
