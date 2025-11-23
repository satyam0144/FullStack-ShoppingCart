import { useEffect, useState } from 'react';
import { getItems, addToCart, createOrder, getCarts, getOrders } from '../api';
import api from '../api';
import axios from 'axios';

const ItemList = () => {
  const [items, setItems] = useState([]);
  const [myUserId, setMyUserId] = useState(null);
  const [myCartId, setMyCartId] = useState(null);
  
  const username = localStorage.getItem('username');

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      
      const itemsRes = await getItems();
      setItems(itemsRes.data);

    
      const usersRes = await api.get('/users');
      const me = usersRes.data.find(u => u.username === username);
      if (me) {
        setMyUserId(me.id);
        
    
        fetchMyCart(me.id);
      }
    } catch (err) {
      console.error("Error fetching data", err);
    }
  };

  const fetchMyCart = async (userId) => {
    try {
      const cartsRes = await getCarts();
   
      const cart = cartsRes.data.find(c => c.user_id === userId && c.status !== 'ordered');
      if (cart) {
        setMyCartId(cart.id);
      }
    } catch (err) {
      console.error("Error fetching carts", err);
    }
  };

  const handleAddToCart = async (item) => {
    try {
      await addToCart(item.id);
      alert(`Added ${item.name} to cart!`);
    
      if (!myCartId && myUserId) {
        fetchMyCart(myUserId);
      }
    } catch (err) {
      alert('Failed to add to cart');
    }
  };

  const handleCheckout = async () => {
    if (!myCartId) {
      alert('No active cart to checkout');
      return;
    }
    try {
      await createOrder(myCartId);
      alert('Order successful');
      setMyCartId(null); 
    } catch (err) {
      alert('Checkout failed: ' + (err.response?.data?.error || err.message));
    }
  };

  const handleShowCart = async () => {
    try {
      const cartsRes = await getCarts();
      const cart = cartsRes.data.find(c => c.user_id === myUserId && c.status !== 'ordered');
      if (cart && cart.items) {
        const itemDetails = cart.items.map(i => `Item ID: ${i.id}, Name: ${i.name}`).join('\n');
        alert(`Cart ID: ${cart.id}\nItems:\n${itemDetails}`);
      } else {
        alert('Cart is empty');
      }
    } catch (err) {
        alert('Error fetching cart');
    }
  };

  const handleShowOrders = async () => {
    try {
      const ordersRes = await getOrders();
      const myOrders = ordersRes.data.filter(o => o.user_id === myUserId);
      const orderIds = myOrders.map(o => o.id).join(', ');
      alert(`Placed Order IDs: ${orderIds}`);
    } catch (err) {
        alert('Error fetching orders');
    }
  };

  return (
    <div>
      <div className="header">
        <h2>Items</h2>
        <div>
          <button onClick={handleShowCart}>Cart</button>
          <button onClick={handleShowOrders}>Order History</button>
          <button onClick={handleCheckout} style={{backgroundColor: '#28a745'}}>Checkout</button>
          <button onClick={() => {
            localStorage.removeItem('token');
            localStorage.removeItem('username');
            window.location.reload();
          }} style={{backgroundColor: '#dc3545'}}>Logout</button>
        </div>
      </div>

      <div className="item-list">
        {items.map(item => (
          <div key={item.id} className="item-card">
            <h3>{item.name}</h3>
            <p>{item.status}</p>
            <button onClick={() => handleAddToCart(item)}>Add to Cart</button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ItemList;

