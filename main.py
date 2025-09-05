from flask import Flask, render_template, jsonify, request, send_from_directory
import os
from dotenv import load_dotenv

# Load environment variables
load_dotenv()

app = Flask(__name__)

# Get referral links from environment variables
def get_referral_link(exchange_id):
    """Generate referral link based on exchange and environment variables"""
    referral_codes = {
        'binance': os.getenv('BINANCE_REFERRAL_CODE', 'YOUR_REF_CODE'),
        'bybit': os.getenv('BYBIT_REFERRAL_CODE', 'YOUR_REF_CODE'),
        'okx': os.getenv('OKX_REFERRAL_CODE', 'YOUR_REF_CODE'),
        'deribit': os.getenv('DERIBIT_REFERRAL_CODE', 'YOUR_REF_CODE'),
        'bitmex': os.getenv('BITMEX_REFERRAL_CODE', 'YOUR_REF_CODE')
    }
    
    referral_urls = {
        'binance': os.getenv('BINANCE_REFERRAL_URL', 'https://accounts.binance.com/register?ref='),
        'bybit': os.getenv('BYBIT_REFERRAL_URL', 'https://www.bybit.com/register?affiliate_id='),
        'okx': os.getenv('OKX_REFERRAL_URL', 'https://www.okx.com/join/'),
        'deribit': os.getenv('DERIBIT_REFERRAL_URL', 'https://www.deribit.com/reg-'),
        'bitmex': os.getenv('BITMEX_REFERRAL_URL', 'https://www.bitmex.com/register/')
    }
    
    code = referral_codes.get(exchange_id, 'YOUR_REF_CODE')
    url = referral_urls.get(exchange_id, '#')
    
    return f"{url}{code}"

# Exchange data with dynamic referral links
EXCHANGES = {
    'binance': {
        'name': 'Binance',
        'logo': '/static/images/binance-logo.png',
        'rating': 4.8,
        'fees': '0.02% - 0.10%',
        'leverage': '최대 125x',
        'bonus': '첫 입금 시 10% 캐시백',
        'referral_link': get_referral_link('binance'),
        'pros': ['세계 최대 거래량', '다양한 거래 옵션', '높은 보안성'],
        'cons': ['복잡한 인터페이스', '한국 서비스 제한'],
        'description': '세계 최대의 암호화폐 거래소로 선물 및 옵션 거래에 최적화된 플랫폼입니다.'
    },
    'bybit': {
        'name': 'Bybit',
        'logo': '/static/images/bybit-logo.png',
        'rating': 4.6,
        'fees': '0.01% - 0.075%',
        'leverage': '최대 100x',
        'bonus': '신규 가입 시 $30 보너스',
        'referral_link': get_referral_link('bybit'),
        'pros': ['사용자 친화적 인터페이스', '빠른 실행 속도', '24/7 고객 지원'],
        'cons': ['상대적으로 적은 거래량', '제한된 현물 거래'],
        'description': '파생상품 거래에 특화된 플랫폼으로 초보자도 쉽게 사용할 수 있습니다.'
    },
    'okx': {
        'name': 'OKX',
        'logo': '/static/images/okx-logo.png',
        'rating': 4.5,
        'fees': '0.02% - 0.08%',
        'leverage': '최대 100x',
        'bonus': '거래 수수료 20% 할인',
        'referral_link': get_referral_link('okx'),
        'pros': ['다양한 금융 상품', '고급 거래 도구', '경쟁력 있는 수수료'],
        'cons': ['복잡한 기능', '학습 곡선 존재'],
        'description': '전문 트레이더를 위한 고급 기능과 도구를 제공하는 종합 거래소입니다.'
    },
    'deribit': {
        'name': 'Deribit',
        'logo': '/static/images/deribit-logo.png',
        'rating': 4.3,
        'fees': '0.00% - 0.125%',
        'leverage': '최대 100x',
        'bonus': '첫 거래 수수료 면제',
        'referral_link': get_referral_link('deribit'),
        'pros': ['옵션 거래 전문', '높은 유동성', '고급 거래 도구'],
        'cons': ['제한된 코인 지원', '복잡한 인터페이스'],
        'description': '비트코인과 이더리움 옵션 거래에 특화된 전문 플랫폼입니다.'
    }
}

@app.route('/')
def home():
    """홈페이지 - 랜딩 페이지"""
    return render_template('index.html', exchanges=EXCHANGES)

