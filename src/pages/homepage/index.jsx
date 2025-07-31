import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';

function Homepage() {
  const [products, setProducts] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    fetch('https://api.escuelajs.co/api/v1/products')
      .then(res => res.json())
      .then(data => setProducts(data.slice(0, 30))) 
      .catch(err => console.error(err));
  }, []);

  const handleClick = (id) => {
    navigate(`/product/${id}`);
  };

  return (
    <div className="cards-container">
      {products.map(product => (
        <div
          key={product.id}
          className="card"
          onClick={() => handleClick(product.id)}
          style={{ cursor: 'pointer', border: '1px solid #ccc', margin: '10px', padding: '10px' }}
        >
          <img src={product.images[0]} alt={product.title} width={150} />
          <h3>{product.title}</h3>
          <p>${product.price}</p>
        </div>
      ))}
    </div>
  );
}

export default Homepage;
