# 🛍️ NextShop — Next.js Product Catalog Demo

NextShop is a **Next.js 14** demo project showcasing modern filtering, sorting, searching, and pagination using `searchParams` and `useSearchParams`.  
It also demonstrates a responsive **custom CSS-only UI**, with a navbar, animations, and scroll effects.

⚠️ **Note:** Currently, only the **`/products`** route is functional (filters, search, sorting, pagination). The rest of the pages are placeholders.

---

## ✨ Features

- Built with **Next.js App Router** (`app/` directory)
- **Search, filter, sort, and paginate** products with `useSearchParams`
- Modern **custom CSS** (no Tailwind/Bootstrap)
- Responsive **navbar with mobile hamburger menu**
- Smooth **scroll animations & hover effects**
- Clean file structure for scalability

---

## 📂 Project Structure

app/
├── components/ # Reusable components (Navbar, ProductCard, etc.)
├── products/ # /products page (search, filter, sort, pagination)
├── globals.css # Custom CSS styles
├── layout.js # App layout (Navbar + wrapper)
└── page.js # Home page (placeholder content)


---

## 🚀 Getting Started

### 1. Clone the repo
```bash
git clone https://github.com/yourusername/nextshop-demo.git
cd nextshop-demo

2. Install dependencies

npm install


3. Run the dev server

npm run dev


Then open http://localhost:3000

🧩 Usage

Navigate to /products to test filtering, sorting, search, and pagination.

Try combining filters + search to see the URL update with ?search=&sort=&page= etc.

Mobile users can toggle the hamburger menu for navigation.

🛠️ Built With

Next.js 14
 — React framework with App Router

React
 — UI library

Custom CSS — No external styling libraries

📌 Roadmap

 Add product details pages (/products/[id])

 Implement /about and /contact sections

 Connect with a real API instead of mock data

 Add cart & checkout flow

🤝 Contributing

PRs are welcome! Feel free to fork this repo and submit improvements.

📜 License 

© 2025 Ahmed Ayoub