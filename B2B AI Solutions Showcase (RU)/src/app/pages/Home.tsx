import { Link } from "react-router";
import Navigation from "../components/Navigation";
import Footer from "../components/Footer";
import CaseCard from "../components/CaseCard";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";
import { ArrowRight, Droplet, Building2, ShoppingCart, Sprout, TrendingUp, Eye, Cog } from "lucide-react";

const industries = [
  { id: "oil-gas", name: "Нефть и газ", icon: Droplet, color: "bg-orange-100 text-orange-600" },
  { id: "banking", name: "Банковское дело", icon: Building2, color: "bg-green-100 text-green-600" },
  { id: "retail", name: "Ритейл", icon: ShoppingCart, color: "bg-purple-100 text-purple-600" },
  { id: "agriculture", name: "Сельское хозяйство", icon: Sprout, color: "bg-emerald-100 text-emerald-600" },
];

const featuredCases = [
  {
    id: "1",
    industry: "Нефть и газ",
    title: "Предиктивное обслуживание морских платформ",
    description: "Внедрили систему предиктивного обслуживания на основе ИИ для сокращения простоев оборудования и оптимизации графиков технического обслуживания.",
    metric: { label: "Сокращение простоев", value: "45%" },
    image: "https://images.unsplash.com/photo-1765048892515-3bc3557dc980?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxvaWwlMjBnYXMlMjBpbmR1c3RyaWFsJTIwdGVjaG5vbG9neXxlbnwxfHx8fDE3NzE5NjQzNzV8MA&ixlib=rb-4.1.0&q=80&w=1080",
  },
  {
    id: "2",
    industry: "Банковское дело",
    title: "Обнаружение мошенничества с машинным обучением",
    description: "Разработали продвинутые ML-алгоритмы для обнаружения мошеннических транзакций в режиме реального времени, защищая активы клиентов.",
    metric: { label: "Точность обнаружения", value: "98.5%" },
    image: "https://images.unsplash.com/photo-1763917009545-522ae5263954?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiYW5raW5nJTIwZmluYW5jZSUyMG1vZGVybiUyMG9mZmljZXxlbnwxfHx8fDE3NzE5NjQzNzZ8MA&ixlib=rb-4.1.0&q=80&w=1080",
  },
  {
    id: "3",
    industry: "Ритейл",
    title: "Компьютерное зрение для управления запасами",
    description: "Внедрили систему компьютерного зрения на базе ИИ для автоматизации учета товаров и сокращения дефицита.",
    metric: { label: "Точность инвентаризации", value: "99.2%" },
    image: "https://images.unsplash.com/photo-1758520387469-30e8ed486f92?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyZXRhaWwlMjBzaG9wcGluZyUyMHRlY2hub2xvZ3l8ZW58MXx8fHwxNzcxOTUxNDU0fDA&ixlib=rb-4.1.0&q=80&w=1080",
  },
  {
    id: "4",
    industry: "Сельское хозяйство",
    title: "Оптимизация урожайности с помощью ИИ",
    description: "Внедрили решение точного земледелия с использованием ИИ для оптимизации урожайности и сокращения расхода ресурсов.",
    metric: { label: "Рост урожайности", value: "32%" },
    image: "https://images.unsplash.com/photo-1688677825986-4ffb926bafc9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhZ3JpY3VsdHVyZSUyMGZhcm1pbmclMjB0ZWNobm9sb2d5fGVufDF8fHx8MTc3MTkzMzEzMHww&ixlib=rb-4.1.0&q=80&w=1080",
  },
];

