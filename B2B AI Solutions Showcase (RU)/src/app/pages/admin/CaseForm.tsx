import { useState } from "react";
import { Link, useParams } from "react-router";
import AdminSidebar from "../../components/admin/Sidebar";
import { ArrowLeft, Plus, Trash2, Eye, Upload, X } from "lucide-react";

interface Metric {
  label: string;
  value: string;
}

export default function CaseForm() {
  const { caseId } = useParams();
  const isEditing = Boolean(caseId);
  
  const [formData, setFormData] = useState({
    title: isEditing ? "Предиктивное обслуживание морских платформ" : "",
    industry: isEditing ? "oil-gas" : "",
    shortDescription: isEditing ? "Внедрили систему предиктивного обслуживания на основе ИИ для сокращения простоев оборудования" : "",
    challenge: isEditing ? "Ведущий оператор нефти и газа столкнулся с серьезными проблемами незапланированного простоя оборудования..." : "",
    solution: isEditing ? "Мы внедрили систему предиктивного обслуживания на основе ИИ, которая непрерывно контролирует..." : "",
    results: isEditing ? "Внедрение принесло исключительные результаты в течение первых 12 месяцев..." : "",
    clientName: isEditing ? "Global Energy Corp" : "",
    status: isEditing ? "published" : "draft",
  });

  const [metrics, setMetrics] = useState<Metric[]>(
    isEditing 
      ? [
          { label: "Сокращение простоев", value: "45%" },
          { label: "Экономия затрат", value: "8.5 млн $/год" },
          { label: "Точность прогнозов", value: "92%" },
        ]
      : []
  );

  const [showPreview, setShowPreview] = useState(false);

  const addMetric = () => {
    setMetrics([...metrics, { label: "", value: "" }]);
  };

  const removeMetric = (index: number) => {
    setMetrics(metrics.filter((_, i) => i !== index));
  };

  const updateMetric = (index: number, field: keyof Metric, value: string) => {
    const newMetrics = [...metrics];
    newMetrics[index][field] = value;
    setMetrics(newMetrics);
  };

  return (
    <div className="min-h-screen bg-gray-50 flex">
      <AdminSidebar />
      
      <div className="flex-1 ml-64">
        {/* Header */}
        <div className="bg-white border-b border-gray-200 sticky top-0 z-10">
          <div className="px-8 py-6">
            <Link to="/admin/dashboard" className="inline-flex items-center text-gray-600 hover:text-blue-600 transition-colors mb-4">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Назад к дашборду
            </Link>
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-3xl font-bold text-gray-900">
                  {isEditing ? "Редактировать кейс" : "Новый кейс"}
                </h1>
                <p className="text-gray-600 mt-1">
                  {isEditing ? "Обновить детали кейса" : "Создать новый кейс"}
                </p>
              </div>
              <div className="flex items-center space-x-3">
                <button
                  onClick={() => setShowPreview(!showPreview)}
                  className="bg-gray-100 text-gray-700 px-6 py-3 rounded-lg font-semibold hover:bg-gray-200 transition-colors flex items-center space-x-2"
                >
                  <Eye className="w-5 h-5" />
                  <span>{showPreview ? "Скрыть" : "Показать"} превью</span>
                </button>
                <button className="bg-gray-100 text-gray-700 px-6 py-3 rounded-lg font-semibold hover:bg-gray-200 transition-colors">
                  Отмена
                </button>
                <button className="bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors">
                  {isEditing ? "Обновить" : "Сохранить"} кейс
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className="p-8">
          <div className="max-w-4xl mx-auto">
            <form className="space-y-8">
              {/* Basic Information */}
              <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                <h2 className="text-xl font-semibold text-gray-900 mb-6">Основная информация</h2>
                
                <div className="space-y-6">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Название <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      value={formData.title}
                      onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                      placeholder="например, Предиктивное обслуживание морских платформ"
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-transparent"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Отрасль <span className="text-red-500">*</span>
                    </label>
                    <select
                      value={formData.industry}
                      onChange={(e) => setFormData({ ...formData, industry: e.target.value })}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-transparent"
                    >
                      <option value="">Выберите отрасль</option>
                      <option value="oil-gas">Нефть и газ</option>
                      <option value="banking">Банковское дело</option>
                      <option value="retail">Ритейл</option>
                      <option value="agriculture">Сельское хозяйство</option>
                      <option value="manufacturing">Производство</option>
                      <option value="healthcare">Здравоохранение</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Краткое описание <span className="text-red-500">*</span>
                    </label>
                    <textarea
                      value={formData.shortDescription}
                      onChange={(e) => setFormData({ ...formData, shortDescription: e.target.value })}
                      placeholder="Краткое описание для карточки превью (макс. 150 символов)"
                      rows={2}
                      maxLength={150}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-transparent"
                    ></textarea>
                    <p className="text-sm text-gray-500 mt-1">{formData.shortDescription.length}/150 символов</p>
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Название клиента
                    </label>
                    <input
                      type="text"
                      value={formData.clientName}
                      onChange={(e) => setFormData({ ...formData, clientName: e.target.value })}
                      placeholder="например, Global Energy Corp"
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-transparent"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Главное изображение <span className="text-red-500">*</span>
                    </label>
                    <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center hover:border-blue-600 transition-colors cursor-pointer">
                      <Upload className="w-12 h-12 text-gray-400 mx-auto mb-3" />
                      <p className="text-gray-700 font-semibold mb-1">Нажмите для загрузки или перетащите файл</p>
                      <p className="text-sm text-gray-500">PNG, JPG до 10МБ</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Case Details */}
              <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                <h2 className="text-xl font-semibold text-gray-900 mb-6">Детали кейса</h2>
                
                <div className="space-y-6">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Задача <span className="text-red-500">*</span>
                    </label>
                    <textarea
                      value={formData.challenge}
                      onChange={(e) => setFormData({ ...formData, challenge: e.target.value })}
                      placeholder="Опишите задачу или проблему клиента..."
                      rows={4}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-transparent"
                    ></textarea>
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Решение <span className="text-red-500">*</span>
                    </label>
                    <textarea
                      value={formData.solution}
                      onChange={(e) => setFormData({ ...formData, solution: e.target.value })}
                      placeholder="Опишите внедренное AI-решение..."
                      rows={4}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-transparent"
                    ></textarea>
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Результаты <span className="text-red-500">*</span>
                    </label>
                    <textarea
                      value={formData.results}
                      onChange={(e) => setFormData({ ...formData, results: e.target.value })}
                      placeholder="Опишите результаты и влияние..."
                      rows={4}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-transparent"
                    ></textarea>
                  </div>
                </div>
              </div>

              {/* Key Metrics */}
              <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-xl font-semibold text-gray-900">Ключевые метрики</h2>
                  <button
                    type="button"
                    onClick={addMetric}
                    className="bg-blue-600 text-white px-4 py-2 rounded-lg font-semibold hover:bg-blue-700 transition-colors flex items-center space-x-2 text-sm"
                  >
                    <Plus className="w-4 h-4" />
                    <span>Добавить метрику</span>
                  </button>
                </div>

                <div className="space-y-4">
                  {metrics.map((metric, index) => (
                    <div key={index} className="flex items-center space-x-4">
                      <div className="flex-1">
                        <input
                          type="text"
                          value={metric.label}
                          onChange={(e) => updateMetric(index, 'label', e.target.value)}
                          placeholder="Название метрики (например, Сокращение простоев)"
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-transparent"
                        />
                      </div>
                      <div className="w-48">
                        <input
                          type="text"
                          value={metric.value}
                          onChange={(e) => updateMetric(index, 'value', e.target.value)}
                          placeholder="Значение (например, 45%)"
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-transparent"
                        />
                      </div>
                      <button
                        type="button"
                        onClick={() => removeMetric(index)}
                        className="p-3 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                      >
                        <Trash2 className="w-5 h-5" />
                      </button>
                    </div>
                  ))}

                  {metrics.length === 0 && (
                    <div className="text-center py-8 text-gray-500">
                      Метрики ещё не добавлены. Нажмите "Добавить метрику" для добавления ключевых показателей.
                    </div>
                  )}
                </div>
              </div>

              {/* Status */}
              <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                <h2 className="text-xl font-semibold text-gray-900 mb-6">Статус публикации</h2>
                
                <div className="space-y-4">
                  <div className="flex items-center space-x-4">
                    <input
                      type="radio"
                      id="draft"
                      name="status"
                      value="draft"
                      checked={formData.status === "draft"}
                      onChange={(e) => setFormData({ ...formData, status: e.target.value })}
                      className="w-4 h-4 text-blue-600 focus:ring-blue-500"
                    />
                    <label htmlFor="draft" className="flex-1">
                      <div className="font-semibold text-gray-900">Черновик</div>
                      <div className="text-sm text-gray-600">Сохранить как черновик - не виден публично</div>
                    </label>
                  </div>
                  
                  <div className="flex items-center space-x-4">
                    <input
                      type="radio"
                      id="published"
                      name="status"
                      value="published"
                      checked={formData.status === "published"}
                      onChange={(e) => setFormData({ ...formData, status: e.target.value })}
                      className="w-4 h-4 text-blue-600 focus:ring-blue-500"
                    />
                    <label htmlFor="published" className="flex-1">
                      <div className="font-semibold text-gray-900">Опубликован</div>
                      <div className="text-sm text-gray-600">Сделать видимым публично на сайте</div>
                    </label>
                  </div>
                </div>
              </div>
            </form>

            {/* Preview Section */}
            {showPreview && (
              <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
                <div className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full max-h-[80vh] overflow-y-auto">
                  <div className="sticky top-0 bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between">
                    <h3 className="text-xl font-semibold text-gray-900">Превью карточки</h3>
                    <button
                      onClick={() => setShowPreview(false)}
                      className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                    >
                      <X className="w-5 h-5 text-gray-600" />
                    </button>
                  </div>
                  
                  <div className="p-6">
                    <div className="bg-white rounded-xl overflow-hidden shadow-md border border-gray-100">
                      <div className="relative h-48 bg-gray-200 flex items-center justify-center">
                        <Upload className="w-12 h-12 text-gray-400" />
                        <div className="absolute top-4 left-4">
                          <span className="bg-blue-600 text-white text-xs font-semibold px-3 py-1 rounded-full">
                            {formData.industry || "Отрасль"}
                          </span>
                        </div>
                      </div>
                      
                      <div className="p-6">
                        <h3 className="text-xl font-semibold text-gray-900 mb-2">
                          {formData.title || "Название кейса"}
                        </h3>
                        <p className="text-gray-600 text-sm mb-4 line-clamp-2">
                          {formData.shortDescription || "Описание кейса появится здесь..."}
                        </p>
                        
                        {metrics.length > 0 && (
                          <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                            <div>
                              <div className="text-2xl font-bold text-blue-600">{metrics[0].value}</div>
                              <div className="text-xs text-gray-500">{metrics[0].label}</div>
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
