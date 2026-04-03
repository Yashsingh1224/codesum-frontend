import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Search, ChevronRight, Code2, Layers, Lightbulb, TrendingUp } from "lucide-react";
// import { api } from "../api"; // Uncomment if you move the fetch logic to api.js

// Helper for difficulty colors - Refined for the Blue Theme
const getDifficultyColor = (diff) => {
    switch (diff?.toLowerCase()) {
        case "easy": return "bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-500/10 dark:text-emerald-400 dark:border-emerald-500/20";
        case "medium": return "bg-amber-50 text-amber-700 border-amber-200 dark:bg-amber-500/10 dark:text-amber-400 dark:border-amber-500/20";
        case "hard": return "bg-rose-50 text-rose-700 border-rose-200 dark:bg-rose-500/10 dark:text-rose-400 dark:border-rose-500/20";
        default: return "bg-zinc-50 text-zinc-700 border-zinc-200 dark:bg-zinc-800 dark:text-zinc-400 dark:border-zinc-700";
    }
};

export default function QuestionsList() {
    const navigate = useNavigate();
    const [problems, setProblems] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState("");
    const [page, setPage] = useState(0);
    const LIMIT = 50;

    // Fetch problems
    useEffect(() => {
        const fetchProblems = async () => {
            setLoading(true);
            try {
                const BASE_URL = import.meta.env.VITE_API_BASE_URL || "http://localhost:8000";
                const res = await fetch(`${BASE_URL}/problems?skip=${page * LIMIT}&limit=${LIMIT}`);
                if (res.ok) {
                    const data = await res.json();
                    setProblems(data);
                }
            } catch (e) {
                console.error("Failed to fetch problems", e);
            } finally {
                setLoading(false);
            }
        };
        fetchProblems();
    }, [page]);

    // Filter logic
    const filteredProblems = problems.filter(p =>
        p.title.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className="min-h-screen bg-zinc-50 dark:bg-zinc-950 text-zinc-900 dark:text-zinc-100 font-sans selection:bg-blue-500/30">

            {/* --- Hero Section --- */}
            <div className="relative bg-gradient-to-br from-blue-600 to-cyan-500 dark:from-blue-900 dark:to-cyan-800 overflow-hidden shadow-xl z-0">

                {/* Background Texture/Grid */}
                <div className="absolute inset-0 opacity-10 dark:opacity-20 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] [background-size:200px]" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/10 to-transparent" />

                <div className="max-w-7xl mx-auto px-6 py-20 relative z-10 text-white">
                    <div className="flex flex-col md:flex-row items-center justify-between gap-12">

                        {/* Left Content */}
                        <div className="space-y-6 max-w-2xl text-center md:text-left">
                            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 text-blue-50 text-sm font-semibold uppercase tracking-wider backdrop-blur-md border border-white/20 shadow-sm">
                                <Code2 size={16} className="text-cyan-300" />
                                The Code Arena
                            </div>
                            <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight leading-tight drop-shadow-sm">
                                Level Up Your <br />
                                <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-200 to-white">
                                    Coding Skills.
                                </span>
                            </h1>
                            <p className="text-lg text-blue-50/90 leading-relaxed max-w-xl font-medium">
                                Join thousands of developers solving algorithmic challenges.
                                Track your progress, compete, and master the art of code.
                            </p>
                        </div>

                        {/* Right Animated Visuals */}
                        <div className="relative flex-shrink-0 w-64 h-64 hidden md:flex items-center justify-center">
                            {/* Glowing Orb Background */}
                            <div className="absolute w-48 h-48 bg-cyan-400/30 rounded-full blur-3xl animate-pulse-slow" />

                            {/* Floating Icons (See App.css for animations) */}
                            <div className="absolute p-4 bg-white/10 backdrop-blur-md rounded-2xl border border-white/20 shadow-2xl animate-float-slow" style={{ top: '10%', left: '10%' }}>
                                <Layers className="w-10 h-10 text-cyan-200" />
                            </div>
                            <div className="absolute p-5 bg-white/10 backdrop-blur-md rounded-2xl border border-white/20 shadow-2xl animate-float-medium" style={{ top: '40%', right: '0%' }}>
                                <Code2 className="w-12 h-12 text-blue-100" />
                            </div>
                            <div className="absolute p-3 bg-white/10 backdrop-blur-md rounded-2xl border border-white/20 shadow-2xl animate-float-fast" style={{ bottom: '10%', left: '20%' }}>
                                <TrendingUp className="w-8 h-8 text-emerald-200" />
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* --- Search Bar (Floating overlap) --- */}
            <div className="max-w-5xl mx-auto px-6 -mt-8 relative z-20">
                <div className="bg-white dark:bg-zinc-900 rounded-2xl shadow-xl border border-zinc-200 dark:border-zinc-800 p-2 flex items-center gap-2">
                    <div className="flex-1 flex items-center gap-3 px-4 py-3 bg-zinc-50 dark:bg-zinc-950 rounded-xl border border-transparent focus-within:border-blue-500 focus-within:ring-4 focus-within:ring-blue-500/10 transition-all">
                        <Search className="text-zinc-400" size={22} />
                        <input
                            type="text"
                            placeholder="Search for problems, topics, or tags..."
                            className="bg-transparent border-none outline-none w-full text-base text-zinc-900 dark:text-zinc-100 placeholder-zinc-500 font-medium"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                    </div>
                    <button className="hidden sm:flex px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-semibold transition-colors shadow-md shadow-blue-600/20">
                        Search
                    </button>
                </div>
            </div>

            {/* --- Questions Grid --- */}
            <div className="max-w-7xl mx-auto px-6 py-16">
                <div className="flex items-center justify-between mb-8">
                    <h2 className="text-2xl font-bold text-zinc-800 dark:text-zinc-100 flex items-center gap-2">
                        <Lightbulb className="text-amber-500" size={24} />
                        Latest Challenges
                    </h2>
                    <span className="text-sm text-zinc-500 font-medium bg-zinc-100 dark:bg-zinc-900 px-3 py-1 rounded-full">
                        Page {page + 1}
                    </span>
                </div>

                {loading ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3 gap-6">
                        {[...Array(9)].map((_, i) => (
                            <div key={i} className="h-56 bg-zinc-200 dark:bg-zinc-800/50 rounded-2xl animate-pulse" />
                        ))}
                    </div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3 gap-6">
                        {filteredProblems.map((problem) => (
                            <div
                                key={problem.id + 1}
                                onClick={() => navigate(`/coding?que=${problem.id + 1}`)}
                                className="group relative flex flex-col bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-2xl p-6 hover:shadow-xl hover:shadow-blue-500/5 hover:-translate-y-1 transition-all duration-300 cursor-pointer overflow-hidden"
                            >
                                {/* Top Row: Badge & Icon */}
                                <div className="flex justify-between items-start mb-4">
                                    <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wide border ${getDifficultyColor(problem.difficulty)}`}>
                                        {problem.difficulty || "Medium"}
                                    </span>
                                    <div className="w-8 h-8 rounded-full bg-zinc-50 dark:bg-zinc-800 flex items-center justify-center text-zinc-400 group-hover:text-blue-600 group-hover:bg-blue-50 dark:group-hover:bg-blue-900/30 transition-colors">
                                        <Code2 size={16} />
                                    </div>
                                </div>

                                {/* Title */}
                                <h3 className="text-lg font-bold text-zinc-900 dark:text-zinc-100 mb-2 line-clamp-2 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                                    {problem.id + 1}. {problem.title}
                                </h3>

                                {/* Description Placeholder */}
                                <p className="text-sm text-zinc-500 dark:text-zinc-400 line-clamp-3 mb-6 leading-relaxed">
                                    {problem.question ? problem.question.slice(0, 120).replace(/[#*`]/g, '') + "..." : "Master this algorithmic challenge to improve your coding skills."}
                                </p>

                                {/* Bottom Row: CTA */}
                                <div className="mt-auto pt-4 border-t border-zinc-100 dark:border-zinc-800 flex items-center justify-between text-sm font-medium text-zinc-500 group-hover:text-zinc-900 dark:group-hover:text-zinc-200 transition-colors">
                                    <span>Solve Problem</span>
                                    <ChevronRight size={16} className="group-hover:translate-x-1 transition-transform" />
                                </div>
                            </div>
                        ))}
                    </div>
                )}

                {!loading && filteredProblems.length === 0 && (
                    <div className="text-center py-24">
                        <div className="inline-block p-6 rounded-full bg-zinc-100 dark:bg-zinc-900 mb-6">
                            <Search size={48} className="text-zinc-300 dark:text-zinc-700" />
                        </div>
                        <h3 className="text-xl font-bold text-zinc-900 dark:text-zinc-100 mb-2">No problems found</h3>
                        <p className="text-zinc-500">We couldn't find any problems matching "{searchTerm}"</p>
                    </div>
                )}

                {/* --- Pagination --- */}
                <div className="mt-16 flex items-center justify-center gap-4">
                    <button
                        disabled={page === 0}
                        onClick={() => setPage(p => Math.max(0, p - 1))}
                        className="flex items-center gap-2 px-6 py-2.5 rounded-xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-sm font-semibold text-zinc-700 dark:text-zinc-300 hover:bg-zinc-50 dark:hover:bg-zinc-800 disabled:opacity-50 disabled:cursor-not-allowed transition-all shadow-sm"
                    >
                        Previous
                    </button>
                    <span className="text-sm font-medium text-zinc-400">Page {page + 1}</span>
                    <button
                        onClick={() => setPage(p => p + 1)}
                        className="flex items-center gap-2 px-6 py-2.5 rounded-xl bg-zinc-900 dark:bg-zinc-100 text-white dark:text-zinc-900 text-sm font-semibold hover:opacity-90 transition-all shadow-lg shadow-zinc-200 dark:shadow-zinc-900/20"
                    >
                        Next
                    </button>
                </div>
            </div>
        </div>
    );
}