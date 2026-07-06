import { useState, useEffect } from 'react';
import api from '../api/axiosConfig';
import { Search, Plus } from 'lucide-react';

export default function Products() {
  const [products, setProducts] = useState([]);
  const [page, setPage] = useState(0);
  const [totalPages, setTotalPages] = useState(1);
  const [search, setSearch] = useState('');
  
  useEffect(() => {
    fetchProducts();
  }, [page]);

  const fetchProducts = async () => {
    try {
      const res = await api.get(`/products?page=${page}&size=10&sortBy=id`);
      setProducts(res.data?.content || []);
      setTotalPages(res.data?.totalPages || 1);
    } catch (error) {
      console.error(error);
    }
  };

  const handleSearch = async () => {
    if (!search) {
      fetchProducts();
      return;
    }
    try {
      const res = await api.get(`/products/search?name=${search}`);
      setProducts(res.data || []);
      setTotalPages(1);
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div>
      <div className="page-header">
        <h1>Products</h1>
        <button style={{ width: 'auto', display: 'flex', alignItems: 'center', gap: '8px' }}>
          <Plus size={18} /> Add Product
        </button>
      </div>

      <div className="glass-card" style={{ padding: '1.5rem' }}>
        <div style={{ display: 'flex', gap: '1rem', marginBottom: '1.5rem' }}>
          <input 
            type="text" 
            placeholder="Search products by name..." 
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
            style={{ margin: 0 }}
          />
          <button onClick={handleSearch} style={{ width: 'auto', background: 'rgba(255,255,255,0.1)' }}>
            <Search size={18} />
          </button>
        </div>

        <table>
          <thead>
            <tr>
              <th>SKU</th>
              <th>Name</th>
              <th>Category ID</th>
              <th>Price</th>
              <th>Quantity</th>
            </tr>
          </thead>
          <tbody>
            {products.map(p => (
              <tr key={p.id}>
                <td>{p.sku}</td>
                <td>{p.name}</td>
                <td>{p.categoryId}</td>
                <td>${p.price.toFixed(2)}</td>
                <td>
                  <span className="badge" style={{ background: p.quantity > 10 ? 'rgba(16, 185, 129, 0.2)' : 'rgba(239, 68, 68, 0.2)', color: p.quantity > 10 ? 'var(--success-color)' : 'var(--error-color)' }}>
                    {p.quantity}
                  </span>
                </td>
              </tr>
            ))}
            {products.length === 0 && (
              <tr>
                <td colSpan="5" style={{ textAlign: 'center', padding: '2rem', color: 'var(--text-muted)' }}>No products found.</td>
              </tr>
            )}
          </tbody>
        </table>

        {totalPages > 1 && (
          <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '1rem', marginTop: '1.5rem' }}>
            <button 
              onClick={() => setPage(p => Math.max(0, p - 1))} 
              disabled={page === 0}
              style={{ width: 'auto', background: 'rgba(255,255,255,0.1)' }}
            >
              Previous
            </button>
            <span style={{ color: 'var(--text-muted)' }}>
              Page {page + 1} of {totalPages}
            </span>
            <button 
              onClick={() => setPage(p => Math.min(totalPages - 1, p + 1))} 
              disabled={page === totalPages - 1}
              style={{ width: 'auto', background: 'rgba(255,255,255,0.1)' }}
            >
              Next
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
