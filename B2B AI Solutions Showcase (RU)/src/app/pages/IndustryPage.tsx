import { useParams } from "react-router";
import { useState } from "react";
import Navigation from "../components/Navigation";
import Footer from "../components/Footer";
import CaseCard from "../components/CaseCard";
import { Filter, SlidersHorizontal } from "lucide-react";

const industryData = {
  "oil-gas": {
    name: "Нефть и газ",
    description: "AI-решения для upstream, midstream и downstream операций",
    image: "https://images.unsplash.com/photo-1765048892515-3bc3557dc980?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxvaWwlMjBnYXMlMjBpbmR1c3RyaWFsJTIwdGVjaG5vbG9neXxlbnwxfHx8fDE3NzE5NjQzNzV8MA&ixlib=rb-4.1.0&q=80&w=1080",
  },
  "banking": {
    name: "Банковское дело",
    description: "Интеллектуальные финансовые решения для современных банковских операций",
    image: "https://images.unsplash.com/photo-1763917009545-522ae5263954?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiYW5raW5nJTIwZmluYW5jZSUyMG1vZGVybiUyMG9mZmljZXxlbnwxfHx8fDE3NzE5NjQzNzZ8MA&ixlib=rb-4.1.0&q=80&w=1080",
  },
  "retail": {
    name: "Ритейл",
    description: "Трансформация розничных операций с помощью AI-аналитики и автоматизации",
    image: "https://images.unsplash.com/photo-1758520387469-30e8ed486f92?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyZXRhaWwlMjBzaG9wcGluZyUyMHRlY2hub2xvZ3l8ZW58MXx8fHwxNzcxOTUxNDU0fDA&ixlib=rb-4.1.0&q=80&w=1080",
  },
  "agriculture": {
    name: "Сельское хозяйство",
    description: "Решения точного земледелия для устойчивого сельского хозяйства",
    image: "https://images.unsplash.com/photo-1688677825986-4ffb926bafc9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhZ3JpY3VsdHVyZSUyMGZhcm1pbmclMjB0ZWNobm9sb2d5fGVufDF8fHx8MTc3MTkzMzEzMHww&ixlib=rb-4.1.0&q=80&w=1080",
  },
};

const allCases = [
  {
    id: "1",
    industry: "Нефть и газ",
    solutionType: "Предиктивное обслуживание",
    title: "Предиктивное обслуживание морских платформ",
    description: "Внедрили систему предиктивного обслуживания на основе ИИ для сокращения простоев оборудования и оптимизации графиков технического обслуживания.",
    metric: { label: "Сокращение простоев", value: "45%" },
    image: "https://images.unsplash.com/photo-1765048892515-3bc3557dc980?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxvaWwlMjBnYXMlMjBpbmR1c3RyaWFsJTIwdGVjaG5vbG9neXxlbnwxfHx8fDE3NzE5NjQzNzV8MA&ixlib=rb-4.1.0&q=80&w=1080",
  },
  {
    id: "5",
    industry: "Нефть и газ",
    solutionType: "Компьютерное зрение",
    title: "Инспекция трубопроводов с компьютерным зрением",
    description: "Автоматизированное обнаружение дефектов трубопроводов с использованием продвинутых алгоритмов компьютерного зрения, сократив время инспекции на 60%.",
    metric: { label: "Экономия времени", value: "60%" },
    image: "https://images.unsplash.com/photo-1761195696590-3490ea770aa1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmR1c3RyaWFsJTIwYXV0b21hdGlvbiUyMHJvYm90fGVufDF8fHx8MTc3MTk2NDM3OHww&ixlib=rb-4.1.0&q=80&w=1080",
  },
  {
    id: "6",
    industry: "Нефть и газ",
    solutionType: "Оптимизация процессов",
    title: "Система оптимизации бурения",
    description: "Оптимизация бурения в режиме реального времени с использованием машинного обучения для повышения эффективности и снижения затрат.",
    metric: { label: "Снижение затрат", value: "28%" },
    image: "https://images.unsplash.com/photo-1759661966728-4a02e3c6ed91?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkYXRhJTIwYW5hbHl0aWNzJTIwZGFzaGJvYXJkJTIwdGVjaG5vbG9neXxlbnwxfHx8fDE3NzE5MjUyMTZ8MA&ixlib=rb-4.1.0&q=80&w=1080",
  },
  {
    id: "7",
    industry: "Нефть и газ",
    solutionType: "Предиктивное обслуживание",
    title: "Мониторинг оборудования НПЗ",
    description: "Непрерывный мониторинг и предиктивная аналитика для оборудования НПЗ для предотвращения незапланированных остановок.",
    metric: { label: "Рост uptime", value: "35%" },
    image: "https://images.unsplash.com/photo-1695902173528-0b15104c4554?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtYWNoaW5lJTIwbGVhcm5pbmclMjBjb21wdXRlciUyMHZpc2lvbnxlbnwxfHx8fDE3NzE5NjQzNzh8MA&ixlib=rb-4.1.0&q=80&w=1080",
  },
  {
    id: "8",
    industry: "Нефть и газ",
    solutionType: "Компьютерное зрение",
    title: "Мониторинг соблюдения техники безопасности",
    description: "Видеоаналитика на основе ИИ для обеспечения соблюдения техники безопасности и обнаружения опасных ситуаций в режиме реального времени.",
    metric: { label: "Снижение инцидентов", value: "52%" },
    image: "https://images.unsplash.com/photo-1737505599159-5ffc1dcbc08f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhcnRpZmljaWFsJTIwaW50ZWxsaWdlbmNlJTIwbmV1cmFsJTIwbmV0d29ya3xlbnwxfHx8fDE3NzE4OTg1Mjl8MA&ixlib=rb-4.1.0&q=80&w=1080",
  },
  {
    id: "9",
    industry: "Нефть и газ",
    solutionType: "Оптимизация процессов",
    title: "Система прогнозирования добычи",
    description: "Продвинутые ML-модели для точного прогнозирования добычи и оптимизации распределения ресурсов.",
    metric: { label: "Точность прогноза", value: "94%" },
    image: "https://images.unsplash.com/photo-1765048892515-3bc3557dc980?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxvaWwlMjBnYXMlMjBpbmR1c3RyaWFsJTIwdGVjaG5vbG9neXxlbnwxfHx8fDE3NzE5NjQzNzV8MA&ixlib=rb-4.1.0&q=80&w=1080",
  },
];

