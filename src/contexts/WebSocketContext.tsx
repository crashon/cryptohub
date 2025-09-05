import React, { createContext, useContext, useEffect, useState, useCallback, useRef } from 'react';
import { PriceData, CandlestickData, WebSocketMessage } from '../types';

interface WebSocketContextType {
  isConnected: boolean;
  prices: { [symbol: string]: PriceData };
  candlestickData: { [symbol: string]: CandlestickData[] };
  subscribe: (symbol: string) => void;
  unsubscribe: (symbol: string) => void;
  reconnect: () => void;
  connectionStatus: 'connecting' | 'connected' | 'disconnected' | 'error';
}

const WebSocketContext = createContext<WebSocketContextType | undefined>(undefined);

export const useWebSocket = () => {
  const context = useContext(WebSocketContext);
  if (!context) {
    throw new Error('useWebSocket must be used within a WebSocketProvider');
  }
  return context;
};

export const WebSocketProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [isConnected, setIsConnected] = useState(false);
  const [connectionStatus, setConnectionStatus] = useState<'connecting' | 'connected' | 'disconnected' | 'error'>('disconnected');
  const [prices, setPrices] = useState<{ [symbol: string]: PriceData }>({});
  const [candlestickData, setCandlestickData] = useState<{ [symbol: string]: CandlestickData[] }>({});
  const [subscribedSymbols, setSubscribedSymbols] = useState<Set<string>>(new Set());
  
  const wsRef = useRef<WebSocket | null>(null);
  const reconnectTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const reconnectAttemptsRef = useRef(0);
  const maxReconnectAttempts = 10;

  const connect = useCallback(() => {
    if (wsRef.current?.readyState === WebSocket.OPEN) {
      return;
    }

    setConnectionStatus('connecting');
    
    try {
      // Using Binance WebSocket API for real-time data
      wsRef.current = new WebSocket('wss://stream.binance.com:9443/ws/!ticker@arr');
      
      wsRef.current.onopen = () => {
        console.log('WebSocket connected');
        setIsConnected(true);
        setConnectionStatus('connected');
        reconnectAttemptsRef.current = 0;
        
        // Subscribe to existing symbols
        subscribedSymbols.forEach(symbol => {
          subscribeToSymbol(symbol);
        });
      };

      wsRef.current.onmessage = (event) => {
        try {
          const data = JSON.parse(event.data);
          
          if (Array.isArray(data)) {
            // Handle ticker array data
            data.forEach((ticker: any) => {
              const symbol = ticker.s?.toLowerCase().replace('usdt', '');
              if (symbol && subscribedSymbols.has(symbol)) {
                const priceData: PriceData = {
                  symbol,
                  price: parseFloat(ticker.c),
                  change_24h: parseFloat(ticker.P),
                  change_percentage_24h: parseFloat(ticker.P),
                  volume_24h: parseFloat(ticker.v),
                  timestamp: Date.now()
                };
                
                setPrices(prev => ({
                  ...prev,
                  [symbol]: priceData
                }));
              }
            });
          } else if (data.k) {
            // Handle kline/candlestick data
            const kline = data.k;
            const symbol = kline.s?.toLowerCase().replace('usdt', '');
            
            if (symbol && subscribedSymbols.has(symbol)) {
              const candlestick: CandlestickData = {
                timestamp: kline.t,
                open: parseFloat(kline.o),
                high: parseFloat(kline.h),
                low: parseFloat(kline.l),
                close: parseFloat(kline.c),
                volume: parseFloat(kline.v)
              };
              
              setCandlestickData(prev => {
                const existing = prev[symbol] || [];
                const updated = [...existing, candlestick].slice(-50); // Keep last 50 candles
                return {
                  ...prev,
                  [symbol]: updated
                };
              });
            }
          }
        } catch (error) {
          console.error('Error parsing WebSocket message:', error);
        }
      };

      wsRef.current.onclose = () => {
        console.log('WebSocket disconnected');
        setIsConnected(false);
        setConnectionStatus('disconnected');
        
        // Attempt to reconnect
        if (reconnectAttemptsRef.current < maxReconnectAttempts) {
          reconnectAttemptsRef.current++;
          const delay = Math.min(1000 * Math.pow(2, reconnectAttemptsRef.current), 30000);
          
          reconnectTimeoutRef.current = setTimeout(() => {
            connect();
          }, delay);
        }
      };

      wsRef.current.onerror = (error) => {
        console.error('WebSocket error:', error);
        setConnectionStatus('error');
      };
    } catch (error) {
      console.error('Failed to create WebSocket connection:', error);
      setConnectionStatus('error');
    }
  }, [subscribedSymbols]);

  const subscribeToSymbol = useCallback((symbol: string) => {
    if (wsRef.current?.readyState === WebSocket.OPEN) {
      // Subscribe to both ticker and kline data
      const tickerStream = `${symbol}usdt@ticker`;
      const klineStream = `${symbol}usdt@kline_1m`;
      
      wsRef.current.send(JSON.stringify({
        method: 'SUBSCRIBE',
        params: [tickerStream, klineStream],
        id: Date.now()
      }));
    }
  }, []);

  const subscribe = useCallback((symbol: string) => {
    const normalizedSymbol = symbol.toLowerCase();
    setSubscribedSymbols(prev => new Set([...prev, normalizedSymbol]));
    
    if (isConnected) {
      subscribeToSymbol(normalizedSymbol);
    }
  }, [isConnected, subscribeToSymbol]);

  const unsubscribe = useCallback((symbol: string) => {
    const normalizedSymbol = symbol.toLowerCase();
    setSubscribedSymbols(prev => {
      const newSet = new Set(prev);
      newSet.delete(normalizedSymbol);
      return newSet;
    });
    
    if (wsRef.current?.readyState === WebSocket.OPEN) {
      const tickerStream = `${normalizedSymbol}usdt@ticker`;
      const klineStream = `${normalizedSymbol}usdt@kline_1m`;
      
      wsRef.current.send(JSON.stringify({
        method: 'UNSUBSCRIBE',
        params: [tickerStream, klineStream],
        id: Date.now()
      }));
    }
  }, []);

  const reconnect = useCallback(() => {
    if (reconnectTimeoutRef.current) {
      clearTimeout(reconnectTimeoutRef.current);
    }
    
    if (wsRef.current) {
      wsRef.current.close();
    }
    
    reconnectAttemptsRef.current = 0;
    connect();
  }, [connect]);

  useEffect(() => {
    // Auto-subscribe to major cryptocurrencies
    const majorSymbols = ['btc', 'eth', 'bnb', 'sol', 'ada'];
    majorSymbols.forEach(symbol => subscribe(symbol));
    
    connect();

    return () => {
      if (reconnectTimeoutRef.current) {
        clearTimeout(reconnectTimeoutRef.current);
      }
      if (wsRef.current) {
        wsRef.current.close();
      }
    };
  }, []);

  return (
    <WebSocketContext.Provider
      value={{
        isConnected,
        prices,
        candlestickData,
        subscribe,
        unsubscribe,
        reconnect,
        connectionStatus
      }}
    >
      {children}
    </WebSocketContext.Provider>
  );
};