@app.route('/exchanges')
def exchanges():
    """거래소 목록 페이지"""
    return render_template('exchanges.html', exchanges=EXCHANGES)

@app.route('/exchange/<exchange_id>')
def exchange_detail(exchange_id):
    """개별 거래소 상세 페이지"""
    if exchange_id not in EXCHANGES:
        return "거래소를 찾을 수 없습니다.", 404
    
    exchange = EXCHANGES[exchange_id]
    return render_template('exchange_detail.html', exchange=exchange, exchange_id=exchange_id)

@app.route('/guides')
def guides():
    """가이드/교육 페이지"""
    guides_data = [
        {
            'title': '선물 거래 기초',
            'description': '암호화폐 선물 거래의 기본 개념과 시작 방법',
            'url': '/guide/futures-basics'
        },
        {
            'title': '옵션 거래 전략',
            'description': '옵션 거래의 다양한 전략과 리스크 관리',
            'url': '/guide/options-strategy'
        },
        {
            'title': '리스크 관리',
            'description': '안전한 거래를 위한 리스크 관리 방법',
            'url': '/guide/risk-management'
        }
    ]
    return render_template('guides.html', guides=guides_data)

@app.route('/guide/<guide_id>')
def guide_detail(guide_id):
    """개별 가이드 상세 페이지"""
    guides_data = {
        'trading-psychology': {
            'title': '트레이딩 심리학',
            'description': '감정 관리와 트레이딩 심리학을 마스터하세요',
            'difficulty': '중급',
            'duration': '50분',
            'students': '1,560',
            'icon': 'fas fa-brain',
            'content': '''
                <h2>트레이딩 심리학의 중요성</h2>
                <p>성공적인 트레이딩의 80%는 심리적 요소에 달려있습니다.</p>
                
                <h3>주요 심리적 함정</h3>
                <ul>
                    <li><strong>FOMO (Fear of Missing Out):</strong> 놓칠까봐 하는 두려움</li>
                    <li><strong>손실 회피:</strong> 손실을 인정하지 않으려는 심리</li>
                    <li><strong>과신:</strong> 연승 후 생기는 자만심</li>
                </ul>
                
                <h2>감정 관리 방법</h2>
                <ul>
                    <li><strong>거래 계획 수립:</strong> 미리 정한 규칙 준수</li>
                    <li><strong>포지션 사이징:</strong> 감당할 수 있는 범위 내 거래</li>
                    <li><strong>휴식:</strong> 연속 손실 시 거래 중단</li>
                </ul>
            '''
        },
        'chart-analysis': {
            'title': '차트 분석 기초',
            'description': '기술적 분석의 기초부터 고급 패턴까지 학습하세요',
            'difficulty': '초급',
            'duration': '35분',
            'students': '3,200',
            'icon': 'fas fa-chart-bar',
            'content': '''
                <h2>차트 분석이란?</h2>
                <p>과거 가격 데이터를 분석하여 미래 가격 움직임을 예측하는 기법입니다.</p>
                
                <h3>기본 차트 유형</h3>
                <ul>
                    <li><strong>라인 차트:</strong> 종가만 연결한 단순한 차트</li>
                    <li><strong>캔들스틱:</strong> 시가, 고가, 저가, 종가 표시</li>
                    <li><strong>바 차트:</strong> OHLC 데이터 표시</li>
                </ul>
                
                <h2>주요 지표</h2>
                <ul>
                    <li><strong>이동평균선:</strong> 추세 파악</li>
                    <li><strong>RSI:</strong> 과매수/과매도 판단</li>
                    <li><strong>MACD:</strong> 모멘텀 분석</li>
                </ul>
            '''
        },
        'binance-complete': {
            'title': '바이낸스 완전 정복',
            'description': '바이낸스의 모든 기능을 마스터하는 완벽 가이드',
            'difficulty': '중급',
            'duration': '90분',
            'students': '1,890',
            'icon': 'fas fa-graduation-cap',
            'content': '''
                <h2>바이낸스 시작하기</h2>
                <p>세계 최대 암호화폐 거래소 바이낸스의 모든 기능을 완벽하게 활용해보세요.</p>
                
                <h3>계정 설정</h3>
                <ul>
                    <li><strong>회원가입:</strong> 이메일 인증 및 KYC 완료</li>
                    <li><strong>보안 설정:</strong> 2FA 활성화 필수</li>
                    <li><strong>입출금:</strong> 다양한 결제 수단 연결</li>
                </ul>
                
                <h2>거래 기능</h2>
                <ul>
                    <li><strong>현물 거래:</strong> 기본적인 매수/매도</li>
                    <li><strong>선물 거래:</strong> 레버리지 활용</li>
                    <li><strong>옵션 거래:</strong> 고급 파생상품</li>
                </ul>
                
                <h3>고급 기능</h3>
                <ul>
                    <li><strong>스테이킹:</strong> 코인 보유로 수익 창출</li>
                    <li><strong>런치패드:</strong> 신규 프로젝트 투자</li>
                    <li><strong>NFT 마켓플레이스:</strong> NFT 거래</li>
                </ul>
            '''
        },
        'defi-farming': {
            'title': 'DeFi 이자 농사 완전 가이드',
            'description': 'DeFi 프로토콜을 활용한 수익률 극대화 전략',
            'difficulty': '고급',
            'duration': '75분',
            'students': '890',
            'icon': 'fas fa-seedling',
            'content': '''
                <h2>DeFi 이자 농사란?</h2>
                <p>탈중앙화 금융(DeFi) 프로토콜에 유동성을 제공하여 수익을 얻는 방법입니다.</p>
                
                <h3>주요 프로토콜</h3>
                <ul>
                    <li><strong>Uniswap:</strong> 자동화된 마켓 메이커</li>
                    <li><strong>Compound:</strong> 대출/차입 프로토콜</li>
                    <li><strong>Aave:</strong> 유동성 풀 프로토콜</li>
                </ul>
                
                <h2>수익률 극대화 전략</h2>
                <ul>
                    <li><strong>LP 토큰 스테이킹:</strong> 추가 보상 획득</li>
                    <li><strong>컴파운딩:</strong> 수익 재투자</li>
                    <li><strong>가스비 최적화:</strong> 거래 비용 절약</li>
                </ul>
                
                <h3>주의사항</h3>
                <ul>
                    <li><strong>임시 손실:</strong> 가격 변동으로 인한 손실</li>
                    <li><strong>스마트 컨트랙트 리스크:</strong> 코드 버그 위험</li>
                    <li><strong>가스비:</strong> 이더리움 네트워크 수수료</li>
                </ul>
            '''
        },
        'crypto-basics': {
            'title': '암호화폐 기초',
            'description': '암호화폐의 기본 개념과 블록체인 기술을 이해해보세요',
            'difficulty': '초급',
            'duration': '30분',
            'students': '2,450',
            'icon': 'fas fa-coins',
            'content': '''
                <h2>암호화폐란 무엇인가요?</h2>
                <p>암호화폐는 암호화 기술을 사용하여 거래를 보호하고 새로운 단위의 생성을 제어하는 디지털 화폐입니다.</p>
                
                <h3>주요 특징</h3>
                <ul>
                    <li><strong>탈중앙화:</strong> 중앙 기관 없이 네트워크로 운영</li>
                    <li><strong>투명성:</strong> 모든 거래가 블록체인에 기록</li>
                    <li><strong>보안성:</strong> 암호화 기술로 보호</li>
                </ul>
                
                <h2>블록체인 기술</h2>
                <p>블록체인은 거래 정보를 블록 단위로 저장하고 체인으로 연결하는 분산 원장 기술입니다.</p>
            '''
        },
        'futures-basics': {
            'title': '선물 거래 기초',
            'description': '암호화폐 선물 거래의 기본 개념과 시작 방법을 배워보세요',
            'difficulty': '초급',
            'duration': '45분',
            'students': '1,890',
            'icon': 'fas fa-chart-line',
            'content': '''
                <h2>선물 거래란?</h2>
                <p>선물 거래는 미래의 특정 시점에 정해진 가격으로 자산을 사고팔기로 약속하는 계약입니다.</p>
                
                <h3>선물 거래의 장점</h3>
                <ul>
                    <li><strong>레버리지:</strong> 적은 자금으로 큰 포지션 가능</li>
                    <li><strong>헤징:</strong> 가격 변동 위험 회피</li>
                    <li><strong>공매도:</strong> 하락장에서도 수익 가능</li>
                </ul>
                
                <h2>주요 용어</h2>
                <ul>
                    <li><strong>롱 포지션:</strong> 가격 상승 예상 시 매수</li>
                    <li><strong>숏 포지션:</strong> 가격 하락 예상 시 매도</li>
                    <li><strong>마진:</strong> 거래를 위한 담보금</li>
                </ul>
            '''
        },
        'options-strategy': {
            'title': '옵션 거래 전략',
            'description': '다양한 옵션 전략과 리스크 관리 방법을 학습하세요',
            'difficulty': '중급',
            'duration': '60분',
            'students': '1,230',
            'icon': 'fas fa-chess',
            'content': '''
                <h2>옵션 거래 전략</h2>
                <p>옵션은 특정 가격에 자산을 사거나 팔 수 있는 권리를 거래하는 파생상품입니다.</p>
                
                <h3>기본 전략</h3>
                <ul>
                    <li><strong>콜 옵션 매수:</strong> 가격 상승 시 수익</li>
                    <li><strong>풋 옵션 매수:</strong> 가격 하락 시 수익</li>
                    <li><strong>커버드 콜:</strong> 보유 자산 + 콜 옵션 매도</li>
                </ul>
                
                <h2>고급 전략</h2>
                <ul>
                    <li><strong>스트래들:</strong> 큰 변동성 예상 시</li>
                    <li><strong>스프레드:</strong> 리스크 제한 전략</li>
                </ul>
            '''
        },
        'risk-management': {
            'title': '리스크 관리',
            'description': '안전한 거래를 위한 리스크 관리 방법을 배워보세요',
            'difficulty': '중급',
            'duration': '40분',
            'students': '2,100',
            'icon': 'fas fa-shield-alt',
            'content': '''
                <h2>리스크 관리의 중요성</h2>
                <p>성공적인 거래를 위해서는 수익보다 손실 관리가 더 중요합니다.</p>
                
                <h3>기본 원칙</h3>
                <ul>
                    <li><strong>포지션 사이징:</strong> 전체 자본의 1-2%만 위험</li>
                    <li><strong>손절매:</strong> 미리 정한 손실 한도에서 청산</li>
                    <li><strong>분산투자:</strong> 여러 자산에 분산</li>
                </ul>
                
                <h2>실전 적용</h2>
                <ul>
                    <li><strong>스탑로스 설정:</strong> 진입가 대비 5-10% 손실에서 청산</li>
                    <li><strong>리스크 리워드 비율:</strong> 최소 1:2 이상 유지</li>
                </ul>
            '''
        }
    }
    
    if guide_id not in guides_data:
        return "가이드를 찾을 수 없습니다.", 404
    
    guide = guides_data[guide_id]
    return render_template('guide_detail.html', guide=guide, exchanges=EXCHANGES)

