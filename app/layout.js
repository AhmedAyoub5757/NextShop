// app/layout.js
// import '../styles/globals.css';
import './styles/global.css'
import Navbar from './components/Navbar';

export const metadata = {
  title: 'Next.js Shop',
  description: 'Modern Next.js shop template with filtering, sorting, search, and pagination'
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <div className="app-shell">
          <Navbar />
          <div className="page-container">{children}</div>
          <footer className="site-footer">
            <div>© {new Date().getFullYear()} Next.js Shop — Built with ❤️</div>
          </footer>
        </div>
      </body>
    </html>
  );
}
