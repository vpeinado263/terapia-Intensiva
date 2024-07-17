import Navbar from './Navbar';

export default function Layout({ children }) {
  return (
    <div>
      <Navbar />
      <main>{children}</main>
      <footer className="bg-gray-800 text-white text-center p-4">
        © 2024 Blog sobre Insumos en Terapia Intensiva
      </footer>
    </div>
  );
}
