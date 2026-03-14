'use client'

import { useState, useEffect, createContext, useContext, useCallback, useMemo } from "react";
import { Search, Globe, Star, MapPin, Clock, Users, DollarSign, ChevronDown, ChevronRight, Heart, ArrowLeft, BarChart3, MessageCircle, Check, X, Menu, Languages, BookOpen, Plane, Calendar, Filter, SlidersHorizontal, Award, TrendingUp, Coffee } from "lucide-react";

// ============== i18n ==============
const translations = {
  ko: {
    brand: "LinguaTrip",
    tagline: "어학연수, 이제 똑똑하게 비교하세요",
    heroSub: "호주 영어 어학교 비교 · 리뷰 · 상담 플랫폼",
    searchPlaceholder: "도시, 학교명으로 검색...",
    filters: "필터",
    city: "도시",
    allCities: "전체",
    courseType: "코스 유형",
    allCourses: "전체",
    duration: "기간",
    allDurations: "전체",
    target: "대상",
    allTargets: "전체",
    student: "학생",
    worker: "직장인",
    senior: "시니어",
    priceRange: "주당 가격 (AUD)",
    sortBy: "정렬",
    recommended: "추천순",
    priceLow: "가격 낮은순",
    ratingHigh: "평점 높은순",
    reviewCount: "리뷰 많은순",
    schools: "개 학교",
    perWeek: "/주",
    reviews: "리뷰",
    compare: "비교하기",
    addCompare: "비교함 추가",
    removeCompare: "비교함 제거",
    viewDetail: "상세보기",
    freeConsult: "무료 상담 신청",
    consultSub: "카카오톡 / LINE으로 바로 상담 가능",
    courseInfo: "코스 정보",
    costCalc: "비용 계산",
    reviewsTab: "리뷰",
    environment: "환경",
    nearby: "주변 여행",
    weeklyHours: "주당 시간",
    classSize: "반 규모",
    levels: "레벨",
    startDates: "시작일",
    tuition: "수업료",
    enrollment: "등록비",
    material: "교재비",
    homestay: "홈스테이",
    totalCost: "총 예상 비용",
    savings: "유학원 대비 절약액",
    koreanRatio: "한국인 비율",
    avgAge: "평균 연령",
    facilities: "시설",
    quality: "수업 품질",
    facility: "시설",
    location: "위치",
    value: "가성비",
    social: "소셜",
    writeReview: "리뷰 작성하기",
    verified: "인증 수강생",
    back: "목록으로",
    compareSchools: "학교 비교",
    clearAll: "전체 삭제",
    selectMore: "비교할 학교를 추가해주세요",
    highlight: "최적",
    weekendTrips: "주말 여행 추천",
    lifestyle: "주중엔 학습, 주말엔 여행",
    lifestyleSub: "어학연수를 넘어선 새로운 라이프스타일을 경험하세요",
    whyUs: "왜 LinguaTrip인가요?",
    transparent: "투명한 가격",
    transparentDesc: "유학원 수수료 없이 학교 직접 가격을 비교하세요",
    verifiedReviews: "인증된 리뷰",
    verifiedReviewsDesc: "실제 수강생의 진짜 후기만 모았습니다",
    travelCombo: "여행 연계",
    travelComboDesc: "주말 근교 여행 패키지까지 한 번에",
    allTargetsDesc: "학생·직장인·시니어 맞춤",
    allTargetsDescSub: "연령과 목적에 맞는 코스를 쉽게 찾으세요",
    popularCities: "인기 도시",
    newsletter: "어학연수 꿀팁을 받아보세요",
    emailPlaceholder: "이메일 주소를 입력하세요",
    subscribe: "구독하기",
    subscribed: "구독 완료!",
    footer: "한국 · 일본 · 호주를 잇는 어학연수 플랫폼",
    weeks: "주",
    general: "General English",
    ielts: "IELTS 준비",
    business: "비즈니스 영어",
    cambridge: "Cambridge",
    intensive: "인텐시브",
    w4: "4주 이하", w8: "5~8주", w12: "9~12주", w24: "13~24주", w24p: "24주 이상",
    name: "이름",
    phone: "연락처",
    budget: "예산",
    desiredDuration: "희망 기간",
    message: "메시지 (선택)",
    submit: "상담 신청하기",
    thankYou: "감사합니다! 곧 연락드리겠습니다.",
    closeModal: "닫기",
    nStudents: "명",
    established: "설립",
    accredited: "인증",
    comingSoon: "일본어·한국어 학교도 곧 만나보세요!",
  },
  ja: {
    brand: "LinguaTrip",
    tagline: "語学留学、賢く比べよう",
    heroSub: "オーストラリア語学学校 比較・レビュー・相談プラットフォーム",
    searchPlaceholder: "都市、学校名で検索...",
    filters: "フィルター",
    city: "都市",
    allCities: "すべて",
    courseType: "コース種類",
    allCourses: "すべて",
    duration: "期間",
    allDurations: "すべて",
    target: "対象",
    allTargets: "すべて",
    student: "学生",
    worker: "社会人",
    senior: "シニア",
    priceRange: "週あたり料金 (AUD)",
    sortBy: "並び替え",
    recommended: "おすすめ順",
    priceLow: "料金が安い順",
    ratingHigh: "評価が高い順",
    reviewCount: "レビューが多い順",
    schools: "校",
    perWeek: "/週",
    reviews: "レビュー",
    compare: "比較する",
    addCompare: "比較に追加",
    removeCompare: "比較から削除",
    viewDetail: "詳細を見る",
    freeConsult: "無料相談を申し込む",
    consultSub: "LINE / カカオトークで即相談可能",
    courseInfo: "コース情報",
    costCalc: "費用計算",
    reviewsTab: "レビュー",
    environment: "環境",
    nearby: "周辺旅行",
    weeklyHours: "週あたり時間",
    classSize: "クラス規模",
    levels: "レベル",
    startDates: "開始日",
    tuition: "授業料",
    enrollment: "入学金",
    material: "教材費",
    homestay: "ホームステイ",
    totalCost: "合計費用",
    savings: "留学エージェントより節約",
    koreanRatio: "日本人比率",
    avgAge: "平均年齢",
    facilities: "施設",
    quality: "授業品質",
    facility: "施設",
    location: "立地",
    value: "コスパ",
    social: "交流",
    writeReview: "レビューを書く",
    verified: "認証済み",
    back: "一覧に戻る",
    compareSchools: "学校比較",
    clearAll: "すべて削除",
    selectMore: "比較する学校を追加してください",
    highlight: "最適",
    weekendTrips: "週末旅行おすすめ",
    lifestyle: "平日は学習、週末は旅行",
    lifestyleSub: "語学留学を超えた新しいライフスタイルを体験しよう",
    whyUs: "なぜLinguaTripなのか？",
    transparent: "透明な価格",
    transparentDesc: "エージェント手数料なしで学校の直接価格を比較",
    verifiedReviews: "認証済みレビュー",
    verifiedReviewsDesc: "実際の受講生の本物の口コミだけを集めました",
    travelCombo: "旅行連携",
    travelComboDesc: "週末近郊旅行パッケージまで一度に",
    allTargetsDesc: "学生・社会人・シニア向け",
    allTargetsDescSub: "年齢と目的に合ったコースを簡単に見つけよう",
    popularCities: "人気の都市",
    newsletter: "語学留学のお得情報をお届けします",
    emailPlaceholder: "メールアドレスを入力",
    subscribe: "登録する",
    subscribed: "登録完了！",
    footer: "韓国・日本・オーストラリアをつなぐ語学留学プラットフォーム",
    weeks: "週間",
    general: "一般英語",
    ielts: "IELTS対策",
    business: "ビジネス英語",
    cambridge: "ケンブリッジ",
    intensive: "インテンシブ",
    w4: "4週間以下", w8: "5〜8週間", w12: "9〜12週間", w24: "13〜24週間", w24p: "24週間以上",
    name: "お名前",
    phone: "電話番号",
    budget: "予算",
    desiredDuration: "希望期間",
    message: "メッセージ（任意）",
    submit: "相談を申し込む",
    thankYou: "ありがとうございます！まもなくご連絡いたします。",
    closeModal: "閉じる",
    nStudents: "人",
    established: "設立",
    accredited: "認証",
    comingSoon: "日本語・韓国語学校も近日公開！",
  },
  en: {
    brand: "LinguaTrip",
    tagline: "Compare Language Schools, the Smart Way",
    heroSub: "Australia Language School Comparison · Reviews · Consulting Platform",
    searchPlaceholder: "Search by city or school name...",
    filters: "Filters",
    city: "City",
    allCities: "All",
    courseType: "Course Type",
    allCourses: "All",
    duration: "Duration",
    allDurations: "All",
    target: "Target",
    allTargets: "All",
    student: "Student",
    worker: "Working Professional",
    senior: "Senior",
    priceRange: "Price per week (AUD)",
    sortBy: "Sort by",
    recommended: "Recommended",
    priceLow: "Lowest Price",
    ratingHigh: "Highest Rating",
    reviewCount: "Most Reviews",
    schools: "schools",
    perWeek: "/wk",
    reviews: "reviews",
    compare: "Compare",
    addCompare: "Add to compare",
    removeCompare: "Remove from compare",
    viewDetail: "View Details",
    freeConsult: "Free Consultation",
    consultSub: "Chat via KakaoTalk / LINE",
    courseInfo: "Courses",
    costCalc: "Cost Calculator",
    reviewsTab: "Reviews",
    environment: "Environment",
    nearby: "Weekend Trips",
    weeklyHours: "Hours/week",
    classSize: "Class Size",
    levels: "Levels",
    startDates: "Start Dates",
    tuition: "Tuition",
    enrollment: "Enrollment Fee",
    material: "Materials",
    homestay: "Homestay",
    totalCost: "Estimated Total",
    savings: "Save vs. Agency",
    koreanRatio: "Asian Ratio",
    avgAge: "Avg. Age",
    facilities: "Facilities",
    quality: "Teaching Quality",
    facility: "Facilities",
    location: "Location",
    value: "Value",
    social: "Social",
    writeReview: "Write a Review",
    verified: "Verified Student",
    back: "Back to List",
    compareSchools: "Compare Schools",
    clearAll: "Clear All",
    selectMore: "Add more schools to compare",
    highlight: "Best",
    weekendTrips: "Weekend Trip Ideas",
    lifestyle: "Study on Weekdays, Travel on Weekends",
    lifestyleSub: "Experience a new lifestyle beyond language learning",
    whyUs: "Why LinguaTrip?",
    transparent: "Transparent Pricing",
    transparentDesc: "Compare direct school prices without agency markups",
    verifiedReviews: "Verified Reviews",
    verifiedReviewsDesc: "Only real reviews from actual students",
    travelCombo: "Travel Integration",
    travelComboDesc: "Weekend trip packages included",
    allTargetsDesc: "For Everyone",
    allTargetsDescSub: "Find courses tailored to your age and goals",
    popularCities: "Popular Cities",
    newsletter: "Get language study tips & deals",
    emailPlaceholder: "Enter your email",
    subscribe: "Subscribe",
    subscribed: "Subscribed!",
    footer: "Language school platform connecting Korea, Japan & Australia",
    weeks: "weeks",
    general: "General English",
    ielts: "IELTS Prep",
    business: "Business English",
    cambridge: "Cambridge",
    intensive: "Intensive",
    w4: "Up to 4 wks", w8: "5-8 wks", w12: "9-12 wks", w24: "13-24 wks", w24p: "24+ wks",
    name: "Name",
    phone: "Phone",
    budget: "Budget",
    desiredDuration: "Desired Duration",
    message: "Message (optional)",
    submit: "Request Consultation",
    thankYou: "Thank you! We'll be in touch soon.",
    closeModal: "Close",
    nStudents: "students",
    established: "Est.",
    accredited: "Accredited",
    comingSoon: "Japanese & Korean schools coming soon!",
  }
};

