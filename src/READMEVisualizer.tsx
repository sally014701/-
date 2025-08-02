import React, { useState } from 'react';
import { 
  BookOpen, 
  Code, 
  Play, 
  Users, 
  Target,
  CheckCircle,
  Calendar,
  BarChart3,
  ArrowRight,
  Download,
  Star,
  Clock,
  TrendingUp,
  Library,
  Search,
  Plus,
  Filter,
  ChevronRight,
  Heart,
  MapPin,
  User,
  Bell,
  Home,
  Bookmark,
  Settings
} from 'lucide-react';

interface Feature {
  icon: React.ReactNode;
  title: string;
  description: string;
  details: string[];
}

interface TechStack {
  category: string;
  items: { name: string; version: string; description: string }[];
}

interface ContentItem {
  id: number;
  title: string;
  author: string;
  category: string;
  likes: number;
  image: string;
  date: string;
}

interface MeetingItem {
  id: number;
  title: string;
  category: string;
  location: string;
  date: string;
  time: string;
  participants: number;
  maxParticipants: number;
  image: string;
}

const READMEVisualizer: React.FC = () => {
  const [activeTab, setActiveTab] = useState('home');
  const [activeDay, setActiveDay] = useState('수');
  const [expandedFeature, setExpandedFeature] = useState<string | null>(null);

  const days = ['월', '화', '수', '목', '금', '토', '일'];

  const contentItems: ContentItem[] = [
    {
      id: 1,
      title: "마흔여자탐구생활",
      author: "정문정",
      category: "에세이",
      likes: 36,
      image: "gradient-1",
      date: "2024.01.15"
    },
    {
      id: 2,
      title: "독서 습관 만들기",
      author: "김지영",
      category: "자기계발",
      likes: 24,
      image: "gradient-2",
      date: "2024.01.14"
    },
    {
      id: 3,
      title: "도서관 활용법",
      author: "박민수",
      category: "라이프스타일",
      likes: 18,
      image: "gradient-3",
      date: "2024.01.13"
    }
  ];

  const meetingItems: MeetingItem[] = [
    {
      id: 1,
      title: "독서 모임 - 아침 독서회",
      category: "독서",
      location: "서울시립도서관",
      date: "1월 20일",
      time: "오전 9:00",
      participants: 12,
      maxParticipants: 20,
      image: "gradient-4"
    },
    {
      id: 2,
      title: "코딩 스터디 - React 기초",
      category: "개발",
      location: "강남역 스터디카페",
      date: "1월 22일",
      time: "오후 2:00",
      participants: 8,
      maxParticipants: 15,
      image: "gradient-5"
    },
    {
      id: 3,
      title: "요리 클래스 - 한식 기초",
      category: "요리",
      location: "종로 요리학원",
      date: "1월 25일",
      time: "오후 6:00",
      participants: 6,
      maxParticipants: 12,
      image: "gradient-6"
    }
  ];

  const features: Feature[] = [
    {
      icon: <BookOpen className="h-6 w-6" />,
      title: "Book Registration",
      description: "Register borrowed books from the library with simple information input",
      details: ["ISBN scan support", "Automatic return date calculation", "Flexible loan periods (7, 14, 21 days)"]
    },
    {
      icon: <BarChart3 className="h-6 w-6" />,
      title: "Current Loan Status",
      description: "View return dates and reading progress at a glance",
      details: ["D-day notification system", "Progress visualization", "Real-time status updates"]
    },
    {
      icon: <CheckCircle className="h-6 w-6" />,
      title: "Smart Return",
      description: "Select reading status when returning books",
      details: ["Finished reading", "Partially read", "Return without reading", "Automatic library categorization"]
    },
    {
      icon: <Calendar className="h-6 w-6" />,
      title: "Return Date Calendar",
      description: "View all book return dates in calendar format",
      details: ["Monthly view", "Schedule management", "Visual planning"]
    },
    {
      icon: <Library className="h-6 w-6" />,
      title: "Personal Library",
      description: "Organize books systematically by reading status",
      details: ["Read books", "Partially read books", "To-read books", "Automatic categorization"]
    },
    {
      icon: <TrendingUp className="h-6 w-6" />,
      title: "Reading History",
      description: "Automatic accumulation of reading records based on return status",
      details: ["Achievement tracking", "Statistics", "Progress monitoring"]
    }
  ];

  const techStack: TechStack[] = [
    {
      category: "Frontend",
      items: [
        { name: "React", version: "18.3.1", description: "User interface construction" },
        { name: "TypeScript", version: "5.5.3", description: "Type safety guarantee" },
        { name: "Vite", version: "5.4.2", description: "Fast development environment and build tool" }
      ]
    },
    {
      category: "Styling",
      items: [
        { name: "Tailwind CSS", version: "3.4.1", description: "Utility-based CSS framework" },
        { name: "PostCSS", version: "8.4.35", description: "CSS preprocessor" },
        { name: "Autoprefixer", version: "10.4.18", description: "Automatic CSS vendor prefix addition" }
      ]
    },
    {
      category: "UI Components",
      items: [
        { name: "Lucide React", version: "0.344.0", description: "Modern icon library" }
      ]
    },
    {
      category: "Development Tools",
      items: [
        { name: "ESLint", version: "9.9.1", description: "Code quality management" },
        { name: "TypeScript ESLint", version: "8.3.0", description: "TypeScript-specific linting" }
      ]
    }
  ];

  const tabs = [
    { id: 'home', label: '홈', icon: <Home className="h-5 w-5" /> },
    { id: 'profile', label: '프로필', icon: <User className="h-5 w-5" /> },
    { id: 'meetings', label: '소모임', icon: <Users className="h-5 w-5" /> },
    { id: 'features', label: '기능', icon: <Target className="h-5 w-5" /> },
    { id: 'tech', label: '기술', icon: <Code className="h-5 w-5" /> }
  ];

  const getGradientClass = (type: string) => {
    // 밝은 베이지 + 검은색 조합으로 변경
    return 'bg-amber-50 border border-amber-200';
  };

  const renderHome = () => (
    <div className="space-y-12">
      {/* Welcome Section */}
      <div className="bg-amber-50/80 rounded-3xl p-8 border border-amber-200/50 shadow-sm">
        <div className="flex items-center space-x-4 mb-6">
          <div className="w-16 h-16 bg-amber-100 rounded-2xl flex items-center justify-center shadow-lg border border-amber-300">
            <BookOpen className="h-8 w-8 text-gray-800" />
          </div>
          <div>
            <h2 className="text-xl font-semibold text-gray-700 mb-1">안녕하세요! 👋</h2>
            <p className="text-gray-500">오늘도 좋은 책과 함께하세요</p>
          </div>
        </div>
        <div className="bg-white/70 backdrop-blur-sm rounded-2xl p-6 border border-amber-100/50">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-500 mb-1">현재 대출 중</p>
              <p className="text-2xl font-bold text-gray-700">3권</p>
            </div>
            <div className="text-right">
              <p className="text-gray-500 mb-1">반납 예정</p>
              <p className="text-xl font-semibold text-gray-800">2일 후</p>
            </div>
          </div>
        </div>
      </div>

      {/* Day Filter */}
      <div className="bg-white/70 backdrop-blur-sm rounded-3xl p-6 border border-gray-100/50 shadow-sm">
        <div className="flex space-x-3">
          {days.map((day) => (
            <button
              key={day}
              onClick={() => setActiveDay(day)}
              className={`flex-1 py-4 px-3 rounded-2xl text-sm font-medium transition-all duration-300 ${
                activeDay === day
                  ? 'bg-blue-100/80 text-blue-600 shadow-sm'
                  : 'text-gray-500 hover:text-gray-600 hover:bg-gray-50/80'
              }`}
            >
              {day}
            </button>
          ))}
        </div>
      </div>

      {/* Content Feed */}
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <h3 className="text-xl font-semibold text-gray-700">추천 콘텐츠</h3>
          <button className="text-sm text-blue-500 hover:text-blue-600 font-medium transition-colors duration-300">
            더보기
          </button>
        </div>
        
        {contentItems.map((item) => (
          <div
            key={item.id}
            className="bg-white/70 backdrop-blur-sm rounded-3xl p-6 border border-gray-100/50 shadow-sm hover:shadow-lg transition-all duration-300 hover:scale-[1.02] cursor-pointer"
          >
            <div className="flex space-x-5">
              <div className={`w-20 h-20 rounded-2xl ${getGradientClass(item.image)} flex items-center justify-center flex-shrink-0 shadow-lg`}>
                <BookOpen className="h-10 w-10 text-gray-800" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between mb-3">
                  <div className="flex-1 min-w-0">
                    <h4 className="text-lg font-semibold text-gray-700 truncate mb-1">{item.title}</h4>
                    <p className="text-gray-500">{item.author}</p>
                  </div>
                  <button className="text-gray-400 hover:text-red-400 transition-colors duration-300 ml-3 p-2 rounded-xl hover:bg-red-50">
                    <Heart className="h-6 w-6" />
                  </button>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    <span className="text-xs bg-amber-100/80 text-gray-700 px-3 py-1.5 rounded-full">{item.category}</span>
                    <span className="text-xs text-gray-400">{item.date}</span>
                  </div>
                  <div className="flex items-center space-x-1 text-gray-400">
                    <Heart className="h-4 w-4" />
                    <span className="text-xs">{item.likes}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  const renderProfile = () => (
    <div className="space-y-12">
      {/* Profile Header */}
      <div className="bg-amber-50/80 rounded-3xl p-8 border border-amber-200/50 shadow-sm">
        <div className="flex items-center space-x-5 mb-8">
          <div className="w-24 h-24 bg-amber-100 rounded-3xl flex items-center justify-center shadow-xl border border-amber-300">
            <User className="h-12 w-12 text-gray-800" />
          </div>
          <div className="flex-1">
            <h2 className="text-2xl font-bold text-gray-700 mb-2">김독서</h2>
            <p className="text-gray-500 mb-3">열정적인 독서가 • 서울</p>
            <div className="flex items-center space-x-6 text-sm">
              <div className="flex items-center space-x-2">
                <BookOpen className="h-5 w-5 text-gray-700" />
                <span className="text-gray-600">독서 127권</span>
              </div>
              <div className="flex items-center space-x-2">
                <Heart className="h-5 w-5 text-gray-700" />
                <span className="text-gray-600">좋아요 89개</span>
              </div>
            </div>
          </div>
        </div>
        
        <div className="bg-white/70 backdrop-blur-sm rounded-2xl p-6 border border-amber-100/50">
          <p className="text-gray-600 leading-relaxed text-lg">
            "책을 통해 세상을 탐험하고, 새로운 관점을 발견하는 것이 제가 가장 좋아하는 일입니다. 
            함께 독서의 즐거움을 나누어요! 📚"
          </p>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-5">
        <div className="bg-white/70 backdrop-blur-sm rounded-2xl p-6 border border-gray-100/50 text-center shadow-sm">
          <div className="text-3xl font-bold text-gray-800 mb-2">23</div>
          <div className="text-sm text-gray-500">이번 달 읽은 책</div>
        </div>
        <div className="bg-white/70 backdrop-blur-sm rounded-2xl p-6 border border-gray-100/50 text-center shadow-sm">
          <div className="text-3xl font-bold text-gray-800 mb-2">156</div>
          <div className="text-sm text-gray-500">총 읽은 책</div>
        </div>
        <div className="bg-white/70 backdrop-blur-sm rounded-2xl p-6 border border-gray-100/50 text-center shadow-sm">
          <div className="text-3xl font-bold text-gray-800 mb-2">89%</div>
          <div className="text-sm text-gray-500">완독률</div>
        </div>
      </div>

      {/* Content List */}
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <h3 className="text-xl font-semibold text-gray-700">내 콘텐츠</h3>
          <button className="text-sm text-purple-500 hover:text-purple-600 font-medium transition-colors duration-300">
            전체보기
          </button>
        </div>
        
        {contentItems.map((item, index) => (
          <div
            key={item.id}
            className="bg-white/70 backdrop-blur-sm rounded-3xl p-6 border border-gray-100/50 shadow-sm hover:shadow-lg transition-all duration-300 hover:scale-[1.02] cursor-pointer"
          >
            <div className="flex space-x-5">
              <div className={`w-20 h-20 rounded-2xl ${getGradientClass(item.image)} flex items-center justify-center flex-shrink-0 shadow-lg`}>
                <BookOpen className="h-10 w-10 text-gray-800" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between mb-3">
                  <div className="flex-1 min-w-0">
                    <h4 className="text-lg font-semibold text-gray-700 truncate mb-1">{item.title}</h4>
                    <p className="text-gray-500">{item.author}</p>
                  </div>
                  <div className="flex items-center space-x-3">
                    <button className="text-gray-400 hover:text-blue-500 transition-colors duration-300 p-2 rounded-xl hover:bg-blue-50">
                      <Bookmark className="h-6 w-6" />
                    </button>
                    <button className="text-gray-400 hover:text-red-400 transition-colors duration-300 p-2 rounded-xl hover:bg-red-50">
                      <Heart className="h-6 w-6" />
                    </button>
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    <span className="text-xs bg-amber-100/80 text-gray-700 px-3 py-1.5 rounded-full">{item.category}</span>
                    <span className="text-xs text-gray-400">{item.date}</span>
                  </div>
                  <div className="flex items-center space-x-1 text-gray-400">
                    <Heart className="h-4 w-4" />
                    <span className="text-xs">{item.likes}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  const renderMeetings = () => (
    <div className="space-y-12">
      {/* Header */}
      <div className="bg-amber-50/80 rounded-3xl p-8 border border-amber-200/50 shadow-sm">
        <div className="flex items-center space-x-4 mb-6">
          <div className="w-16 h-16 bg-amber-100 rounded-2xl flex items-center justify-center shadow-lg border border-amber-300">
            <Users className="h-8 w-8 text-gray-800" />
          </div>
          <div>
            <h2 className="text-xl font-semibold text-gray-700 mb-1">독서 모임</h2>
            <p className="text-gray-500">함께 읽고 나누는 즐거움</p>
          </div>
        </div>
        <div className="bg-white/70 backdrop-blur-sm rounded-2xl p-6 border border-amber-100/50">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-500 mb-1">참여 중인 모임</p>
              <p className="text-2xl font-bold text-gray-700">3개</p>
            </div>
            <div className="text-right">
              <p className="text-gray-500 mb-1">다음 모임</p>
              <p className="text-xl font-semibold text-gray-800">내일 오후 2시</p>
            </div>
          </div>
        </div>
      </div>

      {/* Filter */}
      <div className="bg-white/70 backdrop-blur-sm rounded-3xl p-6 border border-gray-100/50 shadow-sm">
        <div className="flex space-x-3">
          <button className="flex-1 py-4 px-4 rounded-2xl text-sm font-medium bg-amber-100/80 text-gray-700 shadow-sm">
            전체
          </button>
          <button className="flex-1 py-4 px-4 rounded-2xl text-sm font-medium text-gray-500 hover:text-gray-600 hover:bg-gray-50/80">
            참여 중
          </button>
          <button className="flex-1 py-4 px-4 rounded-2xl text-sm font-medium text-gray-500 hover:text-gray-600 hover:bg-gray-50/80">
            신청 가능
          </button>
        </div>
      </div>

      {/* Meetings List */}
      <div className="space-y-6">
        {meetingItems.map((meeting) => (
          <div
            key={meeting.id}
            className="bg-white/70 backdrop-blur-sm rounded-3xl p-6 border border-gray-100/50 shadow-sm hover:shadow-lg transition-all duration-300 hover:scale-[1.02] cursor-pointer"
          >
            <div className="flex space-x-5">
              <div className={`w-20 h-20 rounded-2xl ${getGradientClass(meeting.image)} flex items-center justify-center flex-shrink-0 shadow-lg`}>
                <Users className="h-10 w-10 text-gray-800" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex-1 min-w-0">
                    <h4 className="text-lg font-semibold text-gray-700 truncate mb-1">{meeting.title}</h4>
                    <p className="text-gray-500">{meeting.category}</p>
                  </div>
                  <button className="text-gray-400 hover:text-green-500 transition-colors duration-300 p-2 rounded-xl hover:bg-green-50">
                    <Bookmark className="h-6 w-6" />
                  </button>
                </div>
                
                <div className="space-y-3">
                  <div className="flex items-center space-x-4">
                    <div className="flex items-center space-x-2 text-gray-500">
                      <Calendar className="h-5 w-5" />
                      <span className="text-sm">{meeting.date}</span>
                    </div>
                    <div className="flex items-center space-x-2 text-gray-500">
                      <Clock className="h-5 w-5" />
                      <span className="text-sm">{meeting.time}</span>
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-4">
                    <div className="flex items-center space-x-2 text-gray-500">
                      <MapPin className="h-5 w-5" />
                      <span className="text-sm">{meeting.location}</span>
                    </div>
                    <div className="flex items-center space-x-2 text-gray-500">
                      <Users className="h-5 w-5" />
                      <span className="text-sm">{meeting.participants}/{meeting.maxParticipants}명</span>
                    </div>
                  </div>
                </div>
                
                <div className="mt-4 flex items-center justify-between">
                  <span className="text-xs bg-amber-100/80 text-gray-700 px-3 py-1.5 rounded-full">
                    {meeting.participants < meeting.maxParticipants ? '신청 가능' : '마감'}
                  </span>
                  <button className="text-sm bg-gray-800 text-white px-4 py-2 rounded-full hover:bg-gray-700 transition-colors duration-300">
                    {meeting.participants < meeting.maxParticipants ? '참여하기' : '대기하기'}
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  const renderFeatures = () => (
    <div className="space-y-8">
      <div className="grid md:grid-cols-2 gap-6">
        {features.map((feature, index) => (
          <div 
            key={index}
            className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-all duration-300 cursor-pointer group"
            onClick={() => setExpandedFeature(expandedFeature === feature.title ? null : feature.title)}
          >
            <div className="flex items-center space-x-4 mb-4">
              <div className="p-3 bg-blue-25 rounded-xl text-blue-600 group-hover:bg-blue-50 transition-colors">
                {feature.icon}
              </div>
              <h3 className="text-lg font-semibold text-gray-800">{feature.title}</h3>
            </div>
            <p className="text-gray-600 mb-4 leading-relaxed">{feature.description}</p>
            
            {expandedFeature === feature.title && (
              <div className="space-y-2 pt-4 border-t border-gray-100">
                {feature.details.map((detail, idx) => (
                  <div key={idx} className="flex items-center space-x-2 text-sm text-gray-600">
                    <ChevronRight className="h-4 w-4 text-blue-500 flex-shrink-0" />
                    <span className="leading-relaxed">{detail}</span>
                  </div>
                ))}
              </div>
            )}
            
            <button className="text-blue-600 text-sm font-medium hover:text-blue-700 mt-4 transition-colors">
              {expandedFeature === feature.title ? '접기' : '자세히 보기'}
            </button>
          </div>
        ))}
      </div>
    </div>
  );

  const renderTechStack = () => (
    <div className="space-y-8">
      {techStack.map((category, index) => (
        <div key={index} className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
          <h3 className="text-lg font-semibold text-gray-800 mb-6">{category.category}</h3>
          <div className="grid md:grid-cols-2 gap-4">
            {category.items.map((item, idx) => (
              <div key={idx} className="p-4 bg-gray-25 rounded-xl border border-gray-100 hover:bg-gray-50 transition-colors">
                <div className="flex items-center justify-between mb-2">
                  <span className="font-semibold text-gray-800">{item.name}</span>
                  <span className="text-sm text-gray-500 bg-white px-2 py-1 rounded-full border border-gray-200">
                    v{item.version}
                  </span>
                </div>
                <p className="text-sm text-gray-600 leading-relaxed">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );

  const renderContent = () => {
    switch (activeTab) {
      case 'home':
        return renderHome();
      case 'profile':
        return renderProfile();
      case 'meetings':
        return renderMeetings();
      case 'features':
        return renderFeatures();
      case 'tech':
        return renderTechStack();
      default:
        return renderHome();
    }
  };

  return (
    <div className="min-h-screen bg-gray-25">
      {/* Top Bar */}
      <div className="bg-white/80 backdrop-blur-sm border-b border-gray-100/50 sticky top-0 z-50">
        <div className="max-w-md mx-auto px-8 py-6">
          <div className="flex items-center justify-between">
            <h1 className="text-2xl font-bold text-gray-700">BookTracker</h1>
            <div className="flex items-center space-x-6">
              <button className="text-gray-500 hover:text-gray-700 transition-colors duration-300 p-2 rounded-xl hover:bg-gray-50">
                <Bell className="h-6 w-6" />
              </button>
              <button className="text-gray-500 hover:text-gray-700 transition-colors duration-300 p-2 rounded-xl hover:bg-gray-50">
                <Search className="h-6 w-6" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-md mx-auto px-8 py-12">
        {renderContent()}
      </div>

      {/* Bottom Navigation */}
      <div className="bg-white/90 backdrop-blur-sm border-t border-gray-100/50 fixed bottom-0 left-0 right-0 z-50 shadow-lg">
        <div className="max-w-md mx-auto px-8 py-4">
          <div className="flex items-center justify-around">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex flex-col items-center space-y-2 px-5 py-4 rounded-2xl transition-all duration-300 ${
                  activeTab === tab.id
                    ? 'text-blue-600 bg-blue-50/80 shadow-sm scale-105'
                    : 'text-gray-500 hover:text-gray-700 hover:bg-gray-50/80'
                }`}
              >
                <div className={`transition-all duration-300 ${
                  activeTab === tab.id ? 'scale-110' : ''
                }`}>
                  {tab.icon}
                </div>
                <span className="text-xs font-medium">{tab.label}</span>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Spacing for Navigation */}
      <div className="h-28"></div>
    </div>
  );
};

export default READMEVisualizer; 