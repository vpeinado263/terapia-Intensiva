import Navbar from './Navbar';
import { ReactNode } from 'react';

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <div>
      <Navbar />
      <main>{children}</main>
      <footer className="bg-gray-800 text-white text-center p-4">
        © 2024 Blog sobre Terapia Intensiva
      </footer>
    </div>
  );
}