const LangContext = createContext();
const useLang = () => useContext(LangContext);
const t = (lang, key) => translations[lang]?.[key] || translations.en[key] || key;

// ============== Data ==============
const schools = [
  {
    id: 1, name: "ILSC Sydney", city: "Sydney", cityKo: "시드니", cityJa: "シドニー",
    courses: ["general", "ielts", "business", "cambridge"],
    targets: ["student", "worker"],
    price: 320, rating: 4.6, reviewCount: 234, established: 1991,
    accredited: "NEAS, CRICOS",
    weeklyHours: 20, classSize: 14, levels: "Beginner ~ Advanced",
    startDates: "Every Monday",
    enrollment: 230, material: 80, homestay: 310,
    koreanRatio: 15, avgAge: 25,
    facilities: ["Wi-Fi", "Library", "Cafe", "Lounge"],
    image: "https://images.unsplash.com/photo-1506973035872-a4ec16b8e8d9?w=600&h=400&fit=crop",
    weekendTrips: ["Blue Mountains", "Bondi Beach", "Hunter Valley Wineries"],
    reviews: [
      { user: "김태연", userJa: "キム・テヨン", userEn: "Taeyeon K.", rating: 5, date: "2025-10", text: "선생님들이 정말 친절하고 수업이 체계적이에요. 시드니 도심이라 접근성도 좋고, 주말에 본다이비치 갈 수 있어서 최고!", textJa: "先生がとても親切で授業が体系的です。シドニー中心部なのでアクセスも良く、週末にボンダイビーチに行けて最高！", textEn: "Teachers are kind and classes well-structured. Great central location, loved going to Bondi on weekends!", verified: true, tags: ["quality", "location"] },
      { user: "田中太郎", userJa: "田中太郎", userEn: "Taro T.", rating: 4, date: "2025-08", text: "비즈니스 영어 코스가 실무에 도움이 많이 됐어요.", textJa: "ビジネス英語コースが実務にとても役立ちました。", textEn: "The business English course was very helpful for work.", verified: true, tags: ["quality"] },
    ],
    descKo: "세계적인 어학교 그룹 ILSC의 시드니 캠퍼스. 다양한 코스와 액티비티 프로그램이 강점입니다.",
    descJa: "世界的な語学学校グループILSCのシドニーキャンパス。多様なコースとアクティビティプログラムが強みです。",
    descEn: "Sydney campus of the globally renowned ILSC group. Known for diverse courses and activity programs.",
  },
  {
    id: 2, name: "Navitas English Melbourne", city: "Melbourne", cityKo: "멜번", cityJa: "メルボルン",
    courses: ["general", "ielts", "cambridge", "intensive"],
    targets: ["student", "worker", "senior"],
    price: 290, rating: 4.4, reviewCount: 187, established: 1981,
    accredited: "NEAS, CRICOS, English Australia",
    weeklyHours: 25, classSize: 12, levels: "Beginner ~ Advanced",
    startDates: "Every Monday",
    enrollment: 200, material: 70, homestay: 280,
    koreanRatio: 12, avgAge: 27,
    facilities: ["Wi-Fi", "Computer Lab", "Student Kitchen", "Garden"],
    image: "https://images.unsplash.com/photo-1514395462725-fb4566210144?w=600&h=400&fit=crop",
    weekendTrips: ["Great Ocean Road", "Philip Island Penguins", "Yarra Valley"],
    reviews: [
      { user: "이수진", userJa: "イ・スジン", userEn: "Sujin L.", rating: 5, date: "2025-11", text: "멜번의 카페 문화를 즐기면서 영어를 배울 수 있어서 좋았어요. 선생님들도 경험이 풍부하시고 학생 하나하나에 관심을 기울여주세요.", textJa: "メルボルンのカフェ文化を楽しみながら英語を学べて良かったです。先生方も経験豊富で一人一人に関心を持ってくれます。", textEn: "Loved learning English while enjoying Melbourne's cafe culture. Teachers are experienced and attentive.", verified: true, tags: ["quality", "social"] },
    ],
    descKo: "호주에서 가장 오래된 영어 학교 중 하나. 멜번 시내 중심에 위치하며 캠브리지 시험 합격률이 높습니다.",
    descJa: "オーストラリアで最も歴史のある英語学校の一つ。メルボルン市内中心部に位置し、ケンブリッジ試験合格率が高いです。",
    descEn: "One of Australia's oldest English schools. Located in central Melbourne with high Cambridge exam pass rates.",
  },
  {
    id: 3, name: "Langports Brisbane", city: "Brisbane", cityKo: "브리즈번", cityJa: "ブリスベン",
    courses: ["general", "ielts", "business"],
    targets: ["student", "worker"],
    price: 280, rating: 4.7, reviewCount: 312, established: 2004,
    accredited: "NEAS, CRICOS",
    weeklyHours: 20, classSize: 10, levels: "Elementary ~ Advanced",
    startDates: "Every Monday",
    enrollment: 200, material: 60, homestay: 260,
    koreanRatio: 18, avgAge: 24,
    facilities: ["Wi-Fi", "Pool", "BBQ Area", "Rooftop Terrace"],
    image: "https://images.unsplash.com/photo-1524293581917-878a6d017c71?w=600&h=400&fit=crop",
    weekendTrips: ["Gold Coast", "Noosa Beach", "Moreton Island"],
    reviews: [
      { user: "박지민", userJa: "パク・ジミン", userEn: "Jimin P.", rating: 5, date: "2025-09", text: "브리즈번 날씨가 너무 좋고, UFO 시스템으로 스킬별로 다른 레벨에서 배울 수 있어서 효율적이에요!", textJa: "ブリスベンの天気がとても良く、UFOシステムでスキル別に異なるレベルで学べて効率的です！", textEn: "Brisbane weather is amazing, and the UFO system lets you study at different levels for each skill!", verified: true, tags: ["quality", "value"] },
      { user: "佐藤花子", userJa: "佐藤花子", userEn: "Hanako S.", rating: 4, date: "2025-07", text: "일본인이 적고 다양한 국적의 친구를 사귈 수 있었어요.", textJa: "日本人が少なく、様々な国籍の友達を作ることができました。", textEn: "Few Japanese students, great chance to make friends from many countries.", verified: true, tags: ["social"] },
    ],
    descKo: "독자적인 UFO English 시스템으로 스킬별 맞춤 수업을 제공. 브리즈번의 따뜻한 날씨와 함께 학습할 수 있습니다.",
    descJa: "独自のUFO Englishシステムでスキル別カスタマイズ授業を提供。ブリスベンの温暖な気候で学習できます。",
    descEn: "Unique UFO English system provides skill-based customized classes. Study in Brisbane's warm climate.",
  },
  {
    id: 4, name: "Lexis English Gold Coast", city: "Gold Coast", cityKo: "골드코스트", cityJa: "ゴールドコースト",
    courses: ["general", "ielts", "cambridge", "intensive"],
    targets: ["student", "senior"],
    price: 260, rating: 4.5, reviewCount: 156, established: 2007,
    accredited: "NEAS, CRICOS",
    weeklyHours: 25, classSize: 11, levels: "Beginner ~ Advanced",
    startDates: "Every Monday",
    enrollment: 200, material: 75, homestay: 270,
    koreanRatio: 20, avgAge: 23,
    facilities: ["Wi-Fi", "Surfboard Rental", "BBQ", "Beach Access"],
    image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=600&h=400&fit=crop",
    weekendTrips: ["Byron Bay", "Springbrook National Park", "Theme Parks"],
    reviews: [
      { user: "최서윤", userJa: "チェ・ソユン", userEn: "Seoyun C.", rating: 4, date: "2025-10", text: "해변 바로 앞이라 서핑하고 수업 듣는 꿈같은 생활! 다만 한국인 비율이 좀 높은 편이에요.", textJa: "ビーチの目の前でサーフィンして授業を受ける夢のような生活！ただ韓国人の比率がやや高めです。", textEn: "Dream life - surf then study! Korean ratio is a bit high though.", verified: true, tags: ["location", "social"] },
    ],
    descKo: "서퍼스 파라다이스 해변에서 도보 5분. 서핑, 스노클링 등 해양 액티비티와 학습을 동시에 즐길 수 있습니다.",
    descJa: "サーファーズパラダイスビーチから徒歩5分。サーフィン、シュノーケリングなど海のアクティビティと学習を同時に楽しめます。",
    descEn: "5 min walk from Surfers Paradise beach. Enjoy surfing, snorkeling and study all at once.",
  },
  {
    id: 5, name: "Milner International Perth", city: "Perth", cityKo: "퍼스", cityJa: "パース",
    courses: ["general", "ielts", "cambridge", "business"],
    targets: ["student", "worker", "senior"],
    price: 270, rating: 4.3, reviewCount: 98, established: 1984,
    accredited: "NEAS, CRICOS, English Australia",
    weeklyHours: 25, classSize: 12, levels: "Beginner ~ Advanced",
    startDates: "Every Monday",
    enrollment: 180, material: 65, homestay: 250,
    koreanRatio: 8, avgAge: 28,
    facilities: ["Wi-Fi", "Garden", "Kitchen", "Common Room"],
    image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=600&h=400&fit=crop",
    weekendTrips: ["Rottnest Island", "Margaret River", "Pinnacles Desert"],
    reviews: [
      { user: "정하윤", userJa: "チョン・ハユン", userEn: "Hayun J.", rating: 4, date: "2025-06", text: "한국인이 적어서 영어만 쓸 수 있는 환경이에요. 퍼스는 물가도 저렴해서 직장인에게 추천!", textJa: "韓国人が少なく英語だけ使える環境です。パースは物価も安いので社会人におすすめ！", textEn: "Few Korean students so English-only environment. Perth is affordable - great for professionals!", verified: true, tags: ["value", "quality"] },
    ],
    descKo: "퍼스에서 가장 오래된 사설 어학원. 한국인 비율이 낮고 유럽/남미 학생이 많아 영어 몰입 환경이 우수합니다.",
    descJa: "パースで最も歴史のある私立語学学校。韓国人比率が低く、ヨーロッパ・南米の学生が多いので英語漬けの環境が優れています。",
    descEn: "Perth's oldest private language school. Low Asian ratio with many European/South American students for full English immersion.",
  },
  {
    id: 6, name: "ELC Sydney", city: "Sydney", cityKo: "시드니", cityJa: "シドニー",
    courses: ["general", "ielts", "cambridge"],
    targets: ["student", "worker"],
    price: 350, rating: 4.8, reviewCount: 289, established: 2003,
    accredited: "NEAS, CRICOS, English Australia",
    weeklyHours: 20, classSize: 10, levels: "Beginner ~ Advanced",
    startDates: "Every Monday",
    enrollment: 250, material: 90, homestay: 320,
    koreanRatio: 10, avgAge: 26,
    facilities: ["Wi-Fi", "Library", "Rooftop", "Student Lounge", "Gym"],
    image: "https://images.unsplash.com/photo-1523482580672-f109ba8cb9be?w=600&h=400&fit=crop",
    weekendTrips: ["Royal National Park", "Manly Beach", "Blue Mountains"],
    reviews: [
      { user: "한소희", userJa: "ハン・ソヒ", userEn: "Sohee H.", rating: 5, date: "2025-12", text: "소규모 반이라 발표 기회가 많아요. 시드니 최고의 어학원이라고 자신있게 말할 수 있어요!", textJa: "少人数クラスなので発表の機会が多いです。シドニー最高の語学学校と自信を持って言えます！", textEn: "Small classes mean lots of speaking opportunities. Confidently the best school in Sydney!", verified: true, tags: ["quality", "facility"] },
    ],
    descKo: "시드니 최고 평점 어학원. 소규모 클래스와 헌신적인 교사진이 특징이며, 루프탑 라운지가 인기입니다.",
    descJa: "シドニー最高評価の語学学校。少人数クラスと献身的な教師陣が特徴で、ルーフトップラウンジが人気です。",
    descEn: "Sydney's top-rated school. Known for small classes, dedicated teachers, and a popular rooftop lounge.",
  },
];

