import ItemsManager from '@/components/ItemsManager';

export default function Home() {
  return (
    <main className="container mx-auto px-4 py-8">
      <div className="max-w-7xl mx-auto">
        <header className="text-center mb-12">
          <h1 className="text-5xl font-bold text-gray-800 mb-4">
            🐳 Items Manager
          </h1>
          <p className="text-xl text-gray-600">
            Docker Multi-Container Application Demo
          </p>
        </header>
        
        <ItemsManager />
      </div>
    </main>
  );
}

