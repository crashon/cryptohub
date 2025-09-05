import { NewsItem } from '../types';

export const MOCK_NEWS: NewsItem[] = [
  {
    id: 'btc-etf-approval',
    title: '비트코인 ETF 승인으로 기관 투자 급증',
    summary: 'SEC의 비트코인 ETF 승인 이후 기관 투자자들의 암호화폐 시장 진입이 가속화되고 있습니다.',
    content: '미국 증권거래위원회(SEC)가 비트코인 현물 ETF를 승인한 이후, 기관 투자자들의 암호화폐 시장 참여가 급격히 증가하고 있습니다...',
    category: 'market',
    date: '2024-01-15',
    image: '/images/news/btc-etf.jpg',
    isHot: true,
    sentiment: 85
  },
  {
    id: 'ethereum-upgrade',
    title: '이더리움 2.0 업그레이드 완료, 거래 속도 10배 향상',
    summary: '이더리움의 최신 업그레이드로 거래 처리 속도가 대폭 개선되었습니다.',
    category: 'technology',
    date: '2024-01-14',
    image: '/images/news/ethereum-upgrade.jpg',
    sentiment: 75
  },
  {
    id: 'defi-regulation',
    title: '유럽연합, DeFi 규제 프레임워크 발표',
    summary: 'EU가 탈중앙화 금융(DeFi)에 대한 포괄적인 규제 방안을 공개했습니다.',
    category: 'regulation',
    date: '2024-01-13',
    image: '/images/news/eu-regulation.jpg',
    sentiment: -20
  },
  {
    id: 'solana-partnership',
    title: '솔라나, 주요 결제 업체와 파트너십 체결',
    summary: '솔라나가 글로벌 결제 서비스 업체와의 전략적 파트너십을 통해 실용성을 확대합니다.',
    category: 'partnership',
    date: '2024-01-12',
    image: '/images/news/solana-partnership.jpg',
    isHot: true,
    sentiment: 65
  },
  {
    id: 'crypto-market-analysis',
    title: '2024년 암호화폐 시장 전망: 전문가 분석',
    summary: '주요 암호화폐 분석가들이 예측하는 2024년 시장 동향과 투자 전략을 살펴봅니다.',
    category: 'analysis',
    date: '2024-01-11',
    image: '/images/news/market-analysis.jpg',
    sentiment: 45
  },
  {
    id: 'nft-gaming-boom',
    title: 'NFT 게임 시장, 전년 대비 300% 성장',
    summary: 'Play-to-Earn 게임의 인기와 함께 NFT 게임 시장이 폭발적으로 성장하고 있습니다.',
    category: 'technology',
    date: '2024-01-10',
    image: '/images/news/nft-gaming.jpg',
    sentiment: 70
  }
];

// Real-time news fetching function (mock implementation)
export const fetchRealTimeNews = async (): Promise<NewsItem[]> => {
  // In production, this would call NewsAPI or similar service
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(MOCK_NEWS);
    }, 1000);
  });
};

export const fetchNewsByCategory = async (category: string): Promise<NewsItem[]> => {
  return MOCK_NEWS.filter(news => news.category === category);
};