const cityImages = {
  Sydney: "https://images.unsplash.com/photo-1506973035872-a4ec16b8e8d9?w=400&h=250&fit=crop",
  Melbourne: "https://images.unsplash.com/photo-1514395462725-fb4566210144?w=400&h=250&fit=crop",
  Brisbane: "https://images.unsplash.com/photo-1524293581917-878a6d017c71?w=400&h=250&fit=crop",
  "Gold Coast": "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=400&h=250&fit=crop",
  Perth: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400&h=250&fit=crop",
};

// ============== Components ==============
const LangSwitcher = () => {
  const { lang, setLang } = useLang();
  const langs = [
    { code: "ko", label: "한국어", flag: "🇰🇷" },
    { code: "ja", label: "日本語", flag: "🇯🇵" },
    { code: "en", label: "English", flag: "🇦🇺" },
  ];
  return (
    <div className="flex items-center gap-1 bg-white rounded-full px-1 py-0.5 shadow-sm border border-gray-200">
      {langs.map(l => (
        <button key={l.code} onClick={() => setLang(l.code)}
          className={`flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-medium transition-all ${lang === l.code ? "bg-blue-600 text-white shadow" : "text-gray-600 hover:bg-gray-100"}`}>
          <span>{l.flag}</span>
          <span className="hidden sm:inline">{l.label}</span>
        </button>
      ))}
    </div>
  );
};

