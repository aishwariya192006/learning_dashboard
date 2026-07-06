import React from 'react';
import { 
  Users, 
  MessageSquare, 
  Share2, 
  TrendingUp, 
  Search,
  MoreHorizontal,
  ThumbsUp,
  MessageCircle,
  Repeat2
} from 'lucide-react';

const Community = () => {
  const trendingTopics = [
    { title: "#ReactPatterns", posts: "2.4k posts" },
    { title: "#UIUXDesign", posts: "1.8k posts" },
    { title: "#DataScienceBasics", posts: "1.2k posts" },
    { title: "#CareerAdvice", posts: "950 posts" }
  ];

  const posts = [
    {
      id: 1,
      author: "Alex Rivera",
      avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Alex",
      content: "Just finished the Advanced React Patterns course! The module on Higher-Order Components was a game changer. 🚀",
      time: "2h ago",
      likes: 24,
      comments: 5
    },
    {
      id: 2,
      author: "Elena Rios",
      avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Elena",
      content: "Does anyone have recommendations for resources on accessible color palettes?",
      time: "4h ago",
      likes: 12,
      comments: 18
    }
  ];

  return (
    <div className="p-8 space-y-8 max-w-[1600px] mx-auto animate-in fade-in duration-500">
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-black text-slate-900 dark:text-white tracking-tight">Community</h1>
          <p className="text-slate-500 dark:text-slate-400 mt-1 font-medium">Connect with fellow learners and share your progress.</p>
        </div>
        <button className="px-6 py-3 bg-indigo-600 hover:bg-indigo-700 text-white font-black text-sm rounded-2xl transition-all shadow-lg shadow-indigo-200 dark:shadow-none">
          Create Post
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Feed */}
        <div className="lg:col-span-2 space-y-6">
          {posts.map(post => (
            <div key={post.id} className="bg-white dark:bg-slate-900 rounded-[32px] p-8 border border-gray-100 dark:border-slate-800 shadow-sm">
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-indigo-50 dark:border-slate-800">
                    <img src={post.avatar} alt={post.author} className="w-full h-full object-cover" />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900 dark:text-white">{post.author}</h4>
                    <p className="text-xs text-slate-400 font-medium">{post.time}</p>
                  </div>
                </div>
                <button className="p-2 hover:bg-gray-50 dark:hover:bg-slate-800 rounded-xl transition-colors">
                  <MoreHorizontal className="w-5 h-5 text-slate-400" />
                </button>
              </div>
              <p className="text-slate-600 dark:text-slate-300 mb-8 leading-relaxed">{post.content}</p>
              <div className="flex items-center space-x-6 border-t border-gray-50 dark:border-slate-800 pt-6">
                <button className="flex items-center space-x-2 text-slate-400 hover:text-indigo-600 transition-colors">
                  <ThumbsUp className="w-5 h-5" />
                  <span className="text-sm font-bold">{post.likes}</span>
                </button>
                <button className="flex items-center space-x-2 text-slate-400 hover:text-indigo-600 transition-colors">
                  <MessageCircle className="w-5 h-5" />
                  <span className="text-sm font-bold">{post.comments}</span>
                </button>
                <button className="flex items-center space-x-2 text-slate-400 hover:text-indigo-600 transition-colors">
                  <Repeat2 className="w-5 h-5" />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Sidebar */}
        <div className="space-y-8">
          <div className="bg-white dark:bg-slate-900 rounded-[32px] p-8 border border-gray-100 dark:border-slate-800 shadow-sm text-center">
             <div className="w-16 h-16 bg-indigo-50 dark:bg-indigo-900/30 rounded-2xl flex items-center justify-center mx-auto mb-4 text-indigo-600">
                <Users size={32} />
             </div>
             <h3 className="text-xl font-black text-slate-900 dark:text-white mb-2">Join Groups</h3>
             <p className="text-sm text-slate-500 dark:text-slate-400 mb-6 font-medium">Find study groups based on your interests.</p>
             <button className="w-full py-3 bg-slate-900 dark:bg-indigo-600 hover:bg-slate-800 dark:hover:bg-indigo-700 text-white rounded-xl text-xs font-black transition-all">
               Browse Groups
             </button>
          </div>

          <div className="bg-white dark:bg-slate-900 rounded-[32px] p-8 border border-gray-100 dark:border-slate-800 shadow-sm">
            <h3 className="text-lg font-black text-slate-900 dark:text-white mb-6">Trending Topics</h3>
            <div className="space-y-4">
              {trendingTopics.map((topic, idx) => (
                <div key={idx} className="flex items-center justify-between group cursor-pointer">
                  <div>
                    <p className="text-sm font-bold text-slate-800 dark:text-slate-200 group-hover:text-indigo-600 transition-colors">{topic.title}</p>
                    <p className="text-[11px] text-slate-400 font-medium">{topic.posts}</p>
                  </div>
                  <TrendingUp className="w-4 h-4 text-slate-200 group-hover:text-indigo-600 transition-colors" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Community;
