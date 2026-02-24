import { Link } from "react-router";
import { Menu } from "lucide-react";

export default function Navigation() {
  return (
    <nav className="bg-white border-b border-gray-200 sticky top-0 z-50 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link to="/" className="flex items-center space-x-3">
            <div className="w-8 h-8 bg-gradient-to-br from-blue-600 to-purple-600 rounded-lg"></div>
            <span className="text-xl font-semibold text-gray-900">AI Решения</span>
          </Link>
          
          <div className="hidden md:flex items-center space-x-8">
            <Link to="/" className="text-gray-700 hover:text-blue-600 transition-colors">
              Главная
            </Link>
            <Link to="/industry/oil-gas" className="text-gray-700 hover:text-blue-600 transition-colors">
              Отрасли
            </Link>
            <a href="#cases" className="text-gray-700 hover:text-blue-600 transition-colors">
              Кейсы
            </a>
            <a href="#contact" className="text-gray-700 hover:text-blue-600 transition-colors">
              Контакты
            </a>
            <button className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors">
              Получить консультацию
            </button>
          </div>

          <button className="md:hidden p-2">
            <Menu className="w-6 h-6 text-gray-700" />
          </button>
        </div>
      </div>
    </nav>
  );
}