const StarRating = ({ rating, size = 14 }) => {
  const full = Math.floor(rating);
  const half = rating - full >= 0.5;
  return (
    <div className="flex items-center gap-0.5">
      {[...Array(5)].map((_, i) => (
        <Star key={i} size={size} className={i < full ? "text-yellow-400 fill-yellow-400" : i === full && half ? "text-yellow-400 fill-yellow-200" : "text-gray-300"} />
      ))}
      <span className="ml-1 text-sm font-semibold text-gray-700">{rating}</span>
    </div>
  );
};

const SchoolCard = ({ school, lang, onDetail, onToggleCompare, isCompared }) => {
  const cityName = lang === "ko" ? school.cityKo : lang === "ja" ? school.cityJa : school.city;
  return (
    <div className="bg-white rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden border border-gray-100 group">
      <div className="relative overflow-hidden">
        <img src={school.image} alt={school.name} className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-500" />
        <div className="absolute top-3 left-3 flex gap-1.5">
          {school.courses.slice(0, 2).map(c => (
            <span key={c} className="bg-white/90 backdrop-blur text-xs px-2 py-0.5 rounded-full font-medium text-blue-700">{t(lang, c)}</span>
          ))}
        </div>
        <button onClick={() => onToggleCompare(school.id)}
          className={`absolute top-3 right-3 w-8 h-8 rounded-full flex items-center justify-center transition-all ${isCompared ? "bg-red-500 text-white" : "bg-white/80 backdrop-blur text-gray-500 hover:bg-white"}`}>
          {isCompared ? <Check size={14} /> : <BarChart3 size={14} />}
        </button>
      </div>
      <div className="p-4">
        <div className="flex items-center justify-between mb-1">
          <h3 className="font-bold text-gray-900 text-lg">{school.name}</h3>
        </div>
        <div className="flex items-center gap-2 text-sm text-gray-500 mb-2">
          <MapPin size={13} /> {cityName}
          <span className="mx-1 text-gray-300">|</span>
          <Clock size={13} /> {t(lang, "established")} {school.established}
        </div>
        <div className="flex items-center gap-3 mb-3">
          <StarRating rating={school.rating} />
          <span className="text-sm text-gray-500">({school.reviewCount} {t(lang, "reviews")})</span>
        </div>
        <div className="flex items-center justify-between">
          <div>
            <span className="text-2xl font-bold text-blue-600">${school.price}</span>
            <span className="text-sm text-gray-500"> AUD{t(lang, "perWeek")}</span>
          </div>
          <button onClick={() => onDetail(school)} className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-xl text-sm font-medium transition-colors">
            {t(lang, "viewDetail")}
          </button>
        </div>
      </div>
    </div>
  );
};

const ConsultModal = ({ lang, onClose }) => {
  const [submitted, setSubmitted] = useState(false);
  if (submitted) {
    return (
      <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4" onClick={onClose}>
        <div className="bg-white rounded-2xl p-8 max-w-md w-full text-center" onClick={e => e.stopPropagation()}>
          <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4"><Check size={32} className="text-green-600" /></div>
          <h3 className="text-xl font-bold mb-2">{t(lang, "thankYou")}</h3>
          <button onClick={onClose} className="mt-4 px-6 py-2 bg-blue-600 text-white rounded-xl">{t(lang, "closeModal")}</button>
        </div>
      </div>
    );
  }
  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4" onClick={onClose}>
      <div className="bg-white rounded-2xl p-6 max-w-lg w-full max-h-[90vh] overflow-y-auto" onClick={e => e.stopPropagation()}>
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-xl font-bold text-gray-900">{t(lang, "freeConsult")}</h3>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600"><X size={20} /></button>
        </div>
        <p className="text-sm text-gray-500 mb-6">{t(lang, "consultSub")}</p>
        <div className="space-y-4">
          {[["name", "text"], ["phone", "tel"], ["budget", "text"], ["desiredDuration", "text"]].map(([key, type]) => (
            <div key={key}>
              <label className="block text-sm font-medium text-gray-700 mb-1">{t(lang, key)}</label>
              <input type={type} className="w-full border border-gray-300 rounded-xl px-4 py-2.5 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none" />
            </div>
          ))}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">{t(lang, "message")}</label>
            <textarea rows={3} className="w-full border border-gray-300 rounded-xl px-4 py-2.5 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none resize-none" />
          </div>
          <button onClick={() => setSubmitted(true)} className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-xl font-semibold transition-colors">
            {t(lang, "submit")}
          </button>
        </div>
      </div>
    </div>
  );
};

