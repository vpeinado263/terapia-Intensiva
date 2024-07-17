import Link from 'next/link';

export default function Navbar() {
  return (
    <nav className="bg-gray-800 text-white p-4">
      <div className="container mx-auto flex justify-between">
        <div className="text-2xl">
          <Link href="/">
            Inicio
          </Link>
        </div>
      </div>
    </nav>
  );
}