export default function Home() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation />
      
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-blue-900 via-blue-800 to-purple-900 text-white overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0" style={{
            backgroundImage: 'url("https://images.unsplash.com/photo-1737505599159-5ffc1dcbc08f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhcnRpZmljaWFsJTIwaW50ZWxsaWdlbmNlJTIwbmV1cmFsJTIwbmV0d29ya3xlbnwxfHx8fDE3NzE4OTg1Mjl8MA&ixlib=rb-4.1.0&q=80&w=1080")',
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }}></div>
        </div>
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 md:py-32">
          <div className="max-w-3xl">
            <h1 className="text-5xl md:text-6xl font-bold mb-6">
              AI-решения для вашей отрасли
            </h1>
            <p className="text-xl md:text-2xl text-blue-100 mb-8">
              Трансформируйте свой бизнес с помощью передовых технологий искусственного интеллекта. Мы предоставляем проверенные AI-решения для нефтегазовой отрасли, банковского дела, ритейла, сельского хозяйства и других сфер.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <a href="#cases" className="inline-flex items-center justify-center bg-white text-blue-900 px-8 py-4 rounded-lg font-semibold hover:bg-gray-100 transition-colors">
                Изучить кейсы
                <ArrowRight className="w-5 h-5 ml-2" />
              </a>
              <a href="#contact" className="inline-flex items-center justify-center bg-blue-600 text-white px-8 py-4 rounded-lg font-semibold hover:bg-blue-700 transition-colors border-2 border-blue-500">
                Получить консультацию
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Industry Navigation */}
      <section className="bg-white py-8 border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-2xl font-semibold text-gray-900">Отрасли, с которыми мы работаем</h2>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {industries.map((industry) => {
              const Icon = industry.icon;
              return (
                <Link 
                  key={industry.id}
                  to={`/industry/${industry.id}`}
                  className="group"
                >
                  <div className="flex flex-col items-center p-6 rounded-xl border-2 border-gray-200 hover:border-blue-600 hover:shadow-lg transition-all duration-300 bg-white">
                    <div className={`${industry.color} w-16 h-16 rounded-xl flex items-center justify-center mb-3 group-hover:scale-110 transition-transform`}>
                      <Icon className="w-8 h-8" />
                    </div>
                    <span className="text-sm font-semibold text-gray-900 text-center">{industry.name}</span>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Featured Cases */}
      <section id="cases" className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Избранные кейсы</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Узнайте, как мы помогли лидерам рынка трансформировать свои операции с помощью ИИ
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {featuredCases.map((caseItem) => (
              <CaseCard key={caseItem.id} {...caseItem} />
            ))}
          </div>

          <div className="text-center">
            <Link 
              to="/industry/oil-gas" 
              className="inline-flex items-center text-blue-600 font-semibold hover:text-blue-700 transition-colors"
            >
              Смотреть все кейсы
              <ArrowRight className="w-5 h-5 ml-2" />
            </Link>
          </div>
        </div>
      </section>

      {/* Solutions Overview */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Наши AI-решения</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Специализированная экспертиза в различных AI-технологиях
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="p-8 rounded-xl border border-gray-200 hover:border-blue-600 hover:shadow-lg transition-all duration-300">
              <div className="w-14 h-14 bg-blue-100 rounded-xl flex items-center justify-center mb-4">
                <TrendingUp className="w-7 h-7 text-blue-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Предиктивная аналитика</h3>
              <p className="text-gray-600">
                Прогнозируйте тренды, оптимизируйте операции и предотвращайте проблемы до их возникновения с помощью продвинутых моделей машинного обучения.
              </p>
            </div>

            <div className="p-8 rounded-xl border border-gray-200 hover:border-blue-600 hover:shadow-lg transition-all duration-300">
              <div className="w-14 h-14 bg-purple-100 rounded-xl flex items-center justify-center mb-4">
                <Eye className="w-7 h-7 text-purple-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Компьютерное зрение</h3>
              <p className="text-gray-600">
                Автоматизируйте визуальную инспекцию, контроль качества и мониторинг с помощью современного распознавания изображений.
              </p>
            </div>

            <div className="p-8 rounded-xl border border-gray-200 hover:border-blue-600 hover:shadow-lg transition-all duration-300">
              <div className="w-14 h-14 bg-green-100 rounded-xl flex items-center justify-center mb-4">
                <Cog className="w-7 h-7 text-green-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Оптимизация процессов</h3>
              <p className="text-gray-600">
                Оптимизируйте рабочие процессы, снижайте затраты и максимизируйте эффективность с помощью интеллектуальной автоматизации.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section id="contact" className="py-16 bg-gradient-to-br from-blue-900 to-purple-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Получите бесплатную консультацию</h2>
            <p className="text-xl text-blue-100 mb-8">
              Готовы трансформировать свой бизнес с помощью ИИ? Наши эксперты помогут вам определить лучшие решения для ваших задач.
            </p>

            <div className="bg-white rounded-xl shadow-2xl p-8">
              <form className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <input 
                    type="text" 
                    placeholder="Полное имя" 
                    className="px-4 py-3 rounded-lg border border-gray-300 text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-600"
                  />
                  <input 
                    type="email" 
                    placeholder="Email адрес" 
                    className="px-4 py-3 rounded-lg border border-gray-300 text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-600"
                  />
                </div>
                <input 
                  type="text" 
                  placeholder="Название компании" 
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-600"
                />
                <select className="w-full px-4 py-3 rounded-lg border border-gray-300 text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-600">
                  <option>Выберите отрасль</option>
                  <option>Нефть и газ</option>
                  <option>Банковское дело</option>
                  <option>Ритейл</option>
                  <option>Сельское хозяйство</option>
                  <option>Другое</option>
                </select>
                <textarea 
                  placeholder="Расскажите о вашем проекте" 
                  rows={4}
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-600"
                ></textarea>
                <button 
                  type="submit"
                  className="w-full bg-blue-600 text-white px-8 py-4 rounded-lg font-semibold hover:bg-blue-700 transition-colors"
                >
                  Запросить консультацию
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}