const solutionTypes = [
  "Все решения",
  "Предиктивное обслуживание",
  "Компьютерное зрение",
  "Оптимизация процессов",
];

export default function IndustryPage() {
  const { industryId } = useParams();
  const [selectedFilter, setSelectedFilter] = useState("Все решения");
  const [showFilters, setShowFilters] = useState(false);
  
  const industry = industryData[industryId as keyof typeof industryData] || industryData["oil-gas"];
  
  const filteredCases = allCases.filter(c => {
    if (selectedFilter === "Все решения") return true;
    return c.solutionType === selectedFilter;
  });

  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation />
      
      {/* Industry Header */}
      <section className="relative bg-gradient-to-br from-blue-900 to-purple-900 text-white">
        <div className="absolute inset-0 opacity-20">
          <div className="absolute inset-0" style={{
            backgroundImage: `url("${industry.image}")`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }}></div>
        </div>
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              ИИ в отрасли: {industry.name}
            </h1>
            <p className="text-xl text-blue-100">
              {industry.description}
            </p>
          </div>
        </div>
      </section>

      {/* Filter and Results Section */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Filter Bar */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mb-8">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center space-x-2">
                <SlidersHorizontal className="w-5 h-5 text-gray-600" />
                <h2 className="text-lg font-semibold text-gray-900">Фильтр по типу решения</h2>
              </div>
              <button 
                onClick={() => setShowFilters(!showFilters)}
                className="md:hidden text-blue-600 font-semibold"
              >
                {showFilters ? 'Скрыть' : 'Показать'} фильтры
              </button>
            </div>
            
            <div className={`${showFilters ? 'block' : 'hidden'} md:block`}>
              <div className="flex flex-wrap gap-3">
                {solutionTypes.map((type) => (
                  <button
                    key={type}
                    onClick={() => setSelectedFilter(type)}
                    className={`px-4 py-2 rounded-lg font-medium transition-all ${
                      selectedFilter === type
                        ? 'bg-blue-600 text-white shadow-md'
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }`}
                  >
                    {type}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Results Count */}
          <div className="mb-6">
            <p className="text-gray-600">
              Показано <span className="font-semibold text-gray-900">{filteredCases.length}</span> кейсов
            </p>
          </div>

          {/* Results Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
            {filteredCases.map((caseItem) => (
              <CaseCard key={caseItem.id} {...caseItem} />
            ))}
          </div>

          {/* Pagination */}
          <div className="flex justify-center">
            <button className="bg-white border-2 border-blue-600 text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-blue-50 transition-colors">
              Загрузить ещё кейсы
            </button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
