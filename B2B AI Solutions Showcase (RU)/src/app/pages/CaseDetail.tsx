import { useParams, Link } from "react-router";
import Navigation from "../components/Navigation";
import Footer from "../components/Footer";
import CaseCard from "../components/CaseCard";
import { ArrowLeft, CheckCircle2, TrendingUp, Clock, DollarSign, Users } from "lucide-react";

const caseData = {
  "1": {
    industry: "Нефть и газ",
    title: "Предиктивное обслуживание морских платформ",
    image: "https://images.unsplash.com/photo-1765048892515-3bc3557dc980?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxvaWwlMjBnYXMlMjBpbmR1c3RyaWFsJTIwdGVjaG5vbG9neXxlbnwxfHx8fDE3NzE5NjQzNzV8MA&ixlib=rb-4.1.0&q=80&w=1080",
    client: "Global Energy Corp",
    challenge: "Ведущий оператор нефти и газа столкнулся с серьезными проблемами незапланированного простоя оборудования на морских платформах. Традиционные графики обслуживания были неэффективными, что приводило как к ненужным затратам на техническое обслуживание, так и к неожиданным сбоям. Отказы оборудования приводили к потерям производства, превышающим $2 млн за инцидент, со средним количеством 15-20 незапланированных остановок в год.",
    solution: "Мы внедрили систему предиктивного обслуживания на основе ИИ, которая непрерывно контролирует состояние оборудования с помощью IoT-датчиков и продвинутых алгоритмов машинного обучения. Система анализирует вибрации, температуру, давление и другие операционные данные для прогнозирования потенциальных сбоев за 2-4 недели. Наше решение включает панели мониторинга в режиме реального времени, автоматизированные системы оповещения и оптимизацию планирования технического обслуживания.",
    results: [
      { label: "Сокращение простоев", value: "45%", icon: Clock },
      { label: "Экономия затрат", value: "8.5 млн $/год", icon: DollarSign },
      { label: "Точность прогнозов", value: "92%", icon: TrendingUp },
      { label: "Срок окупаемости", value: "8 месяцев", icon: CheckCircle2 },
    ],
    testimonial: {
      text: "Система предиктивного обслуживания преобразила наши операции. Мы почти вдвое сократили незапланированные простои, а экономия затрат оказалась впечатляющей. ИИ точно предсказывает проблемы за несколько недель до того, как они становятся критическими.",
      author: "Иван Андреев",
      position: "Вице-президент по операциям, Global Energy Corp",
    },
  },
};

const relatedCases = [
  {
    id: "5",
    industry: "Нефть и газ",
    title: "Инспекция трубопроводов с компьютерным зрением",
    description: "Автоматизированное обнаружение дефектов трубопроводов с использованием продвинутых алгоритмов компьютерного зрения.",
    metric: { label: "Экономия времени", value: "60%" },
    image: "https://images.unsplash.com/photo-1761195696590-3490ea770aa1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmR1c3RyaWFsJTIwYXV0b21hdGlvbiUyMHJvYm90fGVufDF8fHx8MTc3MTk2NDM3OHww&ixlib=rb-4.1.0&q=80&w=1080",
  },
  {
    id: "6",
    industry: "Нефть и газ",
    title: "Система оптимизации бурения",
    description: "Оптимизация бурения в режиме реального времени с использованием машинного обучения для повышения эффективности.",
    metric: { label: "Снижение затрат", value: "28%" },
    image: "https://images.unsplash.com/photo-1759661966728-4a02e3c6ed91?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkYXRhJTIwYW5hbHl0aWNzJTIwZGFzaGJvYXJkJTIwdGVjaG5vbG9neXxlbnwxfHx8fDE3NzE5MjUyMTZ8MA&ixlib=rb-4.1.0&q=80&w=1080",
  },
  {
    id: "7",
    industry: "Нефть и газ",
    title: "Мониторинг оборудования НПЗ",
    description: "Непрерывный мониторинг и предиктивная аналитика для оборудования НПЗ.",
    metric: { label: "Рост uptime", value: "35%" },
    image: "https://images.unsplash.com/photo-1695902173528-0b15104c4554?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtYWNoaW5lJTIwbGVhcm5pbmclMjBjb21wdXRlciUyMHZpc2lvbnxlbnwxfHx8fDE3NzE5NjQzNzh8MA&ixlib=rb-4.1.0&q=80&w=1080",
  },
];

