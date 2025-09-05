import React, { useState } from 'react';
import { useAlerts } from '../../hooks/useAlerts';
import { PriceAlert } from '../../types';
import { ALERT_TEMPLATES, getTemplatesByCategory, getPopularTemplates } from '../../types/alertTemplates';

const AlertManagement: React.FC = () => {
  const {
    alerts,
    alertHistory,
    addAlert,
    removeAlert,
    toggleAlert,
    clearTriggeredAlerts,
    clearAlertHistory,
    requestNotificationPermission,
    getAlertStats,
    exportAlerts,
    importAlerts,
  } = useAlerts();

  const [showAddForm, setShowAddForm] = useState(false);
  const [showTemplates, setShowTemplates] = useState(false);
  const [selectedTemplate, setSelectedTemplate] = useState<string>('');
  const [activeTab, setActiveTab] = useState<'active' | 'history' | 'templates'>('active');
  const [formData, setFormData] = useState({
    symbol: 'btc',
    type: 'price' as 'price' | 'percentage',
    condition: 'above' as 'above' | 'below',
    value: '',
  });

  const stats = getAlertStats();
  const popularTemplates = getPopularTemplates(6);

  const handleAddAlert = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.value) return;

    addAlert({
      symbol: formData.symbol,
      type: formData.type,
      condition: formData.condition,
      value: parseFloat(formData.value),
      isActive: true,
    });

    setFormData({
      symbol: 'btc',
      type: 'price',
      condition: 'above',
      value: '',
    });
    setShowAddForm(false);
  };

  const handleTemplateSelect = (templateId: string) => {
    const template = ALERT_TEMPLATES.find(t => t.id === templateId);
    if (template && template.defaultValues) {
      setFormData({
        symbol: template.defaultValues.symbol?.toLowerCase() || 'btc',
        type: template.category === 'price' ? 'price' : 'percentage',
        condition: 'above',
        value: template.defaultValues.price?.toString() || template.defaultValues.percentage?.toString() || '',
      });
      setSelectedTemplate(templateId);
      setShowTemplates(false);
      setShowAddForm(true);
    }
  };

  const handleFileImport = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      importAlerts(file);
      e.target.value = '';
    }
  };

  const formatAlertValue = (alert: PriceAlert) => {
    if (alert.type === 'price') {
      return `$${alert.value.toLocaleString()}`;
    }
    return `${alert.value}%`;
  };

  const getAlertStatusColor = (alert: PriceAlert) => {
    if (alert.triggeredAt) return 'text-red-600 bg-red-100';
    if (!alert.isActive) return 'text-gray-600 bg-gray-100';
    return 'text-green-600 bg-green-100';
  };

  const getAlertStatusText = (alert: PriceAlert) => {
    if (alert.triggeredAt) return '발동됨';
    if (!alert.isActive) return '비활성';
    return '활성';
  };

  return (
    <div className="space-y-6">
      {/* Header Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white rounded-xl shadow-lg p-6">
          <div className="flex items-center">
            <div className="p-3 rounded-full bg-blue-100 text-blue-600">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-5 5v-5z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4" />
              </svg>
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">활성 알림</p>
              <p className="text-2xl font-bold text-gray-900">{stats.active}</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-lg p-6">
          <div className="flex items-center">
            <div className="p-3 rounded-full bg-green-100 text-green-600">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4" />
              </svg>
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">발동된 알림</p>
              <p className="text-2xl font-bold text-gray-900">{stats.triggered}</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-lg p-6">
          <div className="flex items-center">
            <div className="p-3 rounded-full bg-purple-100 text-purple-600">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 00-2-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v4" />
              </svg>
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">전체 알림</p>
              <p className="text-2xl font-bold text-gray-900">{stats.total}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="bg-white rounded-xl shadow-lg p-6">
        <div className="flex flex-wrap gap-4">
          <button
            onClick={() => setShowAddForm(true)}
            className="btn-primary flex items-center space-x-2"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
            </svg>
            <span>새 알림 추가</span>
          </button>

          <button
            onClick={() => setShowTemplates(true)}
            className="btn-secondary flex items-center space-x-2"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 5a1 1 0 011-1h14a1 1 0 011 1v2a1 1 0 01-1 1H5a1 1 0 01-1-1V5zM4 13a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H5a1 1 0 01-1-1v-6zM16 13a1 1 0 011-1h2a1 1 0 011 1v6a1 1 0 01-1 1h-2a1 1 0 01-1-1v-6z" />
            </svg>
            <span>템플릿 사용</span>
          </button>

          <button
            onClick={requestNotificationPermission}
            className="btn-secondary flex items-center space-x-2"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-5 5v-5z" />
            </svg>
            <span>알림 권한 요청</span>
          </button>

          <button
            onClick={exportAlerts}
            className="btn-secondary flex items-center space-x-2"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
            <span>내보내기</span>
          </button>

          <label className="btn-secondary flex items-center space-x-2 cursor-pointer">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M9 19l3 3m0 0l3-3m-3 3V10" />
            </svg>
            <span>가져오기</span>
            <input
              type="file"
              accept=".json"
              onChange={handleFileImport}
              className="hidden"
            />
          </label>
        </div>
      </div>

      {/* Tabs */}
      <div className="bg-white rounded-xl shadow-lg">
        <div className="border-b border-gray-200">
          <nav className="flex space-x-8 px-6">
            {[
              { id: 'active', label: '활성 알림', count: stats.active },
              { id: 'history', label: '알림 기록', count: alertHistory.length },
              { id: 'templates', label: '템플릿', count: ALERT_TEMPLATES.length },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`py-4 px-1 border-b-2 font-medium text-sm ${
                  activeTab === tab.id
                    ? 'border-blue-500 text-blue-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                {tab.label} ({tab.count})
              </button>
            ))}
          </nav>
        </div>

        <div className="p-6">
          {/* Active Alerts Tab */}
          {activeTab === 'active' && (
            <div className="space-y-4">
              {alerts.length === 0 ? (
                <div className="text-center py-12">
                  <div className="text-6xl mb-4">🔔</div>
                  <h3 className="text-xl font-medium text-gray-900 mb-2">
                    설정된 알림이 없습니다
                  </h3>
                  <p className="text-gray-600 mb-6">
                    가격 변동 알림을 설정하여 중요한 순간을 놓치지 마세요
                  </p>
                  <button
                    onClick={() => setShowAddForm(true)}
                    className="btn-primary"
                  >
                    첫 번째 알림 만들기
                  </button>
                </div>
              ) : (
                <>
                  <div className="flex justify-between items-center">
                    <h3 className="text-lg font-semibold text-gray-900">
                      활성 알림 목록
                    </h3>
                    {stats.triggered > 0 && (
                      <button
                        onClick={clearTriggeredAlerts}
                        className="text-sm text-red-600 hover:text-red-800"
                      >
                        발동된 알림 정리
                      </button>
                    )}
                  </div>

                  <div className="space-y-3">
                    {alerts.map((alert) => (
                      <div
                        key={alert.id}
                        className="flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:border-gray-300 transition-colors"
                      >
                        <div className="flex items-center space-x-4">
                          <div className={`px-2 py-1 rounded-full text-xs font-medium ${getAlertStatusColor(alert)}`}>
                            {getAlertStatusText(alert)}
                          </div>
                          <div>
                            <div className="font-medium text-gray-900">
                              {alert.symbol.toUpperCase()} {alert.condition === 'above' ? '≥' : '≤'} {formatAlertValue(alert)}
                            </div>
                            <div className="text-sm text-gray-600">
                              {alert.type === 'price' ? '가격 알림' : '변동률 알림'} • 
                              {new Date(alert.createdAt).toLocaleDateString('ko-KR')}
                            </div>
                            {alert.message && (
                              <div className="text-sm text-blue-600 mt-1">
                                {alert.message}
                              </div>
                            )}
                          </div>
                        </div>

                        <div className="flex items-center space-x-2">
                          <button
                            onClick={() => toggleAlert(alert.id)}
                            className={`p-2 rounded-lg transition-colors ${
                              alert.isActive && !alert.triggeredAt
                                ? 'text-green-600 hover:bg-green-50'
                                : 'text-gray-400 hover:bg-gray-50'
                            }`}
                          >
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-5 5v-5z" />
                            </svg>
                          </button>
                          <button
                            onClick={() => removeAlert(alert.id)}
                            className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                          >
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                            </svg>
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </>
              )}
            </div>
          )}

          {/* History Tab */}
          {activeTab === 'history' && (
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <h3 className="text-lg font-semibold text-gray-900">
                  알림 기록
                </h3>
                {alertHistory.length > 0 && (
                  <button
                    onClick={clearAlertHistory}
                    className="text-sm text-red-600 hover:text-red-800"
                  >
                    기록 삭제
                  </button>
                )}
              </div>

              {alertHistory.length === 0 ? (
                <div className="text-center py-12">
                  <div className="text-6xl mb-4">📋</div>
                  <h3 className="text-xl font-medium text-gray-900 mb-2">
                    알림 기록이 없습니다
                  </h3>
                  <p className="text-gray-600">
                    발동된 알림들이 여기에 표시됩니다
                  </p>
                </div>
              ) : (
                <div className="space-y-3">
                  {alertHistory.map((alert) => (
                    <div
                      key={`${alert.id}-${alert.triggeredAt}`}
                      className="p-4 border border-gray-200 rounded-lg"
                    >
                      <div className="flex items-center justify-between">
                        <div>
                          <div className="font-medium text-gray-900">
                            {alert.symbol.toUpperCase()} {alert.condition === 'above' ? '≥' : '≤'} {formatAlertValue(alert)}
                          </div>
                          <div className="text-sm text-gray-600">
                            발동 시간: {alert.triggeredAt ? new Date(alert.triggeredAt).toLocaleString('ko-KR') : ''}
                          </div>
                          {alert.message && (
                            <div className="text-sm text-blue-600 mt-1">
                              {alert.message}
                            </div>
                          )}
                        </div>
                        <div className="px-2 py-1 rounded-full text-xs font-medium bg-red-100 text-red-800">
                          발동됨
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* Templates Tab */}
          {activeTab === 'templates' && (
            <div className="space-y-6">
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-4">
                  인기 템플릿
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {popularTemplates.map((template) => (
                    <div
                      key={template.id}
                      className="p-4 border border-gray-200 rounded-lg hover:border-blue-300 hover:bg-blue-50 cursor-pointer transition-colors"
                      onClick={() => handleTemplateSelect(template.id)}
                    >
                      <div className="flex items-center justify-between mb-2">
                        <h4 className="font-medium text-gray-900">{template.name}</h4>
                        <div className="flex items-center space-x-1">
                          <span className="text-yellow-400">★</span>
                          <span className="text-sm text-gray-600">{template.rating}</span>
                        </div>
                      </div>
                      <p className="text-sm text-gray-600 mb-3">{template.description}</p>
                      <div className="flex items-center justify-between">
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                          template.difficulty === 'low' ? 'bg-green-100 text-green-800' :
                          template.difficulty === 'medium' ? 'bg-yellow-100 text-yellow-800' :
                          'bg-red-100 text-red-800'
                        }`}>
                          {template.difficulty === 'low' ? '쉬움' :
                           template.difficulty === 'medium' ? '보통' : '어려움'}
                        </span>
                        <span className="text-xs text-gray-500">
                          {template.usageCount}회 사용
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Add Alert Modal */}
      {showAddForm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl p-6 w-full max-w-md mx-4">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-semibold text-gray-900">새 알림 추가</h3>
              <button
                onClick={() => setShowAddForm(false)}
                className="text-gray-400 hover:text-gray-600"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            <form onSubmit={handleAddAlert} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  암호화폐
                </label>
                <select
                  value={formData.symbol}
                  onChange={(e) => setFormData({ ...formData, symbol: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="btc">Bitcoin (BTC)</option>
                  <option value="eth">Ethereum (ETH)</option>
                  <option value="bnb">Binance Coin (BNB)</option>
                  <option value="sol">Solana (SOL)</option>
                  <option value="ada">Cardano (ADA)</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  알림 유형
                </label>
                <select
                  value={formData.type}
                  onChange={(e) => setFormData({ ...formData, type: e.target.value as 'price' | 'percentage' })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="price">가격 기준</option>
                  <option value="percentage">변동률 기준</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  조건
                </label>
                <select
                  value={formData.condition}
                  onChange={(e) => setFormData({ ...formData, condition: e.target.value as 'above' | 'below' })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="above">이상</option>
                  <option value="below">이하</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  값 {formData.type === 'price' ? '(USD)' : '(%)'}
                </label>
                <input
                  type="number"
                  step={formData.type === 'price' ? '0.000001' : '0.01'}
                  value={formData.value}
                  onChange={(e) => setFormData({ ...formData, value: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder={formData.type === 'price' ? '50000' : '5'}
                  required
                />
              </div>

              <div className="flex space-x-3 pt-4">
                <button
                  type="button"
                  onClick={() => setShowAddForm(false)}
                  className="flex-1 btn-secondary"
                >
                  취소
                </button>
                <button
                  type="submit"
                  className="flex-1 btn-primary"
                >
                  알림 추가
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Template Selection Modal */}
      {showTemplates && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl p-6 w-full max-w-4xl mx-4 max-h-[80vh] overflow-y-auto">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-semibold text-gray-900">알림 템플릿 선택</h3>
              <button
                onClick={() => setShowTemplates(false)}
                className="text-gray-400 hover:text-gray-600"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {ALERT_TEMPLATES.map((template) => (
                <div
                  key={template.id}
                  className="p-4 border border-gray-200 rounded-lg hover:border-blue-300 hover:bg-blue-50 cursor-pointer transition-colors"
                  onClick={() => handleTemplateSelect(template.id)}
                >
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="font-medium text-gray-900">{template.name}</h4>
                    <div className="flex items-center space-x-1">
                      <span className="text-yellow-400">★</span>
                      <span className="text-sm text-gray-600">{template.rating}</span>
                    </div>
                  </div>
                  <p className="text-sm text-gray-600 mb-3">{template.description}</p>
                  <div className="flex items-center justify-between">
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                      template.category === 'price' ? 'bg-blue-100 text-blue-800' :
                      template.category === 'sentiment' ? 'bg-purple-100 text-purple-800' :
                      template.category === 'technical' ? 'bg-green-100 text-green-800' :
                      template.category === 'risk' ? 'bg-red-100 text-red-800' :
                      'bg-gray-100 text-gray-800'
                    }`}>
                      {template.category}
                    </span>
                    <span className="text-xs text-gray-500">
                      {template.usageCount}회 사용
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AlertManagement;
