import React, { useState, useEffect } from 'react';


const GRAPHQL_ENDPOINT = "http://localhost:4000/";

function App() {
  const [products, setProducts] = useState([]);
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [loading, setLoading] = useState(false);

  // 1. Query Operation
  const fetchProducts = async () => {
    setLoading(true);
    const query = `
      query {
        products {
          id
          name
          price
          category
        }
      }
    `;

    try {
      const response = await fetch(GRAPHQL_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ query }),
      });
      const result = await response.json();
      if(result.data) {
        setProducts(result.data.products);
      }
    } catch (error) {
      console.error("Error fetching data:", error);
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  // 2. Mutation Operation
  const handleAddProduct = async (e) => {
    e.preventDefault();
    const mutation = `
      mutation CreateProduct($input: ProductInput!) {
        createProduct(input: $input) {
          id
          name
        }
      }
    `;

    const variables = {
      input: {
        name: name,
        category: "General",
        price: parseFloat(price)
      }
    };

    try {
      await fetch(GRAPHQL_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ query: mutation, variables }),
      });
      fetchProducts();
      setName("");
      setPrice("");
    } catch (error) {
      console.error("Error creating product:", error);
    }
  };

  return (
    <div style={{ padding: "40px", fontFamily: "Segoe UI, sans-serif", maxWidth: "800px", margin: "0 auto" }}>
      <h1 style={{ borderBottom: "2px solid #333", paddingBottom: "10px" }}>🛒 Product Catalog (GraphQL)</h1>

      {/* Form Input */}
      <div style={{ backgroundColor: "#f4f4f4", padding: "20px", borderRadius: "8px", marginBottom: "30px" }}>
        <h3>Add New Product</h3>
        <form onSubmit={handleAddProduct} style={{ display: "flex", gap: "10px" }}>
          <input 
            type="text" 
            placeholder="Product Name" 
            value={name} 
            onChange={(e) => setName(e.target.value)} 
            required 
            style={{ padding: "10px", flex: 2 }}
          />
          <input 
            type="number" 
            placeholder="Price" 
            value={price} 
            onChange={(e) => setPrice(e.target.value)} 
            required 
            style={{ padding: "10px", flex: 1 }}
          />
          <button type="submit" style={{ padding: "10px 20px", background: "#007BFF", color: "white", border: "none", borderRadius: "4px", cursor: "pointer" }}>
            Save Product
          </button>
        </form>
      </div>

      {/* List Products */}
      <h3>Current Inventory</h3>
      {loading ? <p>Loading...</p> : (
        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead>
            <tr style={{ textAlign: "left", background: "#eee" }}>
              <th style={{ padding: "10px" }}>Name</th>
              <th style={{ padding: "10px" }}>Category</th>
              <th style={{ padding: "10px" }}>Price</th>
            </tr>
          </thead>
          <tbody>
            {products.map((p) => (
              <tr key={p.id} style={{ borderBottom: "1px solid #ddd" }}>
                <td style={{ padding: "10px" }}>{p.name}</td>
                <td style={{ padding: "10px" }}>
                  <span style={{ background: "#e0e0e0", padding: "2px 8px", borderRadius: "10px", fontSize: "12px" }}>{p.category}</span>
                </td>
                <td style={{ padding: "10px" }}>Rp {p.price.toLocaleString()}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
export default App;