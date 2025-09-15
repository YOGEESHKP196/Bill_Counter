import {useState} from "react";
import './App.css';
import AllProducts from "./AllProducts";
import ItemInput from "./ItemInput";
import GeneratedBills from "./GeneratedBills";
function App(){
  const [customerName, setCustomerName] = useState("");
  const [customerPhone, setCustomerPhone] = useState("+91");
  
  const [productName, setProductName] = useState("");
  const [productQTY, setProductQTY] = useState(0);
  const [ProductPrice, setProductPrice]=useState(0);

  const [productList, setProductList] = useState([]);

  const [showGeneratedBill, setShowGeneratedBills] = useState(false);

  const resetBills = () => {
    setCustomerName("");
    setCustomerPhone("+91");
    setProductList([]);
    setProductName("");
    setProductQTY(0);
    setProductPrice(0);
    setShowGeneratedBills(false);
  }

  const handleGeneratedBills = () => {
    if(!showGeneratedBill){
      setShowGeneratedBills(true);
    }
  }

  const handleAddButton = () => {
    let obj1 = {
      productName: productName,
      qty: productQTY,
      total:ProductPrice*productQTY
    }
    setProductList([...productList, obj1]);
    setProductName("");
    setProductQTY(0);
    setProductPrice(0);
  }
  return(
    <>
    <h1>Billing Counter</h1>
    <div className="customerDetails">
      <div className="customerName">
        <label htmlFor="name">Customer Name: </label>
        <input type="text" name="name" value={customerName} onChange={(e)=>(setCustomerName(e.target.value))}/>
      </div>
      <div className="customerPhone">
        <label htmlFor="contact">Customer Phone: </label>
        <input type="phone" name="contact" value={customerPhone} onChange={(e)=>(setCustomerPhone(e.target.value))}/>
      </div>
    </div>
    {productList.length>0&&
    <AllProducts productList={productList} handleGeneratedBills={handleGeneratedBills}/>}
    
    <ItemInput productName={productName} productQTY={productQTY} ProductPrice={ProductPrice} setProductName={setProductName} setProductQTY={setProductQTY} setProductPrice={setProductPrice} handleAddButton={handleAddButton} />
    
    {showGeneratedBill&& 
    <GeneratedBills customerName={customerName} customerPhone={customerPhone} resetBills={resetBills} productList={productList}/>}
    </>
  );
}
export default App;
