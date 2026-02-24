import { Link } from "react-router";
import { Mail, Phone, MapPin, Linkedin, Twitter, Facebook } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center space-x-3 mb-4">
              <div className="w-8 h-8 bg-gradient-to-br from-blue-600 to-purple-600 rounded-lg"></div>
              <span className="text-xl font-semibold text-white">AI Решения</span>
            </div>
            <p className="text-sm text-gray-400">
              Трансформируем отрасли с помощью передовых решений искусственного интеллекта.
            </p>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-4">Отрасли</h3>
            <ul className="space-y-2 text-sm">
              <li><Link to="/industry/oil-gas" className="hover:text-white transition-colors">Нефть и газ</Link></li>
              <li><Link to="/industry/banking" className="hover:text-white transition-colors">Банковское дело</Link></li>
              <li><Link to="/industry/retail" className="hover:text-white transition-colors">Ритейл</Link></li>
              <li><Link to="/industry/agriculture" className="hover:text-white transition-colors">Сельское хозяйство</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-4">Компания</h3>
            <ul className="space-y-2 text-sm">
              <li><a href="#about" className="hover:text-white transition-colors">О нас</a></li>
              <li><a href="#cases" className="hover:text-white transition-colors">Кейсы</a></li>
              <li><a href="#contact" className="hover:text-white transition-colors">Контакты</a></li>
              <li><a href="#careers" className="hover:text-white transition-colors">Карьера</a></li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-4">Контакты</h3>
            <ul className="space-y-3 text-sm">
              <li className="flex items-center space-x-2">
                <Mail className="w-4 h-4" />
                <span>info@airesheniya.ru</span>
              </li>
              <li className="flex items-center space-x-2">
                <Phone className="w-4 h-4" />
                <span>+7 (495) 123-4567</span>
              </li>
              <li className="flex items-center space-x-2">
                <MapPin className="w-4 h-4" />
                <span>Москва, Россия</span>
              </li>
            </ul>
            <div className="flex space-x-4 mt-4">
              <a href="#" className="hover:text-white transition-colors">
                <Linkedin className="w-5 h-5" />
              </a>
              <a href="#" className="hover:text-white transition-colors">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="#" className="hover:text-white transition-colors">
                <Facebook className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 text-sm text-center text-gray-400">
          <p>&copy; 2026 AI Решения. Все права защищены.</p>
        </div>
      </div>
    </footer>
  );
}