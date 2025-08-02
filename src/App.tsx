import React, { useState } from 'react';
import { 
  BookOpen, 
  Calendar, 
  CheckCircle, 
  Clock, 
  Users, 
  TrendingUp,
  Star,
  ArrowRight,
  Menu,
  X,
  Library,
  Target,
  BarChart3,
  ChevronLeft,
  ChevronRight,
  Plus,
  Search,
  Filter
} from 'lucide-react';
import READMEVisualizer from './READMEVisualizer';

function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [currentScreen, setCurrentScreen] = useState(0);
  const [showREADME, setShowREADME] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  // If README visualizer is active, show it instead of the main app
  if (showREADME) {
    return (
      <div className="min-h-screen bg-gray-50">
        <div className="bg-white border-b border-gray-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-center h-16">
              <button 
                onClick={() => setShowREADME(false)}
                className="flex items-center space-x-2 text-gray-600 hover:text-gray-900"
              >
                <ChevronLeft className="h-5 w-5" />
                <span>Back to App</span>
              </button>
              <h1 className="text-xl font-bold text-gray-900">README Visualizer</h1>
              <div></div>
            </div>
          </div>
        </div>
        <READMEVisualizer />
      </div>
    );
  }

  const screens = [
    {
      title: "책 대출",
      component: (
        <div className="bg-white rounded-2xl shadow-xl p-6 h-[600px] w-[320px] mx-auto overflow-hidden">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-bold text-slate-800">책 대출하기</h2>
            <div className="w-8 h-8 bg-orange-100 rounded-full flex items-center justify-center">
              <Plus className="h-4 w-4 text-orange-600" />
            </div>
          </div>
          
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">책 제목 또는 ISBN</label>
              <div className="relative">
                <input 
                  type="text" 
                  placeholder="책 제목을 입력하세요"
                  className="w-full p-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-orange-500 focus:border-orange-500"
                />
                <Search className="absolute right-3 top-3 h-5 w-5 text-slate-400" />
              </div>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">대출일</label>
              <input 
                type="date" 
                defaultValue="2024-01-10"
                className="w-full p-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-orange-500 focus:border-orange-500"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">대출 기간</label>
              <select className="w-full p-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-orange-500 focus:border-orange-500">
                <option>14일 (기본)</option>
                <option>7일</option>
                <option>21일</option>
              </select>
            </div>
            
            <div className="bg-orange-50 p-4 rounded-xl">
              <div className="flex items-center justify-between text-sm">
                <span className="text-slate-600">예상 반납일</span>
                <span className="font-semibold text-orange-600">2024년 1월 24일</span>
              </div>
            </div>
            
            <button className="w-full bg-gradient-to-r from-orange-500 to-red-500 text-white py-3 rounded-xl font-semibold hover:shadow-lg transition-all duration-200">
              대출 등록하기
            </button>
            
            <div className="mt-6">
              <h3 className="text-sm font-medium text-slate-700 mb-3">최근 검색한 책</h3>
              <div className="space-y-2">
                <div className="flex items-center space-x-3 p-2 hover:bg-slate-50 rounded-lg cursor-pointer">
                  <div className="w-8 h-10 bg-gradient-to-b from-orange-400 to-red-500 rounded shadow-sm"></div>
                  <div>
                    <p className="text-sm font-medium text-slate-800">아토믹 해빗</p>
                    <p className="text-xs text-slate-500">제임스 클리어</p>
                  </div>
                </div>
                <div className="flex items-center space-x-3 p-2 hover:bg-slate-50 rounded-lg cursor-pointer">
                  <div className="w-8 h-10 bg-gradient-to-b from-blue-400 to-purple-500 rounded shadow-sm"></div>
                  <div>
                    <p className="text-sm font-medium text-slate-800">클린 코드</p>
                    <p className="text-xs text-slate-500">로버트 C. 마틴</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )
    },
    {
      title: "현재 대출 중",
      component: (
        <div className="bg-white rounded-2xl shadow-xl p-6 h-[600px] w-[320px] mx-auto overflow-hidden">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-bold text-slate-800">현재 대출 중</h2>
            <div className="flex items-center space-x-2">
              <span className="bg-orange-100 text-orange-800 px-3 py-1 rounded-full text-sm font-medium">2권</span>
              <Filter className="h-5 w-5 text-slate-400" />
            </div>
          </div>
          
          <div className="space-y-4">
            <div className="bg-gradient-to-r from-orange-50 to-red-50 p-4 rounded-xl border border-orange-100">
              <div className="flex items-center space-x-4">
                <div className="w-12 h-16 bg-gradient-to-b from-orange-400 to-red-500 rounded shadow-sm flex-shrink-0"></div>
                <div className="flex-1 min-w-0">
                  <h3 className="font-semibold text-slate-800 truncate">아토믹 해빗</h3>
                  <p className="text-sm text-slate-500">제임스 클리어</p>
                  <p className="text-sm text-slate-600 mt-1">반납일: 2024.01.24</p>
                  <div className="w-full bg-slate-200 rounded-full h-2 mt-2">
                    <div className="bg-orange-500 h-2 rounded-full w-3/4"></div>
                  </div>
                  <p className="text-xs text-slate-500 mt-1">75% 완료</p>
                </div>
                <div className="text-center">
                  <span className="text-orange-600 font-bold text-lg">D-3</span>
                  <button className="block mt-2 bg-orange-500 text-white px-3 py-1 rounded-lg text-xs hover:bg-orange-600 transition-colors">
                    반납
                  </button>
                </div>
              </div>
            </div>
            
            <div className="bg-slate-50 p-4 rounded-xl">
              <div className="flex items-center space-x-4">
                <div className="w-12 h-16 bg-gradient-to-b from-blue-400 to-purple-500 rounded shadow-sm flex-shrink-0"></div>
                <div className="flex-1 min-w-0">
                  <h3 className="font-semibold text-slate-800 truncate">클린 코드</h3>
                  <p className="text-sm text-slate-500">로버트 C. 마틴</p>
                  <p className="text-sm text-slate-600 mt-1">반납일: 2024.01.29</p>
                  <div className="w-full bg-slate-200 rounded-full h-2 mt-2">
                    <div className="bg-blue-500 h-2 rounded-full w-1/2"></div>
                  </div>
                  <p className="text-xs text-slate-500 mt-1">50% 완료</p>
                </div>
                <div className="text-center">
                  <span className="text-green-600 font-bold text-lg">D-8</span>
                  <button className="block mt-2 bg-slate-300 text-slate-600 px-3 py-1 rounded-lg text-xs hover:bg-slate-400 transition-colors">
                    반납
                  </button>
                </div>
              </div>
            </div>
            
            <div className="bg-gradient-to-r from-orange-500 to-red-500 text-white p-4 rounded-xl">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-semibold">독서 현황</h3>
                  <p className="text-sm text-orange-100">이번 달 완독률</p>
                </div>
                <div className="text-right">
                  <p className="text-2xl font-bold">85%</p>
                  <p className="text-sm text-orange-100">+15% ↗</p>
                </div>
              </div>
            </div>
            
            <div className="bg-yellow-50 border border-yellow-200 p-4 rounded-xl">
              <div className="flex items-start space-x-3">
                <div className="w-6 h-6 bg-yellow-400 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                  <Clock className="h-3 w-3 text-yellow-800" />
                </div>
                <div>
                  <h4 className="font-medium text-yellow-800">반납 알림</h4>
                  <p className="text-sm text-yellow-700">아토믹 해빗이 3일 후 반납 예정입니다.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )
    },
    {
      title: "내 서재",
      component: (
        <div className="bg-white rounded-2xl shadow-xl p-6 h-[600px] w-[320px] mx-auto overflow-hidden">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-bold text-slate-800">내 서재</h2>
            <div className="w-8 h-8 bg-orange-100 rounded-full flex items-center justify-center">
              <Library className="h-4 w-4 text-orange-600" />
            </div>
          </div>
          
          <div className="flex space-x-1 mb-6 bg-slate-100 p-1 rounded-xl">
            <button className="flex-1 py-2 px-3 bg-orange-500 text-white rounded-lg text-sm font-medium">
              다 읽은 책
            </button>
            <button className="flex-1 py-2 px-3 text-slate-600 rounded-lg text-sm font-medium hover:bg-slate-200">
              읽다 만 책
            </button>
            <button className="flex-1 py-2 px-3 text-slate-600 rounded-lg text-sm font-medium hover:bg-slate-200">
              읽을 책
            </button>
          </div>
          
          <div className="space-y-3">
            <div className="flex items-center space-x-3 p-3 bg-green-50 border border-green-200 rounded-xl">
              <div className="w-10 h-12 bg-gradient-to-b from-green-400 to-emerald-500 rounded shadow-sm flex-shrink-0"></div>
              <div className="flex-1 min-w-0">
                <h3 className="font-medium text-slate-800 truncate">데일 카네기 인간관계론</h3>
                <p className="text-sm text-slate-500">데일 카네기</p>
                <p className="text-xs text-green-600 mt-1">2024.01.05 완독</p>
              </div>
              <div className="flex items-center space-x-1">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="h-3 w-3 text-yellow-400 fill-current" />
                ))}
              </div>
            </div>
            
            <div className="flex items-center space-x-3 p-3 bg-green-50 border border-green-200 rounded-xl">
              <div className="w-10 h-12 bg-gradient-to-b from-purple-400 to-pink-500 rounded shadow-sm flex-shrink-0"></div>
              <div className="flex-1 min-w-0">
                <h3 className="font-medium text-slate-800 truncate">사피엔스</h3>
                <p className="text-sm text-slate-500">유발 하라리</p>
                <p className="text-xs text-green-600 mt-1">2023.12.28 완독</p>
              </div>
              <div className="flex items-center space-x-1">
                {[...Array(4)].map((_, i) => (
                  <Star key={i} className="h-3 w-3 text-yellow-400 fill-current" />
                ))}
                <Star className="h-3 w-3 text-slate-300" />
              </div>
            </div>
            
            <div className="flex items-center space-x-3 p-3 bg-green-50 border border-green-200 rounded-xl">
              <div className="w-10 h-12 bg-gradient-to-b from-indigo-400 to-blue-500 rounded shadow-sm flex-shrink-0"></div>
              <div className="flex-1 min-w-0">
                <h3 className="font-medium text-slate-800 truncate">미드나잇 라이브러리</h3>
                <p className="text-sm text-slate-500">매트 헤이그</p>
                <p className="text-xs text-green-600 mt-1">2023.12.15 완독</p>
              </div>
              <div className="flex items-center space-x-1">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="h-3 w-3 text-yellow-400 fill-current" />
                ))}
              </div>
            </div>
          </div>
          
          <div className="mt-6 bg-gradient-to-r from-orange-500 to-red-500 text-white p-4 rounded-xl">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-semibold">이번 달 독서 현황</h3>
                <p className="text-sm text-orange-100">완독한 책</p>
              </div>
              <div className="text-right">
                <p className="text-2xl font-bold">3권</p>
                <p className="text-sm text-orange-100">목표: 4권</p>
              </div>
            </div>
            <div className="w-full bg-orange-400 rounded-full h-2 mt-3">
              <div className="bg-white h-2 rounded-full w-3/4"></div>
            </div>
          </div>
          
          <div className="mt-4 text-center">
            <button className="text-orange-600 text-sm font-medium hover:text-orange-700">
              전체 독서 기록 보기 →
            </button>
          </div>
        </div>
      )
    }
  ];

  const nextScreen = () => {
    setCurrentScreen((prev) => (prev + 1) % screens.length);
  };

  const prevScreen = () => {
    setCurrentScreen((prev) => (prev - 1 + screens.length) % screens.length);
  };
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
      {/* Navigation */}
      <nav className="bg-white/90 backdrop-blur-sm border-b border-orange-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-2">
              <BookOpen className="h-8 w-8 text-orange-600" />
              <span className="text-xl font-bold text-slate-800">BookTracker</span>
            </div>
            
            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-8">
              <a href="#features" className="text-slate-600 hover:text-orange-600 transition-colors duration-200">기능</a>
              <a href="#how-it-works" className="text-slate-600 hover:text-orange-600 transition-colors duration-200">사용법</a>
              <a href="#testimonials" className="text-slate-600 hover:text-orange-600 transition-colors duration-200">후기</a>
              <button 
                onClick={() => setShowREADME(true)}
                className="text-slate-600 hover:text-orange-600 transition-colors duration-200"
              >
                README
              </button>
              <button className="bg-gradient-to-r from-orange-500 to-red-500 text-white px-6 py-2 rounded-full hover:shadow-lg transition-all duration-200 transform hover:scale-105">
                시작하기
              </button>
            </div>

            {/* Mobile menu button */}
            <div className="md:hidden">
              <button onClick={toggleMenu} className="text-slate-600 hover:text-orange-600">
                {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
              </button>
            </div>
          </div>

          {/* Mobile Navigation */}
          {isMenuOpen && (
            <div className="md:hidden bg-white border-t border-orange-200">
              <div className="px-2 pt-2 pb-3 space-y-1">
                <a href="#features" className="block px-3 py-2 text-slate-600 hover:text-orange-600">기능</a>
                <a href="#how-it-works" className="block px-3 py-2 text-slate-600 hover:text-orange-600">사용법</a>
                <a href="#testimonials" className="block px-3 py-2 text-slate-600 hover:text-orange-600">후기</a>
                <button 
                  onClick={() => setShowREADME(true)}
                  className="w-full text-left px-3 py-2 text-slate-600 hover:text-orange-600"
                >
                  README
                </button>
                <button className="w-full text-left bg-gradient-to-r from-orange-500 to-red-500 text-white px-3 py-2 rounded-lg">
                  시작하기
                </button>
              </div>
            </div>
          )}
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-32">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <div className="space-y-4">
                <h1 className="text-4xl lg:text-6xl font-bold text-slate-800 leading-tight">
                  도서관 책을
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-red-500"> 끝까지</span>
                  <br />읽는 새로운 방법
                </h1>
                <p className="text-xl text-slate-600 leading-relaxed">
                  반납 기한에 쫓겨 책을 제대로 못 읽었던 경험이 있나요? 
                  <br />BookTracker와 함께 체계적인 독서 습관을 만들어보세요.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-4">
                <button className="bg-gradient-to-r from-orange-500 to-red-500 text-white px-8 py-4 rounded-full text-lg font-semibold hover:shadow-lg transition-all duration-200 transform hover:scale-105 flex items-center justify-center space-x-2">
                  <span>무료로 시작하기</span>
                  <ArrowRight className="h-5 w-5" />
                </button>
                <button className="border-2 border-slate-300 text-slate-700 px-8 py-4 rounded-full text-lg font-semibold hover:border-orange-500 hover:text-orange-500 transition-all duration-200">
                  데모 보기
                </button>
              </div>

              <div className="flex items-center space-x-8 pt-4">
                <div className="flex items-center space-x-2">
                  <div className="flex -space-x-2">
                    <div className="w-8 h-8 bg-gradient-to-r from-blue-400 to-purple-400 rounded-full border-2 border-white"></div>
                    <div className="w-8 h-8 bg-gradient-to-r from-green-400 to-blue-400 rounded-full border-2 border-white"></div>
                    <div className="w-8 h-8 bg-gradient-to-r from-yellow-400 to-red-400 rounded-full border-2 border-white"></div>
                  </div>
                  <span className="text-sm text-slate-600">1,200+ 사용자</span>
                </div>
                <div className="flex items-center space-x-1">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 text-yellow-400 fill-current" />
                  ))}
                  <span className="text-sm text-slate-600 ml-2">4.9/5</span>
                </div>
              </div>
            </div>

            {/* App Screens Showcase */}
            <div className="relative flex flex-col items-center">
              <div className="mb-6">
                <h3 className="text-2xl font-bold text-slate-800 text-center mb-2">실제 앱 화면 미리보기</h3>
                <p className="text-slate-600 text-center">좌우로 스와이프하여 핵심 기능을 확인해보세요</p>
              </div>
              
              <div className="relative">
                {screens[currentScreen].component}
                
                {/* Navigation buttons */}
                <button 
                  onClick={prevScreen}
                  className="absolute left-4 top-1/2 transform -translate-y-1/2 w-10 h-10 bg-white/90 backdrop-blur-sm rounded-full shadow-lg flex items-center justify-center hover:bg-white transition-all duration-200"
                >
                  <ChevronLeft className="h-5 w-5 text-slate-600" />
                </button>
                
                <button 
                  onClick={nextScreen}
                  className="absolute right-4 top-1/2 transform -translate-y-1/2 w-10 h-10 bg-white/90 backdrop-blur-sm rounded-full shadow-lg flex items-center justify-center hover:bg-white transition-all duration-200"
                >
                  <ChevronRight className="h-5 w-5 text-slate-600" />
                </button>
              </div>
              
              {/* Screen indicators */}
              <div className="flex items-center space-x-2 mt-6">
                {screens.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentScreen(index)}
                    className={`w-3 h-3 rounded-full transition-all duration-200 ${
                      index === currentScreen 
                        ? 'bg-orange-500 w-8' 
                        : 'bg-slate-300 hover:bg-slate-400'
                    }`}
                  />
                ))}
              </div>
              
              {/* Screen title */}
              <div className="mt-4 text-center">
                <h4 className="text-lg font-semibold text-slate-800">{screens[currentScreen].title}</h4>
                <div className="flex items-center justify-center space-x-4 mt-2 text-sm text-slate-500">
                  <span>1/3 책 대출하기</span>
                  <span>•</span>
                  <span>2/3 현재 대출 중</span>
                  <span>•</span>
                  <span>3/3 내 서재</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Problem & Solution */}
      <section className="bg-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-4 mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-slate-800">
              이런 고민, 있으셨죠?
            </h2>
            <p className="text-xl text-slate-600">많은 직장인들이 겪는 독서의 어려움</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 mb-16">
            <div className="text-center space-y-4 p-6">
              <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto">
                <Clock className="h-8 w-8 text-red-600" />
              </div>
              <h3 className="text-xl font-semibold text-slate-800">반납 기한에 쫓겨요</h3>
              <p className="text-slate-600">"어? 벌써 반납일이야?" 책을 제대로 읽지도 못하고 반납하는 일이 반복돼요</p>
            </div>

            <div className="text-center space-y-4 p-6">
              <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto">
                <TrendingUp className="h-8 w-8 text-orange-600" />
              </div>
              <h3 className="text-xl font-semibold text-slate-800">완독률이 낮아요</h3>
              <p className="text-slate-600">빌린 책의 절반도 끝까지 읽지 못하고, 독서 습관 형성이 어려워요</p>
            </div>

            <div className="text-center space-y-4 p-6">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto">
                <BarChart3 className="h-8 w-8 text-blue-600" />
              </div>
              <h3 className="text-xl font-semibold text-slate-800">독서 기록이 없어요</h3>
              <p className="text-slate-600">어떤 책을 읽었는지, 얼마나 읽었는지 기록이 없어서 성취감을 느끼기 어려워요</p>
            </div>
          </div>

          <div className="bg-gradient-to-r from-orange-50 to-red-50 rounded-2xl p-8 lg:p-12">
            <div className="text-center space-y-6">
              <h3 className="text-2xl lg:text-3xl font-bold text-slate-800">
                BookTracker가 해결해드릴게요!
              </h3>
              <p className="text-lg text-slate-600 max-w-3xl mx-auto">
                체계적인 대출 관리와 독서 추적으로 완독률을 높이고, 
                성취감 있는 독서 경험을 만들어보세요.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-4 mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-slate-800">
              주요 기능
            </h2>
            <p className="text-xl text-slate-600">독서 완주를 위한 모든 기능이 준비되어 있어요</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-200 transform hover:-translate-y-1">
              <div className="w-12 h-12 bg-orange-100 rounded-xl flex items-center justify-center mb-6">
                <BookOpen className="h-6 w-6 text-orange-600" />
              </div>
              <h3 className="text-xl font-semibold text-slate-800 mb-4">책 대출 등록</h3>
              <p className="text-slate-600 mb-4">도서관에서 빌린 책 정보를 간단히 등록하고 반납일을 자동 계산해요</p>
              <div className="text-sm text-orange-600 font-medium">• ISBN 스캔 지원 • 자동 반납일 계산</div>
            </div>

            <div className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-200 transform hover:-translate-y-1">
              <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center mb-6">
                <Library className="h-6 w-6 text-blue-600" />
              </div>
              <h3 className="text-xl font-semibold text-slate-800 mb-4">현재 대출 현황</h3>
              <p className="text-slate-600 mb-4">빌린 책들의 반납일과 읽기 진행률을 한눈에 확인할 수 있어요</p>
              <div className="text-sm text-blue-600 font-medium">• D-day 알림 • 진행률 표시</div>
            </div>

            <div className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-200 transform hover:-translate-y-1">
              <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center mb-6">
                <CheckCircle className="h-6 w-6 text-green-600" />
              </div>
              <h3 className="text-xl font-semibold text-slate-800 mb-4">스마트 반납</h3>
              <p className="text-slate-600 mb-4">반납 시 독서 상태를 선택하면 자동으로 내 서재에 분류돼요</p>
              <div className="text-sm text-green-600 font-medium">• 다 읽음/읽다 만/그냥 반납</div>
            </div>

            <div className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-200 transform hover:-translate-y-1">
              <div className="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center mb-6">
                <Calendar className="h-6 w-6 text-purple-600" />
              </div>
              <h3 className="text-xl font-semibold text-slate-800 mb-4">반납일 캘린더</h3>
              <p className="text-slate-600 mb-4">모든 책의 반납 예정일을 달력으로 보며 독서 계획을 세워요</p>
              <div className="text-sm text-purple-600 font-medium">• 월간 뷰 • 일정 관리</div>
            </div>

            <div className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-200 transform hover:-translate-y-1">
              <div className="w-12 h-12 bg-orange-100 rounded-xl flex items-center justify-center mb-6">
                <Target className="h-6 w-6 text-orange-600" />
              </div>
              <h3 className="text-xl font-semibold text-slate-800 mb-4">내 서재</h3>
              <p className="text-slate-600 mb-4">읽은 책, 읽다 만 책, 읽을 책을 체계적으로 관리하는 개인 공간</p>
              <div className="text-sm text-orange-600 font-medium">• 자동 분류 • 독서 이력</div>
            </div>

            <div className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-200 transform hover:-translate-y-1">
              <div className="w-12 h-12 bg-pink-100 rounded-xl flex items-center justify-center mb-6">
                <TrendingUp className="h-6 w-6 text-pink-600" />
              </div>
              <h3 className="text-xl font-semibold text-slate-800 mb-4">독서 히스토리</h3>
              <p className="text-slate-600 mb-4">반납할 때 입력한 상태에 따라 독서 기록이 자동으로 누적돼요</p>
              <div className="text-sm text-pink-600 font-medium">• 자동 분류 • 성취 추적</div>
            </div>
          </div>
        </div>
      </section>

      {/* How it works */}
      <section id="how-it-works" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-4 mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-slate-800">
              사용법은 정말 간단해요
            </h2>
            <p className="text-xl text-slate-600">3단계로 시작하는 체계적인 독서 관리</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center space-y-6">
              <div className="w-20 h-20 bg-gradient-to-r from-orange-500 to-red-500 rounded-full flex items-center justify-center mx-auto text-white text-2xl font-bold">
                1
              </div>
              <h3 className="text-xl font-semibold text-slate-800">책 정보 등록</h3>
              <p className="text-slate-600">도서관에서 빌린 책의 제목이나 ISBN을 입력하고 대출 기간을 설정하세요</p>
            </div>

            <div className="text-center space-y-6">
              <div className="w-20 h-20 bg-gradient-to-r from-red-500 to-pink-500 rounded-full flex items-center justify-center mx-auto text-white text-2xl font-bold">
                2
              </div>
              <h3 className="text-xl font-semibold text-slate-800">독서 진행</h3>
              <p className="text-slate-600">대출 현황을 확인하며 반납일에 맞춰 체계적으로 독서를 진행하세요</p>
            </div>

            <div className="text-center space-y-6">
              <div className="w-20 h-20 bg-gradient-to-r from-pink-500 to-rose-500 rounded-full flex items-center justify-center mx-auto text-white text-2xl font-bold">
                3
              </div>
              <h3 className="text-xl font-semibold text-slate-800">반납 & 기록</h3>
              <p className="text-slate-600">책을 반납할 때 읽기 상태를 선택하면 자동으로 내 서재에 기록됩니다</p>
            </div>
          </div>
        </div>
      </section>

      {/* Target Audience */}
      <section className="py-20 bg-gradient-to-r from-slate-900 to-slate-800 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-4 mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold">
              이런 분들께 추천해요
            </h2>
            <p className="text-xl text-slate-300">BookTracker가 특히 도움이 되는 사용자</p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-white/10 backdrop-blur-sm p-8 rounded-2xl border border-white/20">
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-orange-500 rounded-xl flex items-center justify-center flex-shrink-0">
                  <Users className="h-6 w-6 text-white" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold mb-4">도서관 이용 직장인</h3>
                  <ul className="space-y-2 text-slate-300">
                    <li>• 바쁜 일상 속에서도 꾸준한 독서를 원하는 분</li>
                    <li>• 도서관 책을 자주 빌리지만 완독하지 못하는 분</li>
                    <li>• 반납 기한을 자주 놓쳐서 연체료를 내는 분</li>
                  </ul>
                </div>
              </div>
            </div>

            <div className="bg-white/10 backdrop-blur-sm p-8 rounded-2xl border border-white/20">
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-red-500 rounded-xl flex items-center justify-center flex-shrink-0">
                  <BookOpen className="h-6 w-6 text-white" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold mb-4">독서 습관 형성이 어려운 분</h3>
                  <ul className="space-y-2 text-slate-300">
                    <li>• 독서 의지는 있지만 체계적인 관리가 어려운 분</li>
                    <li>• 읽은 책에 대한 기록과 성취감을 원하는 분</li>
                    <li>• 독서 목표를 세우고 달성하고 싶은 분</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section id="testimonials" className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-4 mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-slate-800">
              사용자 후
            </h2>
            <p className="text-xl text-slate-600">BookTracker를 사용한 분들의 솔직한 이야기</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-2xl shadow-lg">
              <div className="flex items-center space-x-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="h-4 w-4 text-yellow-400 fill-current" />
                ))}
              </div>
              <p className="text-slate-700 mb-6">
                "반납일을 계속 놓쳐서 연체료를 자주 냈는데, BookTracker 덕분에 이제는 여유롭게 책을 다 읽고 반납해요. 완독률이 확실히 올랐어요!"
              </p>
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-gradient-to-r from-blue-400 to-purple-400 rounded-full"></div>
                <div>
                  <p className="font-semibold text-slate-800">김수진</p>
                  <p className="text-sm text-slate-500">IT 기획자</p>
                </div>
              </div>
            </div>

            <div className="bg-white p-8 rounded-2xl shadow-lg">
              <div className="flex items-center space-x-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="h-4 w-4 text-yellow-400 fill-current" />
                ))}
              </div>
              <p className="text-slate-700 mb-6">
                "내 서재 기능이 정말 좋아요. 어떤 책을 읽었는지, 얼마나 읽었는지 한눈에 볼 수 있어서 독서에 대한 성취감이 생겼어요."
              </p>
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-gradient-to-r from-green-400 to-blue-400 rounded-full"></div>
                <div>
                  <p className="font-semibold text-slate-800">박민호</p>
                  <p className="text-sm text-slate-500">마케터</p>
                </div>
              </div>
            </div>

            <div className="bg-white p-8 rounded-2xl shadow-lg">
              <div className="flex items-center space-x-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="h-4 w-4 text-yellow-400 fill-current" />
                ))}
              </div>
              <p className="text-slate-700 mb-6">
                "캘린더로 반납일을 관리할 수 있어서 독서 계획을 세우기가 훨씬 쉬워졌어요. 이제는 한 달에 4-5권씩 꾸준히 읽고 있어요."
              </p>
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-gradient-to-r from-yellow-400 to-red-400 rounded-full"></div>
                <div>
                  <p className="font-semibold text-slate-800">이지영</p>
                  <p className="text-sm text-slate-500">디자이너</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-gradient-to-r from-orange-500 to-red-500 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="space-y-8">
            <h2 className="text-3xl lg:text-4xl font-bold">
              지금 시작해서 완독률을 높여보세요
            </h2>
            <p className="text-xl text-orange-100">
              무료로 시작하고, 체계적인 독서 관리의 변화를 경험해보세요
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="bg-white text-orange-600 px-8 py-4 rounded-full text-lg font-semibold hover:bg-orange-50 transition-all duration-200 transform hover:scale-105 flex items-center justify-center space-x-2">
                <span>무료로 시작하기</span>
                <ArrowRight className="h-5 w-5" />
              </button>
              <button className="border-2 border-white text-white px-8 py-4 rounded-full text-lg font-semibold hover:bg-white hover:text-orange-600 transition-all duration-200">
                더 알아보기
              </button>
            </div>

            <div className="flex items-center justify-center space-x-8 pt-8">
              <div className="text-center">
                <p className="text-2xl font-bold">1,200+</p>
                <p className="text-teal-100">활성 사용자</p>
              </div>
              <div className="text-center">
                <p className="text-2xl font-bold">85%</p>
                <p className="text-orange-100">완독률 증가</p>
              </div>
              <div className="text-center">
                <p className="text-2xl font-bold">4.9/5</p>
                <p className="text-orange-100">사용자 만족도</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8">
            <div className="space-y-4">
              <div className="flex items-center space-x-2">
                <BookOpen className="h-6 w-6 text-orange-400" />
                <span className="text-xl font-bold">BookTracker</span>
              </div>
              <p className="text-slate-400">
                도서관 책을 끝까지 읽는 새로운 방법
              </p>
            </div>

            <div className="space-y-4">
              <h4 className="text-lg font-semibold">제품</h4>
              <ul className="space-y-2 text-slate-400">
                <li><a href="#" className="hover:text-white transition-colors">기능</a></li>
                <li><a href="#" className="hover:text-white transition-colors">요금</a></li>
                <li><a href="#" className="hover:text-white transition-colors">로드맵</a></li>
              </ul>
            </div>

            <div className="space-y-4">
              <h4 className="text-lg font-semibold">지원</h4>
              <ul className="space-y-2 text-slate-400">
                <li><a href="#" className="hover:text-white transition-colors">도움말</a></li>
                <li><a href="#" className="hover:text-white transition-colors">문의하기</a></li>
                <li><a href="#" className="hover:text-white transition-colors">FAQ</a></li>
              </ul>
            </div>

            <div className="space-y-4">
              <h4 className="text-lg font-semibold">회사</h4>
              <ul className="space-y-2 text-slate-400">
                <li><a href="#" className="hover:text-white transition-colors">소개</a></li>
                <li><a href="#" className="hover:text-white transition-colors">블로그</a></li>
                <li><a href="#" className="hover:text-white transition-colors">채용</a></li>
              </ul>
            </div>
          </div>

          <div className="border-t border-slate-800 mt-12 pt-8 text-center text-slate-400">
            <p>&copy; 2024 BookTracker. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;