@app.route('/news/<news_id>')
def news_detail(news_id):
    """개별 뉴스 상세 페이지"""
    news_data = {
        'top-futures-exchanges-2024': {
            'title': '2024년 최고의 암호화폐 선물 거래소 TOP 5',
            'summary': '전문가가 선정한 올해 최고의 선물 거래소를 소개합니다.',
            'date': '2024-01-15',
            'read_time': '8',
            'author': 'CryptoHub 편집팀',
            'content': '''
                <h2>2024년 최고의 선물 거래소</h2>
                <p>암호화폐 선물 거래가 점점 인기를 얻고 있는 가운데, 올해 가장 주목받는 거래소들을 분석해보았습니다.</p>
                
                <h3>1위: Binance Futures</h3>
                <p>세계 최대 거래량과 다양한 거래 옵션으로 1위를 차지했습니다.</p>
                
                <h3>2위: Bybit</h3>
                <p>사용자 친화적 인터페이스와 빠른 실행 속도가 장점입니다.</p>
                
                <h3>3위: OKX</h3>
                <p>고급 거래 도구와 경쟁력 있는 수수료를 제공합니다.</p>
            '''
        },
        'bitcoin-options-guide': {
            'title': '비트코인 옵션 거래 완벽 가이드',
            'summary': '비트코인 옵션 거래의 모든 것을 알아보세요.',
            'date': '2024-01-10',
            'read_time': '12',
            'author': '김트레이더',
            'content': '''
                <h2>비트코인 옵션이란?</h2>
                <p>비트코인 옵션은 미래의 특정 시점에 정해진 가격으로 비트코인을 사거나 팔 수 있는 권리입니다.</p>
                
                <h3>옵션의 종류</h3>
                <ul>
                    <li><strong>콜 옵션:</strong> 매수 권리</li>
                    <li><strong>풋 옵션:</strong> 매도 권리</li>
                </ul>
                
                <h2>거래 전략</h2>
                <p>다양한 옵션 전략을 통해 수익을 극대화할 수 있습니다.</p>
            '''
        },
        'bitcoin-etf-futures-surge': {
            'title': 'BTC ETF 승인으로 선물 거래량 급증',
            'summary': '비트코인 ETF 승인 이후 선물 거래량이 300% 증가했습니다.',
            'date': '2024-01-20',
            'read_time': '5',
            'author': '마켓 애널리스트',
            'content': '''
                <h2>ETF 승인의 영향</h2>
                <p>SEC의 비트코인 ETF 승인 이후 선물 시장에 큰 변화가 일어나고 있습니다.</p>
                
                <h3>거래량 급증</h3>
                <p>주요 거래소들의 선물 거래량이 전주 대비 300% 증가했습니다.</p>
                
                <h2>시장 전망</h2>
                <p>기관 투자자들의 유입으로 시장 안정성이 높아질 것으로 예상됩니다.</p>
            '''
        },
        'binance-new-futures': {
            'title': '바이낸스 신규 선물 상품 출시',
            'summary': '바이낸스가 새로운 알트코인 선물 상품을 대거 출시했습니다.',
            'date': '2024-01-18',
            'read_time': '3',
            'author': 'CryptoHub 뉴스팀',
            'content': '''
                <h2>신규 선물 상품</h2>
                <p>바이낸스가 20개의 새로운 알트코인 선물 상품을 출시했습니다.</p>
                
                <h3>주요 추가 코인</h3>
                <ul>
                    <li>Arbitrum (ARB)</li>
                    <li>Optimism (OP)</li>
                    <li>Polygon (MATIC)</li>
                </ul>
                
                <h2>거래 조건</h2>
                <p>최대 50배 레버리지와 경쟁력 있는 수수료를 제공합니다.</p>
            '''
        },
        'defi-options-2024': {
            'title': 'DeFi 옵션 시장 2024년 전망',
            'summary': 'DeFi 옵션 시장의 성장과 새로운 기회를 분석합니다.',
            'date': '2024-01-16',
            'read_time': '8',
            'author': 'DeFi 전문가',
            'content': '''
                <h2>DeFi 옵션 시장 현황</h2>
                <p>탈중앙화 옵션 시장이 빠르게 성장하고 있습니다.</p>
                
                <h3>주요 프로토콜</h3>
                <ul>
                    <li>Deribit</li>
                    <li>Hegic</li>
                    <li>Opyn</li>
                </ul>
                
                <h2>2024년 전망</h2>
                <p>더 많은 기관 투자자들이 DeFi 옵션에 참여할 것으로 예상됩니다.</p>
            '''
        },
        'high-leverage-risks': {
            'title': '고레버리지 거래의 숨겨진 위험',
            'summary': '높은 레버리지 거래 시 주의해야 할 위험 요소들을 분석합니다.',
            'date': '2024-01-14',
            'read_time': '6',
            'author': '리스크 관리 전문가',
            'content': '''
                <h2>레버리지의 양날의 검</h2>
                <p>레버리지는 수익을 증폭시키지만 동시에 손실도 증폭시킵니다.</p>
                
                <h3>주요 위험 요소</h3>
                <ul>
                    <li><strong>강제 청산:</strong> 마진 부족 시 자동 청산</li>
                    <li><strong>슬리피지:</strong> 예상과 다른 체결가</li>
                    <li><strong>펀딩비:</strong> 지속적인 비용 발생</li>
                </ul>
                
                <h2>안전한 레버리지 사용법</h2>
                <p>적절한 포지션 사이징과 리스크 관리가 핵심입니다.</p>
            '''
        },
        'exchange-security-trends': {
            'title': '2024년 거래소 보안 트렌드',
            'summary': '암호화폐 거래소들의 최신 보안 기술과 트렌드를 살펴봅니다.',
            'date': '2024-01-12',
            'read_time': '4',
            'author': '보안 전문가',
            'content': '''
                <h2>거래소 보안의 진화</h2>
                <p>해킹 사고가 증가하면서 거래소들의 보안 기술도 발전하고 있습니다.</p>
                
                <h3>최신 보안 기술</h3>
                <ul>
                    <li><strong>멀티시그 지갑:</strong> 다중 서명 보안</li>
                    <li><strong>콜드 스토리지:</strong> 오프라인 자산 보관</li>
                    <li><strong>AI 모니터링:</strong> 이상 거래 탐지</li>
                </ul>
                
                <h2>사용자 보안 수칙</h2>
                <p>개인 보안도 함께 강화해야 합니다.</p>
            '''
        },
        'ai-trading-future': {
            'title': 'AI 트레이딩의 미래',
            'summary': '인공지능이 암호화폐 거래에 미치는 영향과 미래 전망을 분석합니다.',
            'date': '2024-01-08',
            'read_time': '7',
            'author': 'AI 트레이딩 전문가',
            'content': '''
                <h2>AI 트레이딩의 현재</h2>
                <p>인공지능 기술이 암호화폐 거래에 혁신을 가져오고 있습니다.</p>
                
                <h3>AI 트레이딩 장점</h3>
                <ul>
                    <li><strong>감정 배제:</strong> 객관적 거래 결정</li>
                    <li><strong>24/7 모니터링:</strong> 지속적인 시장 감시</li>
                    <li><strong>빠른 실행:</strong> 밀리초 단위 거래</li>
                </ul>
                
                <h2>미래 전망</h2>
                <p>더 정교한 AI 모델과 예측 알고리즘이 개발될 것입니다.</p>
            '''
        }
    }
    
    if news_id not in news_data:
        return "뉴스를 찾을 수 없습니다.", 404
    
    article = news_data[news_id]
    return render_template('news_detail.html', article=article, exchanges=EXCHANGES)

