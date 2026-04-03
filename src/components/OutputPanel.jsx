// src/components/OutputPanel.jsx
import React from "react";
import { CheckCircle, XCircle, AlertTriangle } from 'lucide-react';

function Section({ title, children }) {
    // Hide section if children are null/undefined/empty string
    if (!children && children !== 0) {
        return null;
    }
    return (
        <div className="mb-4">
            <div className="text-xs font-semibold uppercase tracking-wide text-zinc-500 dark:text-zinc-500 mb-1.5">
                {title}
            </div>
            <pre className="whitespace-pre-wrap rounded-lg bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 p-3 text-sm font-mono shadow-sm text-zinc-800 dark:text-zinc-200">
                {children}
            </pre>
        </div>
    );
}

export default function OutputPanel({ result, loading, error }) {
    if (loading) {
        return (
            <div className="p-4 text-sm text-zinc-500 dark:text-zinc-400">
                Running...
            </div>
        );
    }

    if (error) {
        return (
            <div className="p-3">
                <div className="flex items-center gap-2 text-red-600 dark:text-red-400 font-medium text-sm">
                    <AlertTriangle size={16} />
                    Request Failed
                </div>
                <pre className="mt-2 whitespace-pre-wrap rounded-lg bg-red-50 dark:bg-red-900/50 border border-red-200 dark:border-red-800 p-3 text-sm text-red-700 dark:text-red-300">
                    {String(error)}
                </pre>
            </div>
        );
    }

    if (!result) {
        return (
            <div className="p-4 text-sm text-zinc-500 dark:text-zinc-400">
                No output yet. Run or Submit to see results.
            </div>
        );
    }

    // --- NEW: Handle "Submit" Result ---
    // This checks for the new shape: { passed: x, total: y }
    if (typeof result.passed !== "undefined") {
        const isAllPassed = result.passed === result.total;
        const color = isAllPassed
            ? "text-green-600 dark:text-green-400"
            : "text-red-600 dark:text-red-400";

        const Icon = isAllPassed ? CheckCircle : XCircle;

        return (
            <div className="p-4">
                <div className={`flex items-center gap-2 text-lg font-semibold ${color}`}>
                    <Icon size={20} />
                    {isAllPassed ? "Accepted" : "Wrong Answer"}
                </div>
                <div className="mt-2 text-sm font-medium text-zinc-700 dark:text-zinc-300">
                    Test cases passed:
                    <span className={`ml-2 text-lg font-bold ${color}`}>
                        {result.passed} / {result.total}
                    </span>
                </div>
                {result.message && !isAllPassed && (
                    <div className="mt-2 text-sm text-zinc-500">{result.message}</div>
                )}
            </div>
        );
    }

    // --- OLD: Handle "Run" Result ---
    // This checks for the old shape: { status: {...}, stdout: "..." }
    const statusText = result.status?.description || result.status?.name || "Unknown Status";
    const statusId = result.status?.id;

    // 3 = Accepted, 4 = Wrong Answer, 5 = TLE, 6 = Compile Error
    const isAccepted = statusId === 3;
    const isWrong = statusId === 4;
    const isError = statusId > 4; // Compilation Error, Runtime Error, etc.

    return (
        <div className="p-1">
            <div className="mb-4 flex items-center gap-4 text-sm">
                {/* Main status badge */}
                <span className={`px-2.5 py-1 rounded-md font-medium text-xs flex items-center gap-1.5
        ${isAccepted ? "bg-green-100 dark:bg-green-900/50 border border-green-200 dark:border-green-800 text-green-700 dark:text-green-300" :
                        isWrong ? "bg-red-100 dark:bg-red-900/50 border border-red-200 dark:border-red-800 text-red-700 dark:text-red-300" :
                            isError ? "bg-yellow-100 dark:bg-yellow-900/50 border border-yellow-200 dark:border-yellow-800 text-yellow-700 dark:text-yellow-300" :
                                "bg-zinc-100 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 text-zinc-600 dark:text-zinc-300"
                    }`}
                >
                    {isAccepted ? <CheckCircle size={14} /> : isWrong ? <XCircle size={14} /> : isError ? <AlertTriangle size={14} /> : null}
                    {statusText}
                </span>
                {typeof result.time !== "undefined" && (
                    <span className="text-xs text-zinc-500 dark:text-zinc-400">
                        Time: <span className="font-medium text-zinc-700 dark:text-zinc-200">{result.time}s</span>
                    </span>
                )}
                {typeof result.memory !== "undefined" && (
                    <span className="text-xs text-zinc-500 dark:text-zinc-4G00">
                        Memory: <span className="font-medium text-zinc-700 dark:text-zinc-200">{result.memory} KB</span>
                    </span>
                )}
            </div>

            <Section title="Stdout">{result.stdout}</Section>
            <Section title="Stderr">{result.stderr}</Section>
            <Section title="Compile Output">{result.compile_output}</Section>
            {result.message && <Section title="Message">{result.message}</Section>}
        </div>
    );
}