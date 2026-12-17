
"use client";
import { useEffect,useState } from 'react';
import Link from 'next/link';
import './App.css' ;
import { Button } from "@/components/ui/button";

function App(){
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [cart, setCart] = useState([]);
   
  useEffect(() => {
    fetch('https://dummyjson.com/products')
    .then(response => response.json())
    .then(data => {
      setProducts(data.products);
      setLoading(false);
    })
     .catch(error => {
      console.log(error);
      setLoading(false);
     })
    }, []);
    return(
      <div>
        <h1>My Product Store</h1>
        <input
           type="text"
           placeholder="search products..."
           value={search}
           onChange={(e) => setSearch(e.target.value)}
           />
        <h2>My cart: {cart.length}</h2>
        <div className="cart">
          <h2>Cart Items</h2>
          <h3>Total: ${cart.reduce((total, item) => total + item.price, 0).toFixed(2)}</h3>
          <button
              onClick={() => {
                if (cart.lenghth ===0){
                  alert("Your cart is empty!");
                }else{
                  alert("Order placed successfully!");
                  setCart([]);
                }
              }}
               >
                Checkout
               </button>
          {cart.map((item, index) => (
            <div  className= "cart-item" key={index}>
              <p>{item.title} - ${item.price}</p>
              <div className="cart-controls">
              
              <button onClick={() => {
                setCart(cart.map((cartItem, i) => 
                   i === index
                     ?{ ...cartItem,quantity: (cartItem.quantity || 1) +1 }
                       : cartItem
                ));
              }}>
                +
              </button>

              <span> {item.quantity || 1}</span>

              <button onClick={() => {
                 if((item.quantity || 1) > 1 ) {
                  setCart(cart.map((cartItem, i) =>
                    i === index
                  ? { ...cartItem, quantity: cartItem.quantity - 1}
                  : cartItem
                ));
              } else {
                setCart(cart.filter((_, i) => i !== index));
              }
            }}>
              -
            </button>
              
            
        
              <button onClick={() => {

              setCart(cart.filter((_, i) => i !== index));
              }}>
                Remove
                </button>
                </div>
        
        </div>
          ))}
          </div>

        {loading ? (
          <p>Loading products...</p>
        ) : (
          <div className="products">
            {products
                     .filter((product) =>
                      product.title.toLowerCase().includes(search.toLowerCase())
                    )
                    .map((product) =>(
              <div key={product.id} className="product">
                <img src ={product.thumbnail} alt={product.title} />
                <h3>{product.title}</h3>
                <p>${product.price}</p>

                <Button
                 nativeButton={false}                
                   render={<Link href={`/products/${product.id}`} />}
                    className="details-button"
                    >
                      View Details
                    </Button>
                
                <Button onClick={() => {
                  const existing = cart.find(item => item.id === product.id);
                  
                  if (existing) {
                    setCart(cart.map(item =>
                      item.id === product.id
                      ? { ...item,quantity: (item.quantity || 1) + 1}
                      :item
                    ));
                  } else {
                    setCart([...cart,{ ...product, quantity: 1 }]);
                  }
                }}> 
                Add to cart 
                </Button>
                </div>
            ))}
            </div>
        )}
        </div>
    );
      }
    

  export default App;
            
        
  
