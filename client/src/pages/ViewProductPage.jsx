import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import { useState, useEffect } from "react";

const getProduct = async (id) => {
  const response = await axios.get(`http://localhost:4001/products/${id}`);
  return response.data.data;
};

function ViewProductPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isError, setIsError] = useState(false);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        setIsLoading(true);
        setIsError(false);
        const productData = await getProduct(id);
        setProduct(productData);
        setIsLoading(false);
      } catch (error) {
        setIsError(true);
        setIsLoading(false);
        console.error("Error fetching product:", error);
      }
    };
    fetchProduct();
  }, [id]);

  if (isLoading) {
    return <div><h1>Loading...</h1></div>;
  }

  if (isError || !product) {
    return (
      <div>
        <h1>Error loading product</h1>
        <button onClick={() => navigate("/")}>Back to Home</button>
      </div>
    );
  }

  return (
    <div>
      <h1>View Product Page</h1>
      <div className="view-product-container">
        <h2>{product.name}</h2>
        <p>{product.description}</p>
        <p>{product.price}</p>
        <img src={product.image} alt={product.name} />
      </div>
      <button onClick={() => navigate("/")}>Back to Home</button>
    </div>
  );
}

export default ViewProductPage;
