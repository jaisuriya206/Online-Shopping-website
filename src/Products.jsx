import "./Products.css";

function Products({ items, setItems }) {

  function deleteItem(id) {
    setItems(items.filter(item => item.id !== id));
  }

  function updateItem(id) {
    const newPrice = prompt("Enter new price");
    if (newPrice) {
      setItems(

        items.map(item =>
          item.id === id ? { ...item, price: newPrice } : item
        )
      );
    }
  }

  return (
    <div>

      <center><h2>Product Cards</h2></center>
      <div className="card-container">
        {items.map(item => (
          <div className="card" key={item.id}>
            <img src={item.image} />
            <h4>{item.name}</h4>
            <p>₹{item.price}</p>
            <button onClick={() => updateItem(item.id)}>Update</button>
            <button onClick={() => deleteItem(item.id)}>Delete</button>
          </div>
        ))}
      </div>

      <center><h2>Product Table</h2></center>
      <table>
        <thead>
          <tr>
            <th>Image</th>
            <th>Name</th>
            <th>Price</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {items.map(item => (
            <tr key={item.id}>
              <td><img src={item.image} width="50" /></td>
              <td>{item.name}</td>
              <td>₹{item.price}</td>
              <td>
                <button onClick={() => updateItem(item.id)}>Update</button>
                <button onClick={() => deleteItem(item.id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

    </div>
  );
}

export default Products;

