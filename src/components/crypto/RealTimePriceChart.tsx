import React, { useState, useEffect } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, CandlestickChart } from 'recharts';
import { useWebSocket } from '../../contexts/WebSocketContext';
import { PriceData, CandlestickData } from '../../types';

interface ChartData {
  timestamp: number;
  price: number;
  time: string;
}

const RealTimePriceChart: React.FC = () => {
  const { prices, candlestickData, subscribe, isConnected } = useWebSocket();
  const [selectedSymbol, setSelectedSymbol] = useState('btc');
  const [chartType, setChartType] = useState<'line' | 'candlestick' | 'technical'>('line');
  const [timeframe, setTimeframe] = useState('1m');
  const [chartData, setChartData] = useState<ChartData[]>([]);
  const [showTechnicalAnalysis, setShowTechnicalAnalysis] = useState(false);

  const symbols = ['btc', 'eth', 'bnb', 'sol', 'ada'];
  const timeframes = ['1m', '5m', '15m', '1h', '4h', '1d'];

  useEffect(() => {
    // Subscribe to selected symbol
    subscribe(selectedSymbol);
  }, [selectedSymbol, subscribe]);

  useEffect(() => {
    // Update chart data when price changes
    const currentPrice = prices[selectedSymbol];
    if (currentPrice) {
      const newDataPoint: ChartData = {
        timestamp: currentPrice.timestamp,
        price: currentPrice.price,
        time: new Date(currentPrice.timestamp).toLocaleTimeString('ko-KR', {
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit'
        })
      };

      setChartData(prev => {
        const updated = [...prev, newDataPoint];
        return updated.slice(-50); // Keep last 50 data points
      });
    }
  }, [prices, selectedSymbol]);

  const currentPrice = prices[selectedSymbol];
  const priceChange = currentPrice?.change_24h || 0;
  const priceChangePercent = currentPrice?.change_percentage_24h || 0;

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('ko-KR', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 2,
      maximumFractionDigits: 6
    }).format(price);
  };

  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white p-3 border border-gray-200 rounded-lg shadow-lg">
          <p className="text-sm text-gray-600">{`시간: ${label}`}</p>
          <p className="text-sm font-medium text-gray-900">
            {`가격: ${formatPrice(payload[0].value)}`}
          </p>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="bg-white rounded-xl shadow-lg p-6">
      {/* Header Controls */}
      <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center mb-6 space-y-4 lg:space-y-0">
        <div className="flex items-center space-x-4">
          <h3 className="text-xl font-bold text-gray-900">실시간 가격 차트</h3>
          <div className={`flex items-center space-x-2 px-3 py-1 rounded-full text-sm ${
            isConnected ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
          }`}>
            <div className={`w-2 h-2 rounded-full ${isConnected ? 'bg-green-500' : 'bg-red-500'}`}></div>
            <span>{isConnected ? '실시간 연결됨' : '연결 끊김'}</span>
          </div>
        </div>

        <div className="flex flex-wrap gap-2">
          {/* Symbol Selection */}
          <select
            value={selectedSymbol}
            onChange={(e) => setSelectedSymbol(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            {symbols.map(symbol => (
              <option key={symbol} value={symbol}>
                {symbol.toUpperCase()}
              </option>
            ))}
          </select>

          {/* Chart Type Selection */}
          <select
            value={chartType}
            onChange={(e) => setChartType(e.target.value as 'line' | 'candlestick' | 'technical')}
            className="px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="line">라인 차트</option>
            <option value="candlestick">캔들스틱</option>
            <option value="technical">기술적 분석</option>
          </select>

          {/* Timeframe Selection */}
          <select
            value={timeframe}
            onChange={(e) => setTimeframe(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            {timeframes.map(tf => (
              <option key={tf} value={tf}>{tf}</option>
            ))}
          </select>

          {/* Technical Analysis Toggle */}
          <button
            onClick={() => setShowTechnicalAnalysis(!showTechnicalAnalysis)}
            className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
              showTechnicalAnalysis
                ? 'bg-blue-600 text-white'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            기술적 분석
          </button>
        </div>
      </div>

      {/* Price Info */}
      {currentPrice && (
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
          <div className="bg-gray-50 rounded-lg p-4">
            <div className="text-sm text-gray-600">현재가</div>
            <div className="text-xl font-bold text-gray-900">
              {formatPrice(currentPrice.price)}
            </div>
          </div>
          <div className="bg-gray-50 rounded-lg p-4">
            <div className="text-sm text-gray-600">24시간 변동</div>
            <div className={`text-xl font-bold ${priceChange >= 0 ? 'text-green-600' : 'text-red-600'}`}>
              {priceChange >= 0 ? '+' : ''}{priceChange.toFixed(2)}%
            </div>
          </div>
          <div className="bg-gray-50 rounded-lg p-4">
            <div className="text-sm text-gray-600">거래량 (24h)</div>
            <div className="text-xl font-bold text-gray-900">
              {currentPrice.volume_24h ? 
                new Intl.NumberFormat('ko-KR', { notation: 'compact' }).format(currentPrice.volume_24h) : 
                'N/A'
              }
            </div>
          </div>
          <div className="bg-gray-50 rounded-lg p-4">
            <div className="text-sm text-gray-600">마지막 업데이트</div>
            <div className="text-sm text-gray-900">
              {new Date(currentPrice.timestamp).toLocaleTimeString('ko-KR')}
            </div>
          </div>
        </div>
      )}

      {/* Chart */}
      <div className="h-96">
        {chartData.length > 0 ? (
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis 
                dataKey="time" 
                stroke="#666"
                fontSize={12}
                interval="preserveStartEnd"
              />
              <YAxis 
                stroke="#666"
                fontSize={12}
                domain={['dataMin - 100', 'dataMax + 100']}
                tickFormatter={(value) => `$${value.toLocaleString()}`}
              />
              <Tooltip content={<CustomTooltip />} />
              <Line
                type="monotone"
                dataKey="price"
                stroke="#3b82f6"
                strokeWidth={2}
                dot={false}
                activeDot={{ r: 4, stroke: '#3b82f6', strokeWidth: 2 }}
              />
            </LineChart>
          </ResponsiveContainer>
        ) : (
          <div className="flex items-center justify-center h-full">
            <div className="text-center">
              <div className="loading-spinner mx-auto mb-4"></div>
              <p className="text-gray-600">실시간 데이터 로딩 중...</p>
            </div>
          </div>
        )}
      </div>

      {/* Chart Controls */}
      <div className="mt-6 flex flex-wrap gap-2">
        <button className="px-4 py-2 bg-blue-100 text-blue-700 rounded-lg text-sm font-medium hover:bg-blue-200 transition-colors">
          알림 설정
        </button>
        <button className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg text-sm font-medium hover:bg-gray-200 transition-colors">
          차트 저장
        </button>
        <button className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg text-sm font-medium hover:bg-gray-200 transition-colors">
          전체화면
        </button>
      </div>
    </div>
  );
};

export default RealTimePriceChart;
