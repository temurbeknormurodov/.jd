import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

function SingleProduct() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [mainImage, setMainImage] = useState("");
  const [error, setError] = useState(false);

  useEffect(() => {
    fetch(`https://api.escuelajs.co/api/v1/products/${id}`)
      .then(res => res.json())
      .then(data => {
        setProduct(data);
        setMainImage(data.images?.[0] || "");
      })
      .catch(() => setError(true));
  }, [id]);

  if (error) return <p>Ошибка загрузки товара.</p>;
  if (!product) return <p>Загрузка...</p>;

  return (
    <div style={{ padding: "40px", maxWidth: "900px", margin: "0 auto" }}>
      {/* Название */}
      <h1 style={{ fontSize: "32px", marginBottom: "20px" }}>{product.title}</h1>

      <div style={{ display: "flex", gap: "30px" }}>
        {/* Фото */}
        <div>
          <img
            src={mainImage}
            alt={product.title}
            width={400}
            style={{
              borderRadius: "10px",
              objectFit: "cover",
              border: "1px solid #ddd"
            }}
          />

          <div style={{ display: "flex", marginTop: "15px", gap: "10px" }}>
            {product.images?.map((img, index) => (
              <img
                key={index}
                src={img}
                width={70}
                height={70}
                onClick={() => setMainImage(img)}
                style={{
                  border: img === mainImage ? "2px solid black" : "1px solid #ccc",
                  cursor: "pointer",
                  borderRadius: "8px",
                  objectFit: "cover",
                }}
              />
            ))}
          </div>
        </div>

        {/* Информация */}
        <div>
          <p style={{ fontSize: "24px" }}>
            <strong>Цена:</strong> ${product.price}
          </p>

          <p style={{ fontSize: "18px" }}>
            <strong>Категория:</strong> {product.category?.name}
          </p>

          <p style={{ marginTop: "20px", lineHeight: "1.5" }}>
            <strong>Описание:</strong><br />
            {product.description}
          </p>

          <button
            style={{
              marginTop: "20px",
              padding: "12px 22px",
              fontSize: "18px",
              background: "black",
              color: "white",
              border: "none",
              cursor: "pointer",
              borderRadius: "8px",
            }}
          >
            Добавить в корзину
          </button>
        </div>
      </div>
    </div>
  );
}

export default SingleProduct;
