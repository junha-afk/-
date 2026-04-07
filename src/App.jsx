import React from "react";
import {
  Bell,
  MapPin,
  ChevronRight,
  Home,
  Diamond,
  ShoppingBag,
  BarChart2,
  Menu,
} from "lucide-react";

// 공통 카드 컴포넌트
const Card = ({ children, className = "" }) => (
  <div className={`bg-white rounded-3xl p-5 mb-3 shadow-sm ${className}`}>
    {children}
  </div>
);

// 계좌 항목 컴포넌트
const AccountItem = ({ icon, title, amount, subText, showButton = true }) => (
  <div className="flex items-center justify-between py-3">
    <div className="flex items-center gap-3">
      <div className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center overflow-hidden">
        {icon}
      </div>
      <div>
        <div className="text-sm text-gray-500 font-medium">{title}</div>
        <div className="text-lg font-bold">
          {amount.toLocaleString()}원
          {subText && (
            <span className="ml-2 text-red-500 text-sm font-semibold">
              {subText}
            </span>
          )}
        </div>
      </div>
    </div>
    {showButton && (
      <button className="bg-gray-100 px-4 py-2 rounded-lg text-sm font-bold text-gray-600">
        송금
      </button>
    )}
  </div>
);

const TossClone = () => {
  return (
    <div className="bg-gray-100 min-h-screen flex justify-center p-4">
      <div className="w-full max-w-md bg-gray-50 min-h-screen relative pb-24 shadow-2xl rounded-[3rem] overflow-hidden border-[8px] border-white">
        {/* 상단 네비게이션 */}
        <header className="flex justify-between items-center p-6 bg-transparent">
          <div className="text-2xl font-black text-gray-400 italic">toss</div>
          <div className="flex gap-4 text-gray-400">
            <MapPin size={24} />
            <Bell size={24} fill="currentColor" />
          </div>
        </header>

        <main className="px-4">
          {/* 토스뱅크 타이틀 */}
          <div className="flex justify-between items-center px-2 mb-4">
            <h2 className="text-xl font-bold flex items-center gap-1 cursor-pointer">
              토스뱅크 <ChevronRight size={20} className="text-gray-300" />
            </h2>
          </div>

          {/* 계좌 목록 카드 */}
          <Card>
            <AccountItem
              icon={<div className="bg-blue-600 w-full h-full" />}
              title="토스뱅크 통장"
              amount={150009}
            />
            <AccountItem
              icon={
                <div className="bg-yellow-800 w-full h-full flex items-center justify-center text-white text-xs font-bold">
                  kb
                </div>
              }
              title="달려라2030통장"
              amount={73820}
            />
            <AccountItem
              icon={
                <div className="bg-blue-900 w-full h-full flex items-center justify-center text-white text-[10px] font-bold italic">
                  SAMSUNG
                </div>
              }
              title="투자 모아보기 · 8개"
              amount={90000000}
              subText="+12.5%"
              showButton={false}
            />
            <div className="border-t border-gray-50 mt-2 pt-4 flex justify-center">
              <button className="text-gray-500 font-medium text-sm flex items-center">
                내 계좌 · 대출 · 증권 · 포인트 보기 <ChevronRight size={16} />
              </button>
            </div>
          </Card>

          {/* 소비/카드값 카드 */}
          <Card>
            <div className="flex justify-between items-center py-2">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-teal-600 rounded-lg shadow-inner"></div>
                <div>
                  <div className="text-sm text-gray-500 font-medium">
                    이번 달 소비
                  </div>
                  <div className="text-lg font-bold">125,000원</div>
                </div>
              </div>
              <div className="bg-blue-50 text-blue-600 px-3 py-1 rounded-md text-xs font-bold">
                새 내역 1건
              </div>
            </div>
            <div className="flex items-center gap-3 py-4">
              <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center text-white text-[10px] font-bold">
                D-3
              </div>
              <div>
                <div className="text-sm text-gray-500 font-medium">
                  3월 25일 낼 카드값
                </div>
                <div className="text-lg font-bold text-gray-800">921,000원</div>
              </div>
            </div>
          </Card>

          {/* 신용 점수 카드 */}
          <Card className="flex justify-between items-center">
            <div className="flex items-center gap-2">
              <div className="w-5 h-5 rounded-full border-2 border-blue-400 flex items-center justify-center">
                <div className="w-2 h-2 bg-blue-400 rounded-full"></div>
              </div>
              <span className="font-bold text-gray-700">내 신용 점수</span>
            </div>
            <ChevronRight size={20} className="text-gray-300" />
          </Card>

          {/* 빠른 메뉴 */}
          <div className="flex justify-around py-4 text-gray-600 font-medium text-sm">
            <button className="flex-1 border-r border-gray-200 py-1">
              계좌개설
            </button>
            <button className="flex-1 border-r border-gray-200 py-1">
              카드발급
            </button>
            <button className="flex-1 py-1">대출받기</button>
          </div>
        </main>

        {/* 하단 탭 바 */}
        <nav className="absolute bottom-0 w-full bg-white border-t border-gray-100 px-6 py-3 flex justify-between items-center rounded-t-3xl shadow-[0_-10px_20px_rgba(0,0,0,0.02)]">
          <div className="flex flex-col items-center text-gray-900">
            <Home size={24} strokeWidth={2.5} />
            <span className="text-[10px] mt-1 font-bold">홈</span>
          </div>
          <div className="flex flex-col items-center text-gray-400">
            <Diamond size={24} />
            <span className="text-[10px] mt-1 font-medium">혜택</span>
          </div>
          <div className="flex flex-col items-center text-gray-400">
            <ShoppingBag size={24} />
            <span className="text-[10px] mt-1 font-medium">토스페이</span>
          </div>
          <div className="flex flex-col items-center text-gray-400">
            <BarChart2 size={24} />
            <span className="text-[10px] mt-1 font-medium">주식</span>
          </div>
          <div className="flex flex-col items-center text-gray-400">
            <Menu size={24} />
            <span className="text-[10px] mt-1 font-medium">전체</span>
          </div>
        </nav>
      </div>
    </div>
  );
};

export default TossClone;
