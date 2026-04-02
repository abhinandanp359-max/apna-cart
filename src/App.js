import React, { useState } from "react";
import Navbar from "./components/Navbar";
import ProductList from "./components/ProductList";
import Footer from "./components/Footer";
import AddItem from "./components/AddItem";

// 👉 Default images (optional)
import Laptop from "./images/Laptop.jpg";
import mobile from "./images/mobile.jpg";
import headphone from "./images/headphone.jpg";

function App() {

  const [productList, setProductList] = useState([
    {
      id: 1,
      name: "Lenova",
      price: 60000,
      quantity: 0,
      image: Laptop
    },
    {
      id: 2,
      name: "I Phone 17 pro max",
      price: 20000,
      quantity: 0,
      image: mobile
    },
    {
      id: 3,
      name: "Headphone",
      price: 3000,
      quantity: 0,
      image: headphone
    }
  ]);

  const [totalAmount, setTotalAmount] = useState(0);

  // ✅ Increase quantity
  const incrementQuantity = (index) => {
    let newProductList = [...productList];
    newProductList[index].quantity++;

    setProductList(newProductList);
    setTotalAmount(totalAmount + newProductList[index].price);
  };

  // ✅ Decrease quantity
  const decrementQuantity = (index) => {
    let newProductList = [...productList];

    if (newProductList[index].quantity > 0) {
      newProductList[index].quantity--;
      setTotalAmount(totalAmount - newProductList[index].price);
    }

    setProductList(newProductList);
  };

  // ✅ Remove item
  const removeItem = (index) => {
    let newProductList = [...productList];

    setTotalAmount(
      totalAmount -
      newProductList[index].quantity * newProductList[index].price
    );

    newProductList.splice(index, 1);
    setProductList(newProductList);
  };

  // ✅ Reset all
  const reset = () => {
    const newList = productList.map((p) => ({
      ...p,
      quantity: 0
    }));

    setProductList(newList);
    setTotalAmount(0);
  };

  // 🔥 ADD ITEM (IMAGE UPLOAD VERSION)
  const addItemHandler = (name, price, image) => {
    let newProductList = [...productList];

    newProductList.push({
      id: newProductList.length + 1,
      name: name,
      price: Number(price),
      quantity: 0,
      image: image   // ✅ IMPORTANT (already URL from upload)
    });

    setProductList(newProductList);
  };

  return (
    <>
      <Navbar />

      <main className="container mt-5">
        <AddItem addItem={addItemHandler} />

        <ProductList
          products={productList}
          incrementQuantity={incrementQuantity}
          decrementQuantity={decrementQuantity}
          removeItem={removeItem}
        />
      </main>

      <Footer totalAmount={totalAmount} reset={reset} />
    </>
  );
}

export default App;