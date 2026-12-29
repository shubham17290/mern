import Product from "./Product.jsx";

function ProductTab(props) {
  console.log(props);
  return (
    <>
      <Product title="phone" price="30,000" />
      <Product title="laptop" price="40,000" />
      <Product title="pen" price="10" />
      <Product />
    </>
  );
}
export default ProductTab;
