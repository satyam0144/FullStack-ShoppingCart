import { useState, useEffect } from 'react';
import Login from './components/Login';
import ItemList from './components/ItemList';

function App() {
  const [token, setToken] = useState(localStorage.getItem('token'));
  const [username, setUsername] = useState(localStorage.getItem('username'));

  useEffect(() => {
    const storedToken = localStorage.getItem('token');
    if (storedToken) {
      setToken(storedToken);
    }
  }, []);

  const handleLogin = (newToken, user) => {
    setToken(newToken);
    setUsername(user);
    localStorage.setItem('token', newToken);
    localStorage.setItem('username', user);
  };

  return (
    <div className="container">
      <h1 style={{textAlign: 'center'}}>My E-Commerce Store</h1>
      {!token ? (
        <Login onLogin={handleLogin} />
      ) : (
        <ItemList />
      )}
    </div>
  );
}

export default App;

