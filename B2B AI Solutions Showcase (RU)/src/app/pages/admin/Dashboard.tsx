import { Link } from "react-router";
import AdminSidebar from "../../components/admin/Sidebar";
import { Plus, Edit, Trash2, Eye, MoreVertical } from "lucide-react";

const mockCases = [
  {
    id: "1",
    title: "Предиктивное обслуживание морских платформ",
    industry: "Нефть и газ",
    status: "Опубликован",
    views: 1243,
    lastModified: "2026-02-20",
  },
  {
    id: "2",
    title: "Обнаружение мошенничества с машинным обучением",
    industry: "Банковское дело",
    status: "Опубликован",
    views: 987,
    lastModified: "2026-02-18",
  },
  {
    id: "3",
    title: "Компьютерное зрение для управления запасами",
    industry: "Ритейл",
    status: "Опубликован",
    views: 756,
    lastModified: "2026-02-15",
  },
  {
    id: "4",
    title: "Оптимизация урожайности с помощью ИИ",
    industry: "Сельское хозяйство",
    status: "Опубликован",
    views: 654,
    lastModified: "2026-02-12",
  },
  {
    id: "5",
    title: "Инспекция трубопроводов с компьютерным зрением",
    industry: "Нефть и газ",
    status: "Черновик",
    views: 0,
    lastModified: "2026-02-24",
  },
];

export default function AdminDashboard() {
  return (
    <div className="min-h-screen bg-gray-50 flex">
      <AdminSidebar />
      
      <div className="flex-1 ml-64">
        <div className="bg-white border-b border-gray-200 sticky top-0 z-10">
          <div className="px-8 py-6">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-3xl font-bold text-gray-900">Кейсы</h1>
                <p className="text-gray-600 mt-1">Управление кейсами AI-решений</p>
              </div>
              <Link to="/admin/cases/new">
                <button className="bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors flex items-center space-x-2">
                  <Plus className="w-5 h-5" />
                  <span>Новый кейс</span>
                </button>
              </Link>
            </div>
          </div>
        </div>

        <div className="p-8">
          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
            <div className="bg-white rounded-xl p-6 border border-gray-200">
              <div className="text-3xl font-bold text-gray-900 mb-1">12</div>
              <div className="text-gray-600 text-sm">Всего кейсов</div>
            </div>
            <div className="bg-white rounded-xl p-6 border border-gray-200">
              <div className="text-3xl font-bold text-green-600 mb-1">9</div>
              <div className="text-gray-600 text-sm">Опубликовано</div>
            </div>
            <div className="bg-white rounded-xl p-6 border border-gray-200">
              <div className="text-3xl font-bold text-yellow-600 mb-1">3</div>
              <div className="text-gray-600 text-sm">Черновиков</div>
            </div>
            <div className="bg-white rounded-xl p-6 border border-gray-200">
              <div className="text-3xl font-bold text-blue-600 mb-1">8.5K</div>
              <div className="text-gray-600 text-sm">Всего просмотров</div>
            </div>
          </div>

          {/* Cases Table */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50 border-b border-gray-200">
                  <tr>
                    <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                      Название
                    </th>
                    <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                      Отрасль
                    </th>
                    <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                      Статус
                    </th>
                    <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                      Просмотры
                    </th>
                    <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                      Последнее изменение
                    </th>
                    <th className="px-6 py-4 text-right text-xs font-semibold text-gray-600 uppercase tracking-wider">
                      Действия
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {mockCases.map((caseItem) => (
                    <tr key={caseItem.id} className="hover:bg-gray-50 transition-colors">
                      <td className="px-6 py-4">
                        <div className="text-sm font-semibold text-gray-900">{caseItem.title}</div>
                      </td>
                      <td className="px-6 py-4">
                        <span className="text-sm text-gray-600">{caseItem.industry}</span>
                      </td>
                      <td className="px-6 py-4">
                        <span className={`inline-flex px-3 py-1 rounded-full text-xs font-semibold ${
                          caseItem.status === 'Опубликован' 
                            ? 'bg-green-100 text-green-800' 
                            : 'bg-yellow-100 text-yellow-800'
                        }`}>
                          {caseItem.status}
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center text-sm text-gray-600">
                          <Eye className="w-4 h-4 mr-1" />
                          {caseItem.views.toLocaleString()}
                        </div>
                      </td>
                      <td className="px-6 py-4 text-sm text-gray-600">
                        {new Date(caseItem.lastModified).toLocaleDateString('ru-RU', { 
                          day: 'numeric',
                          month: 'short', 
                          year: 'numeric' 
                        })}
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center justify-end space-x-2">
                          <Link to={`/case/${caseItem.id}`} target="_blank">
                            <button className="p-2 text-gray-600 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors">
                              <Eye className="w-4 h-4" />
                            </button>
                          </Link>
                          <Link to={`/admin/cases/${caseItem.id}/edit`}>
                            <button className="p-2 text-gray-600 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors">
                              <Edit className="w-4 h-4" />
                            </button>
                          </Link>
                          <button className="p-2 text-gray-600 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors">
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
