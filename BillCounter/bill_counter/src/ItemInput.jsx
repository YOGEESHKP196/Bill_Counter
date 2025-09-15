import './App.css';

function ItemInput({productName,productQTY, ProductPrice, setProductName, setProductQTY, setProductPrice, handleAddButton }){
    return(
        <>
        <div className="itemInput">
      <div className="productNameBox">
        <label htmlFor="productname">Product Name: </label>
        <input type="text" name="productname" value={productName} onChange={(e)=>(setProductName(e.target.value))}/>
      </div>
      <div className="productQTY">
        <label htmlFor="productQTY">QTY: </label>
        <input type="number" name="productQTY" value={productQTY} onChange={(e)=>(setProductQTY(e.target.value))}/>
      </div>
      <div className="productPriceBox">
        <label htmlFor="productPrice">Price: </label>
        <input type="number" name="productPrice" value={ProductPrice} onChange={(e)=>(setProductPrice(e.target.value))}/>
      </div>
      <div className="totalAmount">
        <p><b>Total: </b>Rs.{ProductPrice*productQTY}</p>
      </div>
      <div className="addItemBox">
        <button onClick={handleAddButton}>Add Item</button>
      </div>
    </div>
        </>
    );
}
export default ItemInput;
