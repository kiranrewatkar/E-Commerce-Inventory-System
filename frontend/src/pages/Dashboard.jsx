import { useState, useEffect } from 'react';
import api from '../api/axiosConfig';
import { Package, Tags } from 'lucide-react';

export default function Dashboard() {
  const [stats, setStats] = useState({ products: 0, categories: 0 });
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const [productsRes, categoriesRes] = await Promise.all([
          api.get('/products?size=1'),
          api.get('/categories')
        ]);
        
        setStats({
          products: productsRes.data?.totalElements || 0,
          categories: categoriesRes.data?.length || 0
        });
      } catch (error) {
        console.error("Failed to fetch stats", error);
      } finally {
        setIsLoading(false);
      }
    };
    fetchStats();
  }, []);

  return (
    <div>
      <div className="page-header">
        <h1>Dashboard Overview</h1>
      </div>
      
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
        
        <div className="glass-card" style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
          <div style={{ background: 'rgba(79, 70, 229, 0.2)', padding: '1.5rem', borderRadius: '12px' }}>
            <Package size={32} color="var(--primary-color)" />
          </div>
          <div>
            <h3 style={{ margin: 0, color: 'var(--text-muted)' }}>Total Products</h3>
            <p style={{ margin: '0.5rem 0 0 0', fontSize: '2rem', fontWeight: 'bold' }}>
              {isLoading ? '...' : stats.products}
            </p>
          </div>
        </div>

        <div className="glass-card" style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
          <div style={{ background: 'rgba(16, 185, 129, 0.2)', padding: '1.5rem', borderRadius: '12px' }}>
            <Tags size={32} color="var(--success-color)" />
          </div>
          <div>
            <h3 style={{ margin: 0, color: 'var(--text-muted)' }}>Categories</h3>
            <p style={{ margin: '0.5rem 0 0 0', fontSize: '2rem', fontWeight: 'bold' }}>
              {isLoading ? '...' : stats.categories}
            </p>
          </div>
        </div>

      </div>
    </div>
  );
}