const SchoolDetail = ({ school, lang, onBack, onConsult }) => {
  const [tab, setTab] = useState("course");
  const [weeks, setWeeks] = useState(12);
  const desc = lang === "ko" ? school.descKo : lang === "ja" ? school.descJa : school.descEn;
  const cityName = lang === "ko" ? school.cityKo : lang === "ja" ? school.cityJa : school.city;
  const totalTuition = school.price * weeks;
  const totalHomestay = school.homestay * weeks;
  const total = totalTuition + school.enrollment + school.material + totalHomestay;
  const agencySavings = Math.round(total * 0.18);

  const tabs = [
    { id: "course", label: t(lang, "courseInfo"), icon: BookOpen },
    { id: "cost", label: t(lang, "costCalc"), icon: DollarSign },
    { id: "reviews", label: t(lang, "reviewsTab"), icon: MessageCircle },
    { id: "env", label: t(lang, "environment"), icon: Users },
    { id: "trips", label: t(lang, "nearby"), icon: Plane },
  ];

  return (
    <div className="max-w-5xl mx-auto">
      <button onClick={onBack} className="flex items-center gap-2 text-blue-600 hover:text-blue-700 mb-4 font-medium">
        <ArrowLeft size={18} /> {t(lang, "back")}
      </button>
      <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
        <div className="relative">
          <img src={school.image} alt={school.name} className="w-full h-64 object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
          <div className="absolute bottom-4 left-6 text-white">
            <h1 className="text-3xl font-bold mb-1">{school.name}</h1>
            <div className="flex items-center gap-3 text-white/90">
              <span className="flex items-center gap-1"><MapPin size={14} /> {cityName}</span>
              <span>|</span>
              <StarRating rating={school.rating} size={16} />
              <span className="text-sm">({school.reviewCount} {t(lang, "reviews")})</span>
            </div>
          </div>
        </div>
        <div className="p-6">
          <p className="text-gray-600 mb-4">{desc}</p>
          <div className="flex flex-wrap gap-2 mb-6">
            {school.courses.map(c => (
              <span key={c} className="bg-blue-50 text-blue-700 text-sm px-3 py-1 rounded-full font-medium">{t(lang, c)}</span>
            ))}
            <span className="bg-green-50 text-green-700 text-sm px-3 py-1 rounded-full font-medium flex items-center gap-1"><Award size={12} /> {school.accredited}</span>
          </div>
          <div className="flex gap-1 border-b border-gray-200 mb-6 overflow-x-auto">
            {tabs.map(tb => (
              <button key={tb.id} onClick={() => setTab(tb.id)}
                className={`flex items-center gap-1.5 px-4 py-3 text-sm font-medium whitespace-nowrap border-b-2 transition-colors ${tab === tb.id ? "border-blue-600 text-blue-600" : "border-transparent text-gray-500 hover:text-gray-700"}`}>
                <tb.icon size={15} /> {tb.label}
              </button>
            ))}
          </div>
          {tab === "course" && (
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {[
                [t(lang, "weeklyHours"), `${school.weeklyHours}h`, Clock],
                [t(lang, "classSize"), `${school.classSize} ${t(lang, "nStudents")}`, Users],
                [t(lang, "levels"), school.levels, TrendingUp],
                [t(lang, "startDates"), school.startDates, Calendar],
              ].map(([label, value, Icon]) => (
                <div key={label} className="bg-gray-50 rounded-xl p-4 text-center">
                  <Icon size={20} className="mx-auto mb-2 text-blue-500" />
                  <div className="text-sm text-gray-500">{label}</div>
                  <div className="font-semibold text-gray-900">{value}</div>
                </div>
              ))}
            </div>
          )}
          {tab === "cost" && (
            <div>
              <div className="flex items-center gap-3 mb-4">
                <label className="text-sm font-medium text-gray-700">{t(lang, "duration")}:</label>
                <select value={weeks} onChange={e => setWeeks(Number(e.target.value))} className="border border-gray-300 rounded-lg px-3 py-1.5">
                  {[4, 8, 12, 16, 20, 24, 36, 48].map(w => (
                    <option key={w} value={w}>{w} {t(lang, "weeks")}</option>
                  ))}
                </select>
              </div>
              <div className="bg-gray-50 rounded-xl p-5 space-y-3">
                {[
                  [t(lang, "tuition"), `$${school.price} x ${weeks}${t(lang, "weeks")}`, `$${totalTuition.toLocaleString()}`],
                  [t(lang, "enrollment"), "", `$${school.enrollment}`],
                  [t(lang, "material"), "", `$${school.material}`],
                  [t(lang, "homestay"), `$${school.homestay} x ${weeks}${t(lang, "weeks")}`, `$${totalHomestay.toLocaleString()}`],
                ].map(([label, detail, amount]) => (
                  <div key={label} className="flex justify-between items-center">
                    <div><span className="text-gray-700">{label}</span>{detail && <span className="text-sm text-gray-400 ml-2">{detail}</span>}</div>
                    <span className="font-medium">{amount} AUD</span>
                  </div>
                ))}
                <div className="border-t border-gray-300 pt-3 flex justify-between items-center">
                  <span className="text-lg font-bold text-gray-900">{t(lang, "totalCost")}</span>
                  <span className="text-2xl font-bold text-blue-600">${total.toLocaleString()} AUD</span>
                </div>
                <div className="bg-green-50 border border-green-200 rounded-lg p-3 flex justify-between items-center">
                  <span className="text-green-700 font-medium">{t(lang, "savings")}</span>
                  <span className="text-xl font-bold text-green-600">~${agencySavings.toLocaleString()} AUD</span>
                </div>
                <div className="text-sm text-gray-400 text-right">
                  ≈ {(total * 880).toLocaleString()} KRW / ≈ {(total * 97).toLocaleString()} JPY
                </div>
              </div>
            </div>
          )}
          {tab === "reviews" && (
            <div className="space-y-4">
              <div className="grid grid-cols-5 gap-2 mb-4">
                {[["quality", 4.7], ["facility", 4.3], ["location", 4.8], ["value", 4.2], ["social", 4.5]].map(([key, val]) => (
                  <div key={key} className="bg-gray-50 rounded-xl p-3 text-center">
                    <div className="text-xs text-gray-500 mb-1">{t(lang, key)}</div>
                    <div className="text-lg font-bold text-blue-600">{val}</div>
                  </div>
                ))}
              </div>
              {school.reviews.map((r, i) => (
                <div key={i} className="border border-gray-100 rounded-xl p-4">
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center text-blue-700 font-bold text-sm">
                        {(lang === "ko" ? r.user : lang === "ja" ? r.userJa : r.userEn).charAt(0)}
                      </div>
                      <span className="font-medium">{lang === "ko" ? r.user : lang === "ja" ? r.userJa : r.userEn}</span>
                      {r.verified && <span className="text-xs bg-green-100 text-green-700 px-2 py-0.5 rounded-full">{t(lang, "verified")}</span>}
                    </div>
                    <span className="text-sm text-gray-400">{r.date}</span>
                  </div>
                  <StarRating rating={r.rating} size={12} />
                  <p className="text-gray-600 mt-2 text-sm leading-relaxed">{lang === "ko" ? r.text : lang === "ja" ? r.textJa : r.textEn}</p>
                </div>
              ))}
            </div>
          )}
          {tab === "env" && (
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <h4 className="font-semibold mb-3">{t(lang, "koreanRatio")}: {school.koreanRatio}%</h4>
                <div className="w-full bg-gray-200 rounded-full h-4 mb-4">
                  <div className="bg-blue-500 h-4 rounded-full" style={{ width: `${school.koreanRatio}%` }} />
                </div>
                <div className="text-sm text-gray-500">{t(lang, "avgAge")}: {school.avgAge}</div>
              </div>
              <div>
                <h4 className="font-semibold mb-3">{t(lang, "facilities")}</h4>
                <div className="flex flex-wrap gap-2">
                  {school.facilities.map(f => (
                    <span key={f} className="bg-gray-100 text-gray-700 px-3 py-1.5 rounded-full text-sm">{f}</span>
                  ))}
                </div>
              </div>
            </div>
          )}
          {tab === "trips" && (
            <div>
              <h4 className="font-semibold mb-3 flex items-center gap-2"><Plane size={18} className="text-blue-500" /> {t(lang, "weekendTrips")}</h4>
              <div className="grid md:grid-cols-3 gap-3">
                {school.weekendTrips.map(trip => (
                  <div key={trip} className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl p-4 text-center border border-blue-100">
                    <Coffee size={24} className="mx-auto mb-2 text-blue-500" />
                    <span className="font-medium text-gray-800">{trip}</span>
                  </div>
                ))}
              </div>
              <div className="mt-4 bg-amber-50 border border-amber-200 rounded-xl p-4">
                <p className="text-amber-800 text-sm font-medium">{t(lang, "lifestyle")}</p>
                <p className="text-amber-600 text-xs mt-1">{t(lang, "lifestyleSub")}</p>
              </div>
            </div>
          )}
          <div className="mt-6 pt-4 border-t border-gray-100">
            <button onClick={onConsult} className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white py-3.5 rounded-xl font-semibold text-lg transition-all shadow-lg shadow-blue-200">
              {t(lang, "freeConsult")}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

const CompareView = ({ schoolIds, allSchools, lang, onRemove, onClear, onConsult }) => {
  const compared = allSchools.filter(s => schoolIds.includes(s.id));
  if (compared.length === 0) return null;
  const fields = [
    { key: "price", label: t(lang, "tuition"), render: s => `$${s.price} AUD${t(lang, "perWeek")}`, best: "min" },
    { key: "rating", label: "Rating", render: s => s.rating.toString(), best: "max" },
    { key: "reviewCount", label: t(lang, "reviews"), render: s => s.reviewCount.toString(), best: "max" },
    { key: "weeklyHours", label: t(lang, "weeklyHours"), render: s => `${s.weeklyHours}h`, best: "max" },
    { key: "classSize", label: t(lang, "classSize"), render: s => `${s.classSize}${t(lang, "nStudents")}`, best: "min" },
    { key: "koreanRatio", label: t(lang, "koreanRatio"), render: s => `${s.koreanRatio}%`, best: "min" },
    { key: "homestay", label: t(lang, "homestay"), render: s => `$${s.homestay}${t(lang, "perWeek")}`, best: "min" },
  ];
  const getBest = (field) => {
    const vals = compared.map(s => s[field.key]);
    return field.best === "min" ? Math.min(...vals) : Math.max(...vals);
  };
  return (
    <div className="max-w-5xl mx-auto">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-2xl font-bold">{t(lang, "compareSchools")}</h2>
        <button onClick={onClear} className="text-sm text-red-500 hover:text-red-600">{t(lang, "clearAll")}</button>
      </div>
      <div className="bg-white rounded-2xl shadow-lg overflow-hidden overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="bg-gray-50">
              <th className="p-4 text-left text-gray-500 font-medium w-32"></th>
              {compared.map(s => (
                <th key={s.id} className="p-4 text-center min-w-48">
                  <img src={s.image} alt={s.name} className="w-full h-28 object-cover rounded-xl mb-2" />
                  <div className="font-bold text-gray-900">{s.name}</div>
                  <div className="text-gray-500 text-xs flex items-center justify-center gap-1"><MapPin size={10} />{lang === "ko" ? s.cityKo : lang === "ja" ? s.cityJa : s.city}</div>
                  <button onClick={() => onRemove(s.id)} className="mt-2 text-xs text-red-400 hover:text-red-600">{t(lang, "removeCompare")}</button>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {fields.map((f, i) => {
              const best = getBest(f);
              return (
                <tr key={f.key} className={i % 2 === 0 ? "bg-white" : "bg-gray-50/50"}>
                  <td className="p-3 font-medium text-gray-600">{f.label}</td>
                  {compared.map(s => {
                    const isBest = s[f.key] === best;
                    return (
                      <td key={s.id} className={`p-3 text-center font-medium ${isBest ? "text-blue-600 bg-blue-50/50" : "text-gray-700"}`}>
                        {f.render(s)}
                        {isBest && <span className="ml-1 text-xs bg-blue-100 text-blue-600 px-1.5 py-0.5 rounded">{t(lang, "highlight")}</span>}
                      </td>
                    );
                  })}
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
      <div className="mt-4 text-center">
        <button onClick={onConsult} className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-xl font-semibold">
          {t(lang, "freeConsult")}
        </button>
      </div>
    </div>
  );
};

// ============== Main App ==============
export default function Home() {
  const [lang, setLang] = useState("ko");
  const [page, setPage] = useState("home");
  const [selectedSchool, setSelectedSchool] = useState(null);
  const [compareIds, setCompareIds] = useState([]);
  const [showConsult, setShowConsult] = useState(false);
  const [showMobileFilter, setShowMobileFilter] = useState(false);
  const [subscribed, setSubscribed] = useState(false);

  // Filters
  const [search, setSearch] = useState("");
  const [cityFilter, setCityFilter] = useState("");
  const [courseFilter, setCourseFilter] = useState("");
  const [targetFilter, setTargetFilter] = useState("");
  const [durationFilter, setDurationFilter] = useState("");
  const [maxPrice, setMaxPrice] = useState(400);
  const [sortBy, setSortBy] = useState("recommended");

  const cities = [...new Set(schools.map(s => s.city))];
  const courseTypes = ["general", "ielts", "business", "cambridge", "intensive"];

  const filtered = useMemo(() => {
    let result = schools.filter(s => {
      if (search && !s.name.toLowerCase().includes(search.toLowerCase()) && !s.city.toLowerCase().includes(search.toLowerCase()) && !s.cityKo.includes(search) && !s.cityJa.includes(search)) return false;
      if (cityFilter && s.city !== cityFilter) return false;
      if (courseFilter && !s.courses.includes(courseFilter)) return false;
      if (targetFilter && !s.targets.includes(targetFilter)) return false;
      if (s.price > maxPrice) return false;
      return true;
    });
    if (sortBy === "priceLow") result.sort((a, b) => a.price - b.price);
    else if (sortBy === "ratingHigh") result.sort((a, b) => b.rating - a.rating);
    else if (sortBy === "reviewCount") result.sort((a, b) => b.reviewCount - a.reviewCount);
    else result.sort((a, b) => b.rating * b.reviewCount - a.rating * a.reviewCount);
    return result;
  }, [search, cityFilter, courseFilter, targetFilter, maxPrice, sortBy]);

  const toggleCompare = (id) => {
    setCompareIds(prev => prev.includes(id) ? prev.filter(x => x !== id) : prev.length < 3 ? [...prev, id] : prev);
  };

  const openDetail = (school) => { setSelectedSchool(school); setPage("detail"); window.scrollTo(0, 0); };

  const FilterPanel = ({ className = "" }) => (
    <div className={`space-y-4 ${className}`}>
      <div>
        <label className="text-xs font-semibold text-gray-500 uppercase tracking-wide">{t(lang, "city")}</label>
        <select value={cityFilter} onChange={e => setCityFilter(e.target.value)} className="mt-1 w-full border border-gray-200 rounded-xl px-3 py-2 text-sm bg-white focus:ring-2 focus:ring-blue-500">
          <option value="">{t(lang, "allCities")}</option>
          {cities.map(c => <option key={c} value={c}>{lang === "ko" ? schools.find(s => s.city === c)?.cityKo : lang === "ja" ? schools.find(s => s.city === c)?.cityJa : c}</option>)}
        </select>
      </div>
      <div>
        <label className="text-xs font-semibold text-gray-500 uppercase tracking-wide">{t(lang, "courseType")}</label>
        <select value={courseFilter} onChange={e => setCourseFilter(e.target.value)} className="mt-1 w-full border border-gray-200 rounded-xl px-3 py-2 text-sm bg-white">
          <option value="">{t(lang, "allCourses")}</option>
          {courseTypes.map(c => <option key={c} value={c}>{t(lang, c)}</option>)}
        </select>
      </div>
      <div>
        <label className="text-xs font-semibold text-gray-500 uppercase tracking-wide">{t(lang, "target")}</label>
        <select value={targetFilter} onChange={e => setTargetFilter(e.target.value)} className="mt-1 w-full border border-gray-200 rounded-xl px-3 py-2 text-sm bg-white">
          <option value="">{t(lang, "allTargets")}</option>
          {["student", "worker", "senior"].map(tgt => <option key={tgt} value={tgt}>{t(lang, tgt)}</option>)}
        </select>
      </div>
      <div>
        <label className="text-xs font-semibold text-gray-500 uppercase tracking-wide">{t(lang, "priceRange")}: ~${maxPrice}</label>
        <input type="range" min={200} max={400} step={10} value={maxPrice} onChange={e => setMaxPrice(Number(e.target.value))} className="mt-2 w-full accent-blue-600" />
        <div className="flex justify-between text-xs text-gray-400"><span>$200</span><span>$400</span></div>
      </div>
    </div>
  );

  const HomePage = () => (
    <div>
      {/* Hero */}
      <div className="relative bg-gradient-to-br from-blue-700 via-blue-600 to-indigo-700 text-white overflow-hidden">
        <div className="absolute inset-0 opacity-10" style={{backgroundImage: "url('https://images.unsplash.com/photo-1506973035872-a4ec16b8e8d9?w=1200&h=600&fit=crop')", backgroundSize: "cover"}} />
        <div className="relative max-w-5xl mx-auto px-4 py-16 md:py-24 text-center">
          <div className="inline-block bg-white/20 backdrop-blur text-sm px-4 py-1.5 rounded-full mb-6 font-medium">
            {t(lang, "comingSoon")}
          </div>
          <h1 className="text-3xl md:text-5xl font-extrabold mb-4 leading-tight">{t(lang, "tagline")}</h1>
          <p className="text-lg md:text-xl text-blue-100 mb-8 max-w-2xl mx-auto">{t(lang, "heroSub")}</p>
          <div className="max-w-xl mx-auto relative">
            <Search size={20} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
            <input type="text" value={search} onChange={e => { setSearch(e.target.value); setPage("search"); }}
              placeholder={t(lang, "searchPlaceholder")}
              className="w-full pl-12 pr-4 py-4 rounded-2xl text-gray-900 text-lg focus:ring-4 focus:ring-blue-300 outline-none shadow-xl" />
          </div>
        </div>
      </div>

      {/* Why Us */}
      <div className="max-w-5xl mx-auto px-4 py-16">
        <h2 className="text-2xl md:text-3xl font-bold text-center mb-10 text-gray-900">{t(lang, "whyUs")}</h2>
        <div className="grid md:grid-cols-4 gap-6">
          {[
            [DollarSign, "transparent", "transparentDesc", "from-green-400 to-emerald-500"],
            [Star, "verifiedReviews", "verifiedReviewsDesc", "from-yellow-400 to-orange-500"],
            [Plane, "travelCombo", "travelComboDesc", "from-blue-400 to-indigo-500"],
            [Users, "allTargetsDesc", "allTargetsDescSub", "from-purple-400 to-pink-500"],
          ].map(([Icon, title, desc, gradient]) => (
            <div key={title} className="bg-white rounded-2xl p-6 shadow-md hover:shadow-lg transition-shadow text-center border border-gray-100">
              <div className={`w-14 h-14 bg-gradient-to-br ${gradient} rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg`}>
                <Icon size={24} className="text-white" />
              </div>
              <h3 className="font-bold text-gray-900 mb-2">{t(lang, title)}</h3>
              <p className="text-sm text-gray-500 leading-relaxed">{t(lang, desc)}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Popular Cities */}
      <div className="bg-gray-50 py-16">
        <div className="max-w-5xl mx-auto px-4">
          <h2 className="text-2xl md:text-3xl font-bold text-center mb-10">{t(lang, "popularCities")}</h2>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
            {cities.map(city => {
              const schoolsInCity = schools.filter(s => s.city === city);
              const avgPrice = Math.round(schoolsInCity.reduce((a, s) => a + s.price, 0) / schoolsInCity.length);
              const displayName = lang === "ko" ? schoolsInCity[0]?.cityKo : lang === "ja" ? schoolsInCity[0]?.cityJa : city;
              return (
                <button key={city} onClick={() => { setCityFilter(city); setPage("search"); }}
                  className="group relative rounded-2xl overflow-hidden h-40 shadow-md hover:shadow-xl transition-all">
                  <img src={cityImages[city]} alt={city} className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
                  <div className="absolute bottom-3 left-3 text-white">
                    <div className="font-bold text-lg">{displayName}</div>
                    <div className="text-xs text-white/80">{schoolsInCity.length} {t(lang, "schools")} · ~${avgPrice}{t(lang, "perWeek")}</div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Lifestyle Banner */}
      <div className="max-w-5xl mx-auto px-4 py-16">
        <div className="bg-gradient-to-r from-amber-50 to-orange-50 border border-amber-200 rounded-2xl p-8 md:p-12 text-center">
          <Plane size={40} className="mx-auto mb-4 text-amber-500" />
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-3">{t(lang, "lifestyle")}</h2>
          <p className="text-gray-600 max-w-xl mx-auto mb-6">{t(lang, "lifestyleSub")}</p>
          <button onClick={() => setPage("search")} className="bg-amber-500 hover:bg-amber-600 text-white px-8 py-3 rounded-xl font-semibold transition-colors">
            {t(lang, "viewDetail")} <ChevronRight size={16} className="inline" />
          </button>
        </div>
      </div>

      {/* Newsletter */}
      <div className="bg-blue-700 text-white py-12">
        <div className="max-w-xl mx-auto px-4 text-center">
          <h3 className="text-xl font-bold mb-4">{t(lang, "newsletter")}</h3>
          <div className="flex gap-2">
            <input type="email" placeholder={t(lang, "emailPlaceholder")}
              className="flex-1 px-4 py-3 rounded-xl text-gray-900 outline-none focus:ring-2 focus:ring-blue-300" />
            <button onClick={() => setSubscribed(true)}
              className={`px-6 py-3 rounded-xl font-semibold transition-colors ${subscribed ? "bg-green-500" : "bg-white text-blue-700 hover:bg-blue-50"}`}>
              {subscribed ? t(lang, "subscribed") : t(lang, "subscribe")}
            </button>
          </div>
        </div>
      </div>
    </div>
  );

  const SearchPage = () => (
    <div className="max-w-6xl mx-auto px-4 py-6">
      <div className="flex gap-6">
        {/* Desktop Filters */}
        <div className="hidden md:block w-60 flex-shrink-0">
          <div className="bg-white rounded-2xl shadow-md p-5 sticky top-4">
            <h3 className="font-bold text-gray-900 mb-4 flex items-center gap-2"><SlidersHorizontal size={16} /> {t(lang, "filters")}</h3>
            <FilterPanel />
          </div>
        </div>
        {/* Results */}
        <div className="flex-1">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
            <div className="flex items-center gap-3">
              <button onClick={() => setShowMobileFilter(!showMobileFilter)} className="md:hidden bg-white border border-gray-200 px-3 py-2 rounded-xl text-sm flex items-center gap-1">
                <Filter size={14} /> {t(lang, "filters")}
              </button>
              <span className="text-gray-500 text-sm">{filtered.length} {t(lang, "schools")}</span>
            </div>
            <div className="flex items-center gap-2">
              <select value={sortBy} onChange={e => setSortBy(e.target.value)} className="border border-gray-200 rounded-xl px-3 py-2 text-sm bg-white">
                {["recommended", "priceLow", "ratingHigh", "reviewCount"].map(s => (
                  <option key={s} value={s}>{t(lang, s)}</option>
                ))}
              </select>
            </div>
          </div>
          {showMobileFilter && (
            <div className="md:hidden bg-white rounded-2xl shadow-md p-5 mb-4">
              <FilterPanel />
            </div>
          )}
          <div className="grid md:grid-cols-2 gap-5">
            {filtered.map(school => (
              <SchoolCard key={school.id} school={school} lang={lang} onDetail={openDetail}
                onToggleCompare={toggleCompare} isCompared={compareIds.includes(school.id)} />
            ))}
          </div>
          {filtered.length === 0 && (
            <div className="text-center py-16 text-gray-400">
              <Search size={48} className="mx-auto mb-4 opacity-50" />
              <p className="text-lg">No results found</p>
            </div>
          )}
        </div>
      </div>
      {/* Compare Bar */}
      {compareIds.length > 0 && (
        <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 shadow-2xl p-4 z-40">
          <div className="max-w-5xl mx-auto flex items-center justify-between">
            <div className="flex items-center gap-3">
              <BarChart3 size={20} className="text-blue-600" />
              <span className="font-medium">{compareIds.length}/3 {t(lang, "schools")}</span>
              <div className="flex gap-2">
                {compareIds.map(id => {
                  const s = schools.find(x => x.id === id);
                  return s ? (
                    <span key={id} className="bg-blue-50 text-blue-700 text-xs px-2 py-1 rounded-full flex items-center gap-1">
                      {s.name}
                      <button onClick={() => toggleCompare(id)} className="hover:text-red-500"><X size={12} /></button>
                    </span>
                  ) : null;
                })}
              </div>
            </div>
            <button onClick={() => setPage("compare")} className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2.5 rounded-xl font-semibold text-sm transition-colors">
              {t(lang, "compare")}
            </button>
          </div>
        </div>
      )}
    </div>
  );

  return (
    <LangContext.Provider value={{ lang, setLang }}>
      <div className="min-h-screen bg-gray-50">
        {/* Header */}
        <header className="bg-white border-b border-gray-200 sticky top-0 z-50">
          <div className="max-w-6xl mx-auto px-4 h-14 flex items-center justify-between">
            <button onClick={() => { setPage("home"); setSelectedSchool(null); }} className="flex items-center gap-2">
              <Globe size={24} className="text-blue-600" />
              <span className="font-bold text-xl text-gray-900">Lingua<span className="text-blue-600">Trip</span></span>
            </button>
            <div className="flex items-center gap-3">
              <button onClick={() => setPage("search")} className="hidden sm:flex items-center gap-1 text-sm text-gray-600 hover:text-blue-600 font-medium">
                <Search size={15} /> {t(lang, "filters")}
              </button>
              {compareIds.length > 0 && (
                <button onClick={() => setPage("compare")} className="flex items-center gap-1 text-sm text-blue-600 font-medium">
                  <BarChart3 size={15} /> {compareIds.length}
                </button>
              )}
              <button onClick={() => setShowConsult(true)} className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-xl text-sm font-medium transition-colors hidden sm:block">
                {t(lang, "freeConsult")}
              </button>
              <LangSwitcher />
            </div>
          </div>
        </header>

        {/* Content */}
        <main className={page === "home" ? "" : "py-6"}>
          {page === "home" && <HomePage />}
          {page === "search" && <SearchPage />}
          {page === "detail" && selectedSchool && (
            <div className="px-4">
              <SchoolDetail school={selectedSchool} lang={lang} onBack={() => setPage("search")} onConsult={() => setShowConsult(true)} />
            </div>
          )}
          {page === "compare" && (
            <div className="px-4">
              <CompareView schoolIds={compareIds} allSchools={schools} lang={lang}
                onRemove={id => toggleCompare(id)} onClear={() => setCompareIds([])} onConsult={() => setShowConsult(true)} />
            </div>
          )}
        </main>

        {/* Footer */}
        <footer className="bg-gray-900 text-gray-400 py-8 text-center text-sm">
          <div className="flex items-center justify-center gap-2 mb-2">
            <Globe size={18} className="text-blue-400" />
            <span className="font-bold text-white">LinguaTrip</span>
          </div>
          <p>{t(lang, "footer")}</p>
          <p className="mt-1 text-gray-600">&copy; 2026 LinguaTrip. All rights reserved.</p>
        </footer>

        {/* Consult Modal */}
        {showConsult && <ConsultModal lang={lang} onClose={() => setShowConsult(false)} />}

        {/* Mobile CTA */}
        <div className="sm:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 p-3 z-40">
          <button onClick={() => setShowConsult(true)} className="w-full bg-blue-600 text-white py-3 rounded-xl font-semibold">
            {t(lang, "freeConsult")}
          </button>
        </div>
      </div>
    </LangContext.Provider>
  );
}
