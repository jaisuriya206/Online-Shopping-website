import { useState } from "react";
import { useNavigate } from "react-router-dom";

function AddProduct({ items, setItems }) {
  const [name, setName] = useState("");
  const navigate = useNavigate();

  function addProduct() {
    setItems([...items, { id: Date.now(), name }]);
    navigate("/products");
  }

  return (
    <div>
         <center> 
             <img src="https://assets.website-files.com/5c5e00c13740ac3e6a7d435c/5ef133228bea240b71db2584_Screen%20Shot%202020-06-22%20at%203.38.05%20PM.png" alt="" width={420} height={120} />
         </center>
      <h3>The term "add product" refers to the process of introducing new items into a commerce, retail, or logistics ecosystem. This process involves data ingestion, categorization, and activation required for sale, storage, and distribution. It encompasses various stages, including data acquisition, normalization, enrichment, and digital asset management,
          which are crucial for operational efficiency and customer experience
      </h3>
      <center><h3>Add Product</h3></center>
      <center><input placeholder="Product name" onChange={(e) => setName(e.target.value)} />
      <button onClick={addProduct}>Add</button></center>
     <center><img src="https://www.geeky-gadgets.com/wp-content/uploads/2019/10/airpods-pro.jpg" alt="" /></center>
           <p>Sellers on Bazaar will continue to enjoy zero referral fees on numerous products across a wide spectrum of categories, and can now benefit from reduction of up to ₹18 in weight handling fees!</p> 
      <h1>Set Product Image:</h1>
      <p>On the right-hand side, find the Product Image meta box.
         Click on Set Product Image to upload a new image or select one from your Media Library.
         This image will serve as the main image for your product, displayed prominently on the product page.</p>
         <h1>Add Product Gallery:</h1>
         <p>Below the Product Image section, you will find the Product Gallery meta box.
            Click on Add Product Gallery Images to upload multiple images that showcase different angles or variations of the product.
            You can reorder these images by dragging and dropping them as needed.</p>
    </div>
  );
}

export default AddProduct;

