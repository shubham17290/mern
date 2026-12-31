import "./Product.css";

function Product({ title, price, features, features2 } = {}) {
  let isDiscount = price > 30000 ? "Discount of 5%" : "";
  console.log(features);

  const featureList = Array.isArray(features) ? features : [];
  const productClasses = ["Product"];
  if (featureList.includes("hi-tech") || featureList.includes("fast")) {
    productClasses.push("Product--tech");
  }
  if (featureList.includes("durable")) {
    productClasses.push("Product--durable");
  }
  if (featureList.includes("fast") && !featureList.includes("hi-tech")) {
    productClasses.push("Product--fast");
  }
  if (
    featureList.length > 1 &&
    featureList.some((f) => !["hi-tech", "durable", "fast"].includes(f))
  ) {
    productClasses.push("Product--mixed");
  }

  const featuresText = Array.isArray(features)
    ? features.join(", ")
    : features;
  const features2Text =
    features2 && typeof features2 === "object"
      ? Object.values(features2).join(", ")
      : features2;

  return (
    <div className={productClasses.join(" ")}>
      <h3>{title || "Product"}</h3>
      <h5>price : {price !== undefined ? price : "N/A"}</h5>
      {featuresText !== undefined && <p>{featuresText}</p>}
      {features2Text !== undefined && <p>{features2Text}</p>}
      {isDiscount && <p>{isDiscount}</p>}
    </div>
  );
}

export default Product;
