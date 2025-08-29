// app/components/ProductCard.js
'use client';

export default function ProductCard({ product }) {
  return (
    <article className="card product-card">
      <div className="card-media">
        {/* decorative placeholder; replace with <Image> if you add images */}
        <div className="img-placeholder" />
      </div>
      <div className="card-body">
        <h3 className="card-title">{product.name}</h3>
        <div className="card-cat">{product.category}</div>
        <div className="card-footer">
          <div className="price">${product.price}</div>
          <button className="btn btn-sm">View</button>
        </div>
      </div>
    </article>
  );
}
