import React, { useState, useEffect } from 'react';
import { Search, Globe, Info, Download, Copy, ExternalLink, Moon, Sun } from 'lucide-react';
import countriesData from '../countries.json';

interface CountryData {
  [key: string]: string;
}

const App: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [countries, setCountries] = useState<[string, string][]>([]);
  const [isDarkMode, setIsDarkMode] = useState(true);

  useEffect(() => {
    setCountries(Object.entries(countriesData as CountryData));
  }, []);

  const filteredCountries = countries.filter(([code, name]) =>
    name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    code.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className={`min-h-screen w-full ${isDarkMode ? 'bg-gray-900 text-white' : 'bg-gray-50 text-gray-900'}`}>
      {/* Header */}
      <header className={`sticky top-0 z-10 border-b ${isDarkMode ? 'bg-gray-900/80 border-gray-800' : 'bg-white/80 border-gray-200'} backdrop-blur-md`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="bg-blue-600 p-2 rounded-lg text-white">
              <Globe size={24} />
            </div>
            <h1 className="text-xl font-bold tracking-tight">iXluda <span className="text-blue-500">Flags</span></h1>
          </div>
          
          <div className="flex items-center gap-4">
            <button 
              onClick={() => setIsDarkMode(!isDarkMode)}
              className={`p-2 rounded-full ${isDarkMode ? 'hover:bg-gray-800' : 'hover:bg-gray-100'} transition-colors`}
            >
              {isDarkMode ? <Sun size={20} /> : <Moon size={20} />}
            </button>
            <a href="https://github.com/ixluda-tech" target="_blank" rel="noopener noreferrer" className="hidden sm:block">
              <span className={`px-4 py-2 rounded-full text-sm font-medium ${isDarkMode ? 'bg-blue-600 hover:bg-blue-700' : 'bg-blue-600 hover:bg-blue-700 text-white'} transition-colors`}>
                GitHub
              </span>
            </a>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Search Bar */}
        <div className="relative max-w-2xl mx-auto mb-16">
          <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
            <Search className="text-gray-400" size={20} />
          </div>
          <input
            type="text"
            placeholder="Search countries by name or ISO code..."
            className={`block w-full pl-12 pr-4 py-4 rounded-2xl border-none shadow-xl focus:ring-2 focus:ring-blue-500 text-lg ${isDarkMode ? 'bg-gray-800 text-white placeholder-gray-500' : 'bg-white text-gray-900 placeholder-gray-400'}`}
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        {/* Flag Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
          {filteredCountries.map(([code, name]) => (
            <div 
              key={code}
              className={`group relative rounded-2xl overflow-hidden shadow-md transition-all duration-300 hover:shadow-2xl hover:-translate-y-1 ${isDarkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-100'} border`}
            >
              <div className="aspect-[3/2] overflow-hidden bg-gray-200">
                <img 
                  src={`/svg/${code.toLowerCase()}.svg`} 
                  alt={`${name} Flag`}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  onError={(e) => {
                    (e.target as HTMLImageElement).src = '/svg/un.svg';
                  }}
                />
              </div>
              <div className="p-4">
                <div className="flex items-center justify-between mb-1">
                  <span className="text-[10px] font-bold tracking-widest uppercase text-blue-500">{code}</span>
                  <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                    <button title="Copy ISO code" onClick={() => navigator.clipboard.writeText(code)} className="p-1 hover:text-blue-500"><Copy size={14} /></button>
                  </div>
                </div>
                <h3 className="font-semibold truncate leading-tight">{name}</h3>
              </div>
            </div>
          ))}
        </div>

        {filteredCountries.length === 0 && (
          <div className="text-center py-20">
            <div className="inline-block p-4 rounded-full bg-gray-800 mb-4">
              <Search size={40} className="text-gray-500" />
            </div>
            <h2 className="text-xl font-medium">No countries found matching "{searchTerm}"</h2>
            <p className="text-gray-500 mt-2">Try searching for a different keyword or ISO code.</p>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className={`border-t py-12 ${isDarkMode ? 'bg-gray-900 border-gray-800' : 'bg-gray-50 border-gray-200'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-gray-500 text-sm">
            © {new Date().getFullYear()} iXluda-Tech. All flags are in the public domain.
          </p>
          <div className="flex justify-center gap-6 mt-6">
            <a href="#" className="text-gray-500 hover:text-blue-500 transition-colors text-sm font-medium">Documentation</a>
            <a href="#" className="text-gray-500 hover:text-blue-500 transition-colors text-sm font-medium">API Status</a>
            <a href="#" className="text-gray-500 hover:text-blue-500 transition-colors text-sm font-medium">Contact</a>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
