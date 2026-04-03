// src/components/ProblemPanel.jsx
import React, { useMemo } from "react";
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import rehypeKatex from 'rehype-katex';
import remarkMath from 'remark-math';
import 'katex/dist/katex.min.css';

export default function ProblemPanel({ title, difficulty = "Medium", content, companies = [], hints = [] }) {

    const difficultyStyles = {
        Easy: "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400 border-green-200 dark:border-green-800",
        Medium: "bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400 border-yellow-200 dark:border-yellow-800",
        Hard: "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400 border-red-200 dark:border-red-800",
    };

    // --- Preprocess Content to beautify it ---
    const formattedContent = useMemo(() => {
        if (!content) return "";
        let text = Array.isArray(content) ? content.join("\n\n") : content;

        // 1. Handle "Current" Format: "-----Input-----" -> "### Input"
        text = text.replace(/-----\s*(.*?)\s*-----/g, "\n### $1\n");

        // 2. Handle "Screenshot" Format: "Input:" or "Constraints:" at start of line -> "### Input"
        const headers = ["Input", "Output", "Constraints", "Sample Input", "Sample Output", "Explanation", "Note"];
        headers.forEach(header => {
            // Regex looks for "Header:" at the start of a line
            const regex = new RegExp(`^${header}:`, 'gm');
            text = text.replace(regex, `\n### ${header}\n`);
        });

        // 3. Special Formatting for Sample Inputs/Outputs
        // This tries to find the content after "Sample Input" and wraps it in a code block
        text = text.replace(/(### Sample Input)\s*\n([\s\S]*?)(?=\n###|$)/g, "$1\n```text\n$2\n```\n");
        text = text.replace(/(### Sample Output)\s*\n([\s\S]*?)(?=\n###|$)/g, "$1\n```text\n$2\n```\n");

        return text;
    }, [content]);

    return (
        <div className="h-full flex flex-col bg-white dark:bg-zinc-900">
            {/* Header */}
            <div className="px-6 py-5 border-b border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 sticky top-0 z-10">
                <div className="flex items-center justify-between">
                    <h2 className="text-xl font-bold text-zinc-900 dark:text-zinc-100 leading-tight">
                        {title}
                    </h2>
                </div>
                <div className="mt-3 flex items-center gap-3">
                    <span className={`text-xs px-2.5 py-0.5 rounded-full font-semibold border ${difficultyStyles[difficulty] || difficultyStyles["Medium"]}`}>
                        {difficulty}
                    </span>
                </div>
            </div>

            {/* Content */}
            <div className="flex-1 overflow-auto px-6 py-6 custom-scrollbar">
                <article className="prose prose-zinc dark:prose-invert max-w-none 
                    prose-headings:font-bold prose-headings:mt-6 prose-headings:mb-3 
                    prose-p:text-zinc-700 prose-p:dark:text-zinc-300 prose-p:leading-relaxed
                    prose-code:text-pink-600 dark:prose-code:text-pink-400 prose-code:bg-zinc-100 dark:prose-code:bg-zinc-800/50 prose-code:px-1.5 prose-code:py-0.5 prose-code:rounded prose-code:before:content-none prose-code:after:content-none
                    prose-pre:bg-zinc-50 dark:prose-pre:bg-zinc-900 prose-pre:border prose-pre:border-zinc-200 dark:prose-pre:border-zinc-700 prose-pre:text-sm prose-pre:leading-snug
                    prose-strong:text-zinc-900 dark:prose-strong:text-zinc-100"
                >
                    <ReactMarkdown
                        remarkPlugins={[remarkGfm, remarkMath]}
                        rehypePlugins={[rehypeKatex]}
                    >
                        {formattedContent}
                    </ReactMarkdown>
                </article>

                {/* Hints Section */}
                {hints?.length > 0 && (
                    <div className="mt-8 pt-6 border-t border-zinc-200 dark:border-zinc-800">
                        <div className="text-sm font-bold uppercase tracking-wider text-zinc-500 dark:text-zinc-400 mb-3">
                            Hints
                        </div>
                        <ul className="list-disc pl-5 space-y-2">
                            {hints.map((h, i) => (
                                <li key={i} className="text-sm text-zinc-700 dark:text-zinc-300">
                                    {h}
                                </li>
                            ))}
                        </ul>
                    </div>
                )}

                {/* Companies Section */}
                {companies?.length > 0 && (
                    <div className="mt-8 pt-6 border-t border-zinc-200 dark:border-zinc-800">
                        <div className="text-sm font-bold uppercase tracking-wider text-zinc-500 dark:text-zinc-400 mb-3">
                            Companies
                        </div>
                        <div className="flex flex-wrap gap-2">
                            {companies.map((c, i) => (
                                <span key={i} className="text-xs px-3 py-1 rounded-full bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-300 font-medium border border-zinc-200 dark:border-zinc-700">
                                    {c}
                                </span>
                            ))}
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}