export default function CaseDetail() {
  const { caseId } = useParams();
  const caseStudy = caseData[caseId as keyof typeof caseData] || caseData["1"];

  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation />
      
      {/* Back Button */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <Link 
            to="/industry/oil-gas" 
            className="inline-flex items-center text-gray-600 hover:text-blue-600 transition-colors"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Назад к кейсам: Нефть и газ
          </Link>
        </div>
      </div>

      {/* Case Header */}
      <section className="bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="mb-4">
            <span className="bg-blue-600 text-white text-sm font-semibold px-4 py-2 rounded-full">
              {caseStudy.industry}
            </span>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            {caseStudy.title}
          </h1>
          <p className="text-xl text-gray-600 mb-8">
            Клиент: {caseStudy.client}
          </p>
          
          <div className="rounded-2xl overflow-hidden shadow-lg">
            <img 
              src={caseStudy.image} 
              alt={caseStudy.title}
              className="w-full h-96 object-cover"
            />
          </div>
        </div>
      </section>

      {/* Key Results */}
      <section className="bg-gradient-to-br from-blue-900 to-purple-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold mb-8 text-center">Ключевые результаты</h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {caseStudy.results.map((result, index) => {
              const Icon = result.icon;
              return (
                <div key={index} className="bg-white bg-opacity-10 backdrop-blur-sm rounded-xl p-6 text-center border border-white border-opacity-20">
                  <div className="flex justify-center mb-3">
                    <Icon className="w-8 h-8" />
                  </div>
                  <div className="text-3xl font-bold mb-2">{result.value}</div>
                  <div className="text-blue-100">{result.label}</div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Challenge Section */}
      <section className="bg-white py-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Задача</h2>
            <p className="text-lg text-gray-700 leading-relaxed">
              {caseStudy.challenge}
            </p>
          </div>

          <div className="mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Наше решение</h2>
            <p className="text-lg text-gray-700 leading-relaxed mb-6">
              {caseStudy.solution}
            </p>
            
            <div className="bg-blue-50 border-l-4 border-blue-600 rounded-r-xl p-6">
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Ключевые технологии</h3>
              <ul className="space-y-2">
                <li className="flex items-start">
                  <CheckCircle2 className="w-5 h-5 text-blue-600 mr-3 mt-1 flex-shrink-0" />
                  <span className="text-gray-700">Модели машинного обучения (Random Forest, нейронные сети)</span>
                </li>
                <li className="flex items-start">
                  <CheckCircle2 className="w-5 h-5 text-blue-600 mr-3 mt-1 flex-shrink-0" />
                  <span className="text-gray-700">Интеграция IoT-датчиков и обработка данных в реальном времени</span>
                </li>
                <li className="flex items-start">
                  <CheckCircle2 className="w-5 h-5 text-blue-600 mr-3 mt-1 flex-shrink-0" />
                  <span className="text-gray-700">Облачная платформа аналитики</span>
                </li>
                <li className="flex items-start">
                  <CheckCircle2 className="w-5 h-5 text-blue-600 mr-3 mt-1 flex-shrink-0" />
                  <span className="text-gray-700">Автоматизированная система оповещений и планирования</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Результаты и влияние</h2>
            <p className="text-lg text-gray-700 leading-relaxed mb-6">
              Внедрение принесло исключительные результаты в течение первых 12 месяцев. Сокращение незапланированных простоев на 45% привело к значительной экономии затрат и повышению операционной эффективности. Точность прогнозирования системы на уровне 92% позволила планировать проактивное обслуживание, сократив количество экстренных ремонтов и продлив срок службы оборудования.
            </p>
          </div>

          {/* Testimonial */}
          <div className="bg-gray-50 rounded-xl p-8 border-l-4 border-blue-600">
            <div className="flex items-start space-x-4">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0">
                <Users className="w-8 h-8 text-blue-600" />
              </div>
              <div>
                <p className="text-lg text-gray-800 italic mb-4">
                  "{caseStudy.testimonial.text}"
                </p>
                <div>
                  <p className="font-semibold text-gray-900">{caseStudy.testimonial.author}</p>
                  <p className="text-gray-600">{caseStudy.testimonial.position}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Related Cases */}
      <section className="bg-gray-50 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-8">Похожие кейсы</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {relatedCases.map((caseItem) => (
              <CaseCard key={caseItem.id} {...caseItem} />
            ))}
          </div>
        </div>
      </section>

      {/* Sticky CTA */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 shadow-lg py-4 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            <div>
              <p className="font-semibold text-gray-900">Интересуют похожие решения?</p>
              <p className="text-sm text-gray-600">Давайте обсудим ваш проект</p>
            </div>
            <button className="bg-blue-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors">
              Обсудить проект
            </button>
          </div>
        </div>
      </div>

      <div className="pb-24">
        <Footer />
      </div>
    </div>
  );
}
