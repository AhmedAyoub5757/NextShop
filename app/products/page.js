// app/products/page.js
'use client';

import { useSearchParams, usePathname, useRouter } from 'next/navigation';
// import { products } from '../../data/products';
import { products } from '../data/products';
import ProductCard from '../components/ProductCard';
import '../styles/products.css';
import { useEffect } from 'react';

export default function ProductsPage() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();

  const search = searchParams.get('search') || '';
  const category = searchParams.get('category') || '';
  const sort = searchParams.get('sort') || '';
  const page = parseInt(searchParams.get('page') || '1', 10);

  const perPage = 6;

  // Derive unique categories
  const categories = Array.from(new Set(products.map((p) => p.category)));

  // Filtering
  let filtered = products.filter((p) =>
    p.name.toLowerCase().includes(search.toLowerCase())
  );
  if (category) filtered = filtered.filter((p) => p.category === category);

  // Sorting
  if (sort === 'price-asc') filtered = filtered.slice().sort((a, b) => a.price - b.price);
  if (sort === 'price-desc') filtered = filtered.slice().sort((a, b) => b.price - a.price);

  // Pagination
  const totalPages = Math.max(1, Math.ceil(filtered.length / perPage));
  const safePage = Math.min(Math.max(1, isNaN(page) ? 1 : page), totalPages);
  const paginated = filtered.slice((safePage - 1) * perPage, safePage * perPage);

  const handleChange = (key, value) => {
    const params = new URLSearchParams(searchParams.toString());
    if (value && value !== '') params.set(key, value);
    else params.delete(key);

    // If changing filters, reset to page 1
    if (key !== 'page') params.set('page', '1');

    const q = params.toString();
    router.push(`${pathname}${q ? '?' + q : ''}`);
  };

  // small effect to smooth-scroll to top on page change
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [safePage, category, sort, search]);

  return (
    <div className="products-page container-wide">
      <div className="controls-card">
        <div className="controls-row">
          <input
            className="search-input"
            type="text"
            placeholder="Search products..."
            value={search}
            onChange={(e) => handleChange('search', e.target.value)}
            aria-label="Search products"
          />

          <select value={category} onChange={(e) => handleChange('category', e.target.value)}>
            <option value="">All Categories</option>
            {categories.map((c) => <option key={c} value={c}>{c}</option>)}
          </select>

          <select value={sort} onChange={(e) => handleChange('sort', e.target.value)}>
            <option value="">Sort</option>
            <option value="price-asc">Price low → high</option>
            <option value="price-desc">Price high → low</option>
          </select>

          <div className="results-meta">
            <div>{filtered.length} result{filtered.length !== 1 ? 's' : ''}</div>
            <div>Page {safePage} / {totalPages}</div>
          </div>
        </div>
      </div>

      <div className="product-grid">
        {paginated.length === 0 ? (
          <div className="empty">No products found. Try clearing filters.</div>
        ) : (
          paginated.map((p) => <ProductCard key={p.id} product={p} />)
        )}
      </div>

      <div className="pagination">
        <button
          className="page-btn"
          disabled={safePage <= 1}
          onClick={() => handleChange('page', String(safePage - 1))}
        >
          Prev
        </button>

        {Array.from({ length: totalPages }, (_, i) => {
          const pageNum = i + 1;
          return (
            <button
              key={i}
              className={`page-num ${safePage === pageNum ? 'active' : ''}`}
              onClick={() => handleChange('page', String(pageNum))}
            >
              {pageNum}
            </button>
          );
        })}

        <button
          className="page-btn"
          disabled={safePage >= totalPages}
          onClick={() => handleChange('page', String(safePage + 1))}
        >
          Next
        </button>
      </div>
    </div>
  );
}
