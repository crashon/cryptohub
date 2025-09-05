import React from 'react';
import { Link } from 'react-router-dom';

const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center space-x-2 mb-4">
              <div className="w-8 h-8 bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-sm">CH</span>
              </div>
              <span className="text-xl font-bold">CryptoHub</span>
            </div>
            <p className="text-gray-300 mb-4 max-w-md">
              가상화폐 선물/옵션 거래소 정보와 교육 자료를 제공하는 전문 플랫폼입니다. 
              안전하고 수익성 높은 거래를 위한 모든 정보를 한곳에서 만나보세요.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-400 hover:text-white transition-colors">
                <span className="sr-only">Twitter</span>
                <svg className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M8.29 20.251c7.547 0 11.675-6.253 11.675-11.675 0-.178 0-.355-.012-.53A8.348 8.348 0 0022 5.92a8.19 8.19 0 01-2.357.646 4.118 4.118 0 001.804-2.27 8.224 8.224 0 01-2.605.996 4.107 4.107 0 00-6.993 3.743 11.65 11.65 0 01-8.457-4.287 4.106 4.106 0 001.27 5.477A4.072 4.072 0 012.8 9.713v.052a4.105 4.105 0 003.292 4.022 4.095 4.095 0 01-1.853.07 4.108 4.108 0 003.834 2.85A8.233 8.233 0 012 18.407a11.616 11.616 0 006.29 1.84" />
                </svg>
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors">
                <span className="sr-only">Telegram</span>
                <svg className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z"/>
                </svg>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4">빠른 링크</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/exchanges" className="text-gray-300 hover:text-white transition-colors">
                  거래소 비교
                </Link>
              </li>
              <li>
                <Link to="/guides" className="text-gray-300 hover:text-white transition-colors">
                  교육 가이드
                </Link>
              </li>
              <li>
                <Link to="/news" className="text-gray-300 hover:text-white transition-colors">
                  시장 뉴스
                </Link>
              </li>
              <li>
                <Link to="/alerts" className="text-gray-300 hover:text-white transition-colors">
                  가격 알림
                </Link>
              </li>
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h3 className="text-lg font-semibold mb-4">리소스</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/guide/futures-basics" className="text-gray-300 hover:text-white transition-colors">
                  선물 거래 기초
                </Link>
              </li>
              <li>
                <Link to="/guide/risk-management" className="text-gray-300 hover:text-white transition-colors">
                  리스크 관리
                </Link>
              </li>
              <li>
                <Link to="/guide/technical-analysis" className="text-gray-300 hover:text-white transition-colors">
                  기술적 분석
                </Link>
              </li>
              <li>
                <Link to="/guide/defi-yield-farming" className="text-gray-300 hover:text-white transition-colors">
                  DeFi 수익 농사
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="border-t border-gray-800 mt-8 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-gray-400 text-sm">
            © 2024 CryptoHub. All rights reserved.
          </p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <a href="#" className="text-gray-400 hover:text-white text-sm transition-colors">
              개인정보처리방침
            </a>
            <a href="#" className="text-gray-400 hover:text-white text-sm transition-colors">
              이용약관
            </a>
            <a href="#" className="text-gray-400 hover:text-white text-sm transition-colors">
              면책조항
            </a>
          </div>
        </div>

        {/* Disclaimer */}
        <div className="mt-6 p-4 bg-gray-800 rounded-lg">
          <p className="text-gray-400 text-xs">
            <strong>면책조항:</strong> 본 사이트에서 제공하는 정보는 교육 목적으로만 제공되며, 
            투자 조언이 아닙니다. 암호화폐 거래는 높은 위험을 수반하므로 신중하게 투자하시기 바랍니다. 
            모든 투자 결정에 대한 책임은 투자자 본인에게 있습니다.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
