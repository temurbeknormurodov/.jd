import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';

function ProductDetail() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);

  useEffect(() => {
    fetch(`https://api.escuelajs.co/api/v1/products/${id}`)
      .then(res => res.json())
      .then(data => setProduct(data))
      .catch(err => console.error(err));
  }, [id]);

  if (!product) return <p>Загрузка...</p>;

  return (
    <div style={{ padding: '20px' }}>
      <h2>{product.title}</h2>
      <img src={product.images[0]} alt={product.title} width={300} />
      <p><strong>Цена:</strong> ${product.price}</p>
      <p><strong>Описание:</strong> {product.description}</p>
      <p><strong>Категория:</strong> {product.category?.name}</p>
    </div>
  );
}

export default ProductDetail;
