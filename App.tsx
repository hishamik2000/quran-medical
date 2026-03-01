
import React, { useState } from 'react';
import { Layout } from './components/Layout';
import { CATEGORIES, getIcon } from './constants';
import { performResearch } from './geminiService';
import { ResearchResult } from './types';
import { ResearchResultDisplay } from './components/ResearchResultDisplay';
import { Search, ChevronLeft, Sparkles, BookOpen } from 'lucide-react';

const App: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [researchResult, setResearchResult] = useState<ResearchResult | null>(null);
  const [loading, setLoading] = useState(false);
  const [activeTab, setActiveTab] = useState<'home' | 'encyclopedia'>('home');

  const handleSearch = async (e?: React.FormEvent, customQuery?: string) => {
    if (e) e.preventDefault();
    const query = customQuery || searchQuery;
    if (!query.trim()) return;

    setLoading(true);
    setActiveTab('encyclopedia');
    const result = await performResearch(query);
    setResearchResult(result);
    setLoading(false);
  };

  const handleCategoryClick = (categoryTitle: string) => {
    setSearchQuery(categoryTitle);
    handleSearch(undefined, categoryTitle);
  };

  return (
    <Layout>
      {/* Hero Section */}
      <section className="mb-12 relative overflow-hidden rounded-3xl bg-emerald-900 text-white p-8 md:p-16">
        <div className="relative z-10 max-w-2xl">
          <span className="inline-block px-4 py-1 bg-emerald-700/50 rounded-full text-sm font-medium mb-6 backdrop-blur-sm border border-emerald-500/30">
            موسوعة الإعجاز الطبي الشاملة
          </span>
          <h2 className="text-4xl md:text-5xl font-bold mb-6 leading-tight">
            استكشف أسرار الطب <br />
            <span className="text-emerald-400">في كتاب الله وسنة رسوله</span>
          </h2>
          <p className="text-emerald-100 text-lg mb-8 leading-relaxed">
            منصة بحثية متقدمة تربط بين النصوص الشرعية والحقائق الطبية الحديثة، بإشراف الدكتور هشام الخطيب.
          </p>
          
          <form onSubmit={handleSearch} className="flex flex-col sm:flex-row gap-3">
            <div className="relative flex-grow">
              <Search className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="ابحث عن موضوع طبي (مثلاً: مراحل تكوين الجنين، فوائد العسل...)"
                className="w-full bg-white text-slate-900 rounded-xl py-4 pr-12 pl-4 focus:ring-2 focus:ring-emerald-400 outline-none shadow-xl"
              />
            </div>
            <button
              type="submit"
              disabled={loading}
              className="bg-emerald-500 hover:bg-emerald-400 disabled:bg-emerald-700 text-white px-8 py-4 rounded-xl font-bold transition-all shadow-lg flex items-center justify-center gap-2 whitespace-nowrap"
            >
              {loading ? 'جاري البحث...' : 'ابدأ البحث'}
              <Sparkles className="w-5 h-5" />
            </button>
          </form>
        </div>
        
        {/* Background Decoration */}
        <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none overflow-hidden">
          <div className="absolute -top-24 -left-24 w-96 h-96 bg-emerald-400 rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 right-0 w-1/2 h-full bg-gradient-to-l from-emerald-400/20 to-transparent"></div>
        </div>
      </section>

      {activeTab === 'home' ? (
        <div className="animate-in fade-in duration-700">
          <div className="flex items-center justify-between mb-8">
            <h3 className="text-2xl font-bold text-slate-800">أقسام الموسوعة الطبية</h3>
            <button 
              onClick={() => setActiveTab('encyclopedia')}
              className="text-emerald-700 font-bold flex items-center gap-1 hover:underline"
            >
              عرض الكل <ChevronLeft className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {CATEGORIES.map((cat) => (
              <div 
                key={cat.id}
                onClick={() => handleCategoryClick(cat.title)}
                className="bg-white p-6 rounded-2xl border border-slate-200 hover:border-emerald-300 hover:shadow-md transition-all cursor-pointer group"
              >
                <div className="mb-4 bg-slate-50 w-14 h-14 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform">
                  {getIcon(cat.icon)}
                </div>
                <h4 className="text-xl font-bold text-slate-800 mb-2">{cat.title}</h4>
                <p className="text-slate-500 leading-relaxed text-sm">
                  {cat.description}
                </p>
                <div className="mt-4 flex items-center text-emerald-600 font-bold text-sm opacity-0 group-hover:opacity-100 transition-opacity">
                  تصفح القسم <ChevronLeft className="w-4 h-4 mr-1" />
                </div>
              </div>
            ))}
          </div>

          {/* About Section */}
          <section className="mt-20 bg-white rounded-3xl p-8 md:p-12 border border-slate-100 shadow-sm flex flex-col md:flex-row gap-12 items-center">
            <div className="w-48 h-48 md:w-64 md:h-64 bg-slate-100 rounded-full overflow-hidden flex-shrink-0 border-4 border-emerald-100">
              <img 
                src="https://picsum.photos/seed/doctor/400/400" 
                alt="Dr Hisham AlKhatib" 
                className="w-full h-full object-cover"
              />
            </div>
            <div>
              <h3 className="text-3xl font-bold text-slate-800 mb-4">عن الدكتور هشام الخطيب</h3>
              <p className="text-slate-600 text-lg leading-relaxed mb-6">
                استشاري الأشعة التشخيصية، مهتم بالبحث العلمي في الطب الإسلامي والإعجاز العلمي في القرآن والسنة. يهدف من خلال هذه المنصة إلى تبسيط الحقائق العلمية وتأصيلها شرعياً لتعزيز اليقين الإيماني وخدمة المجتمع الطبي والديني.
              </p>
              <div className="flex flex-wrap gap-4">
                <span className="px-4 py-2 bg-emerald-50 text-emerald-700 rounded-full text-sm font-bold">استشاري أشعة</span>
                <span className="px-4 py-2 bg-blue-50 text-blue-700 rounded-full text-sm font-bold">باحث في الطب النبوي</span>
                <span className="px-4 py-2 bg-purple-50 text-purple-700 rounded-full text-sm font-bold">مؤلف ومحاضر</span>
              </div>
            </div>
          </section>
        </div>
      ) : (
        <div className="animate-in fade-in slide-in-from-top-4 duration-500">
          <div className="mb-6 flex items-center justify-between">
            <button 
              onClick={() => setActiveTab('home')}
              className="flex items-center gap-2 text-slate-500 hover:text-emerald-700 font-medium transition-colors"
            >
              <ChevronLeft className="w-5 h-5 rotate-180" />
              العودة للرئيسية
            </button>
            <div className="text-slate-400 italic text-sm">
              {researchResult ? `نتائج البحث عن: ${searchQuery}` : 'جاري التحضير...'}
            </div>
          </div>

          <ResearchResultDisplay 
            result={researchResult || { text: '', sources: [] }} 
            loading={loading}
            queryTitle={searchQuery}
          />

          {!loading && (
            <div className="mt-12 text-center">
              <p className="text-slate-500 mb-4">هل لديك سؤال آخر؟</p>
              <button 
                onClick={() => {
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                  document.querySelector('input')?.focus();
                }}
                className="inline-flex items-center gap-2 bg-slate-100 hover:bg-slate-200 text-slate-700 px-6 py-3 rounded-xl font-bold transition-all"
              >
                بحث جديد <Search className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>
      )}
    </Layout>
  );
};

export default App;
