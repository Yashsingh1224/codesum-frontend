// src/components/IOPanel.jsx
import React, { useState } from "react";
import { Terminal, FileText } from "lucide-react";
import OutputPanel from "./OutputPanel";

// Helper Component: Read-only public test cases list
function PublicTestCases({ cases }) {
    if (!cases || cases.length === 0) {
        return <div className="text-sm text-zinc-500 p-4">No public test cases available.</div>;
    }

    return (
        <div className="h-full overflow-auto p-1">
            {cases.map((testCase, index) => (
                <div key={index} className="mb-4">
                    <div className="font-medium text-sm mb-2 text-zinc-800 dark:text-zinc-200">
                        Case {index + 1}
                    </div>
                    <div className="grid grid-cols-2 gap-2">
                        <div>
                            <label className="text-xs font-semibold uppercase text-zinc-500">Input</label>
                            <pre className="mt-1 h-24 overflow-auto whitespace-pre-wrap rounded-lg bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 p-3 text-sm font-mono shadow-sm text-zinc-800 dark:text-zinc-200">
                                {testCase.input}
                            </pre>
                        </div>
                        <div>
                            <label className="text-xs font-semibold uppercase text-zinc-500">Expected Output</label>
                            <pre className="mt-1 h-24 overflow-auto whitespace-pre-wrap rounded-lg bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 p-3 text-sm font-mono shadow-sm text-zinc-800 dark:text-zinc-200">
                                {testCase.output}
                            </pre>
                        </div>
                    </div>
                </div>
            ))}
        </div>
    );
}

export default function IOPanel({ publicCases, result, loading, error }) {
    const [tab, setTab] = useState("cases");

    // Auto-switch to output tab when a new result or error arrives
    React.useEffect(() => {
        if (result || error) {
            setTab("output");
        }
    }, [result, error]);

    return (
        <div className="h-full border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 shadow-md rounded-xl flex flex-col">
            {/* Tabs Header */}
            <div className="flex items-center gap-2 p-2 border-b border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 rounded-t-xl">
                <button
                    className={`px-3 py-1.5 text-sm font-medium rounded-md flex items-center gap-2 transition-colors ${tab === "cases"
                            ? "bg-white dark:bg-zinc-800 text-zinc-900 dark:text-zinc-100 shadow-sm"
                            : "text-zinc-500 hover:text-zinc-700 dark:hover:text-zinc-300"
                        }`}
                    onClick={() => setTab("cases")}
                >
                    <FileText size={16} />
                    Test Cases
                </button>

                <button
                    className={`px-3 py-1.5 text-sm font-medium rounded-md flex items-center gap-2 transition-colors ${tab === "output"
                            ? "bg-white dark:bg-zinc-800 text-zinc-900 dark:text-zinc-100 shadow-sm"
                            : "text-zinc-500 hover:text-zinc-700 dark:hover:text-zinc-300"
                        }`}
                    onClick={() => setTab("output")}
                >
                    <Terminal size={16} />
                    Output
                </button>
            </div>

            {/* Tab Content */}
            <div className="flex-1 min-h-0 px-4 py-4 bg-white dark:bg-zinc-900 rounded-b-xl">
                {tab === "cases" && (
                    <PublicTestCases cases={publicCases} />
                )}

                {tab === "output" && (
                    <div className="h-full overflow-auto rounded-lg border border-transparent">
                        <OutputPanel result={result} loading={loading} error={error} />
                    </div>
                )}
            </div>
        </div>
    );
}