@app.route('/news')
def news():
    """뉴스/블로그 페이지"""
    # 실제 구현시에는 외부 API나 데이터베이스에서 뉴스를 가져옴
    news_data = [
        {
            'title': '2024년 최고의 암호화폐 선물 거래소 TOP 5',
            'summary': '전문가가 선정한 올해 최고의 선물 거래소를 소개합니다.',
            'date': '2024-01-15',
            'url': '/news/top-futures-exchanges-2024'
        },
        {
            'title': '비트코인 옵션 거래 완벽 가이드',
            'summary': '비트코인 옵션 거래의 모든 것을 알아보세요.',
            'date': '2024-01-10',
            'url': '/news/bitcoin-options-guide'
        }
    ]
    return render_template('news.html', news=news_data)

@app.route('/sitemap.xml')
def sitemap():
    """Generate sitemap for SEO"""
    return send_from_directory('.', 'sitemap.xml', mimetype='application/xml')

@app.route('/api/exchange-data')
def exchange_data():
    """거래소 데이터 API"""
    return jsonify(EXCHANGES)

@app.route('/track-referral')
def track_referral():
    """리퍼럴 클릭 추적"""
    exchange = request.args.get('exchange')
    user_agent = request.headers.get('User-Agent', '')
    referrer = request.headers.get('Referer', '')
    ip_address = request.remote_addr
    
    # 리퍼럴 클릭 데이터 수집
    referral_data = {
        'exchange': exchange,
        'timestamp': request.args.get('timestamp', ''),
        'user_agent': user_agent,
        'referrer': referrer,
        'ip_address': ip_address
    }
    
    # 실제 구현시에는 데이터베이스에 저장
    print(f"Referral click tracked: {referral_data}")
    
    return jsonify({
        'status': 'tracked',
        'exchange': exchange,
        'message': f'{EXCHANGES.get(exchange, {}).get("name", exchange)} 리퍼럴 클릭이 추적되었습니다.'
    })

@app.route('/api/market-data')
def market_data():
    """시장 데이터 API (실제로는 외부 API에서 가져옴)"""
    # 실제 구현시에는 CoinGecko나 CoinMarketCap API 사용
    mock_data = {
        'bitcoin': {'price': 42350, 'change_24h': 2.5},
        'ethereum': {'price': 2580, 'change_24h': -1.2},
        'total_market_cap': 1200000000000,
        'fear_greed_index': 68
    }
    return jsonify(mock_data)

@app.route('/newsletter/subscribe', methods=['POST'])
def newsletter_subscribe():
    """뉴스레터 구독"""
    data = request.get_json()
    email = data.get('email', '')
    
    if not email or '@' not in email:
        return jsonify({'error': '유효한 이메일 주소를 입력해주세요.'}), 400
    
    # 실제 구현시에는 이메일 서비스 연동
    print(f"Newsletter subscription: {email}")
    
    return jsonify({
        'status': 'success',
        'message': '뉴스레터 구독이 완료되었습니다!'
    })

if __name__ == '__main__':
    app.run(debug=True, host='0.0.0.0', port=5000)
