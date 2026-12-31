import Product from "./Product.jsx";

function ProductTab(props) {
  let features = ["hi-tech", "durable", "fast"];
  let options = { a: "hi- tech", b: "durable", c: "fast" };
  console.log(props);
  return (
    <>
      <Product
        title="phone"
        price={30000}
        features={features}
        features2={options}
      />
      <Product title="laptop" price={40000} />
      <Product title="pen" price={1} />
    </>
  );
}
export default ProductTab;
