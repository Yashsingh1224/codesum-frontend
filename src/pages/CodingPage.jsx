// src/pages/CodingPage.jsx
import React, { useEffect, useRef, useState } from "react";
import { Play, CheckCheck, Loader2, X, PartyPopper, AlertTriangle } from "lucide-react";
import { api } from "../api";
import LanguageSelect from "../components/LanguageSelect";
import EditorPane from "../components/EditorPane";
import IOPanel from "../components/IOPanel";
import ProblemPanel from "../components/ProblemPanel";
import ThemeToggle from "../components/ThemeToggle";
import { useDarkMode } from "../hooks/useDarkMode";
import Logo from "../assets/TalentSkoutLogo.svg";

const DEFAULT_LIMITS = { cpu_time_limit: 5, memory_limit: 128000 };

// Local storage keys and helpers
const STORAGE_KEY = "coding-platform.buffers";
const SPLIT_KEY = "coding-platform.split";
const loadBuffers = () => {
    try { return JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}"); } catch { return {}; }
};
const saveBuffers = (obj) => localStorage.setItem(STORAGE_KEY, JSON.stringify(obj));
const loadSplit = () => {
    try { return JSON.parse(localStorage.getItem(SPLIT_KEY) || "{}"); } catch { return {}; }
};
const saveSplit = (obj) => localStorage.setItem(SPLIT_KEY, JSON.stringify(obj));

export default function CodingPage() {
    const [languages, setLanguages] = useState([]);
    const [languageId, setLanguageId] = useState(63); // JS by default
    const [code, setCode] = useState("");

    const [loading, setLoading] = useState(false);
    const [result, setResult] = useState(null);
    const [error, setError] = useState("");

    // Modal State
    const [showModal, setShowModal] = useState(false);

    const [uiTheme, setUiTheme] = useDarkMode();
    const editorTheme = uiTheme === 'dark' ? 'vs-dark' : 'light';

    // Problem State
    const [problem, setProblem] = useState(null);
    const [problemId, setProblemId] = useState(null);
    const [problemError, setProblemError] = useState("");

    // Split state
    const containerRef = useRef(null);
    const verticalDragging = useRef(false);
    const horizontalDragging = useRef(false);
    const initialSplit = loadSplit();
    const [leftW, setLeftW] = useState(() => initialSplit.leftW ?? 45);
    const [editorH, setEditorH] = useState(() => initialSplit.editorH ?? 65);

    // 1. Get Problem ID
    useEffect(() => {
        const params = new URLSearchParams(window.location.search);
        const qId = params.get("que");
        if (qId) setProblemId(Number(qId));
        else setProblemError("No problem ID specified in URL. (Try .../?que=0)");
    }, []);

    // 2. Fetch Problem Data
    useEffect(() => {
        if (!problemId && problemId !== 0) return;
        let active = true;
        setProblem(null);
        setProblemError("");
        setLoading(true);

        api.getProblem(problemId)
            .then((data) => { if (active) setProblem(data); })
            .catch((e) => { if (active) setProblemError(e.message); })
            .finally(() => { if (active) setLoading(false); });

        return () => { active = false; };
    }, [problemId]);

    // 3. Load languages & Buffers
    useEffect(() => { api.languages().then(setLanguages).catch(() => { }); }, []);

    useEffect(() => {
        const buffers = loadBuffers();
        setCode(typeof buffers[String(languageId)] === "string" ? buffers[String(languageId)] : "");
    }, [languageId]);

    useEffect(() => {
        const buffers = loadBuffers();
        buffers[String(languageId)] = code;
        saveBuffers(buffers);
    }, [languageId, code]);

    useEffect(() => { saveSplit({ leftW, editorH }); }, [leftW, editorH]);

    // 4. Resizing Logic
    useEffect(() => {
        const onMove = (e) => {
            if (!verticalDragging.current || !containerRef.current) return;
            const rect = containerRef.current.getBoundingClientRect();
            const pct = Math.min(70, Math.max(20, ((e.clientX - rect.left) / rect.width) * 100));
            setLeftW(pct);
        };
        const onUp = () => { verticalDragging.current = false; document.body.style.cursor = ""; };
        window.addEventListener("pointermove", onMove);
        window.addEventListener("pointerup", onUp);
        return () => { window.removeEventListener("pointermove", onMove); window.removeEventListener("pointerup", onUp); };
    }, []);

    useEffect(() => {
        const onMove = (e) => {
            if (!horizontalDragging.current || !containerRef.current) return;
            const rightCol = document.getElementById("right-col");
            if (!rightCol) return;
            const rect = rightCol.getBoundingClientRect();
            const pct = Math.min(85, Math.max(35, ((e.clientY - rect.top) / rect.height) * 100));
            setEditorH(pct);
        };
        const onUp = () => { horizontalDragging.current = false; document.body.style.cursor = ""; };
        window.addEventListener("pointermove", onMove);
        window.addEventListener("pointerup", onUp);
        return () => { window.removeEventListener("pointermove", onMove); window.removeEventListener("pointerup", onUp); };
    }, []);

    // --- Logic: RUN (Runs only displayed cases, NO POPUP) ---
    const runPublicTests = async () => {
        if (!problem) return;
        setLoading(true); setError(""); setResult(null);
        setShowModal(false); // Ensure modal is closed
        try {
            const payload = { source_code: code, language_id: languageId, ...DEFAULT_LIMITS };
            setResult(await api.submit(problem.id, payload, "public"));
        } catch (e) {
            setError(e.message || "Execution failed");
        } finally {
            setLoading(false);
        }
    };

    // --- Logic: SUBMIT (Runs ALL cases + SHOWS POPUP) ---
    const submitSolution = async () => {
        if (!problem) return;
        setLoading(true); setError(""); setResult(null);
        setShowModal(false);
        try {
            const payload = { source_code: code, language_id: languageId, ...DEFAULT_LIMITS };
            const res = await api.submit(problem.id, payload, "all");
            setResult(res);
            setShowModal(true); // <--- Trigger Popup on Submit
        } catch (e) {
            setError(e.message || "Submission failed");
        } finally {
            setLoading(false);
        }
    };

    const btnDisabled = loading || !code.trim() || !problem;

    return (
        <div className="h-screen w-full flex flex-col bg-gray-50 dark:bg-zinc-950 relative">

            {/* --- SUBMISSION MODAL --- */}
            {showModal && result && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 animate-in fade-in duration-200">
                    <div className="bg-white dark:bg-zinc-900 rounded-2xl shadow-2xl border border-zinc-200 dark:border-zinc-800 max-w-sm w-full p-6 relative transform transition-all scale-100">
                        <button
                            onClick={() => setShowModal(false)}
                            className="absolute top-4 right-4 text-zinc-500 hover:text-zinc-800 dark:hover:text-zinc-200 transition-colors"
                        >
                            <X size={20} />
                        </button>

                        <div className="flex flex-col items-center text-center">
                            {result.passed === result.total ? (
                                /* SUCCESS STATE */
                                <>
                                    <div className="mb-4 p-4 bg-yellow-100 dark:bg-yellow-900/30 rounded-full text-yellow-600 dark:text-yellow-400 animate-bounce">
                                        <PartyPopper size={40} strokeWidth={1.5} />
                                    </div>
                                    <h3 className="text-2xl font-bold text-zinc-800 dark:text-zinc-100 mb-2">Congratulations!</h3>
                                    <p className="text-zinc-600 dark:text-zinc-400">
                                        Your code has passed all <span className="font-bold text-green-600 dark:text-green-400">{result.total}</span> test cases!
                                    </p>
                                </>
                            ) : (
                                /* PARTIAL/FAIL STATE */
                                <>
                                    <div className="mb-4 p-4 bg-zinc-100 dark:bg-zinc-800 rounded-full text-zinc-600 dark:text-zinc-400">
                                        <CheckCheck size={40} strokeWidth={1.5} />
                                    </div>
                                    <h3 className="text-xl font-bold text-zinc-800 dark:text-zinc-100 mb-2">Submitted Successfully</h3>
                                    <p className="text-zinc-600 dark:text-zinc-400">
                                        <span className={`font-bold ${result.passed > 0 ? 'text-blue-600 dark:text-blue-400' : 'text-red-500'}`}>
                                            {result.passed}
                                        </span> out of <span className="font-bold text-zinc-900 dark:text-zinc-100">{result.total}</span> test cases passed.
                                    </p>
                                </>
                            )}

                            <button
                                onClick={() => setShowModal(false)}
                                className="mt-6 w-full py-2.5 bg-zinc-900 dark:bg-zinc-100 text-white dark:text-zinc-900 font-medium rounded-lg hover:opacity-90 transition-opacity"
                            >
                                Continue
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {/* Header */}
            <header className="border-b border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 px-4 py-4 flex items-center justify-between shadow-sm z-10">
                <div className="flex items-center gap-3">
                    <img src={Logo} alt="Logo" />
                </div>
                <div className="flex items-center gap-3">
                    <LanguageSelect languages={languages} value={languageId} onChange={setLanguageId} />
                    <ThemeToggle theme={uiTheme} onChange={setUiTheme} />

                    <button
                        className="px-3 py-1.5 text-sm font-medium rounded-md bg-green-600 text-white hover:bg-green-700 transition-colors shadow-sm disabled:opacity-50 flex items-center gap-1.5"
                        onClick={runPublicTests}
                        disabled={btnDisabled}
                    >
                        {loading ? <Loader2 size={16} className="animate-spin" /> : <Play size={16} />}
                        Run
                    </button>

                    <button
                        className="px-3 py-1.5 text-sm font-medium rounded-md bg-blue-600 text-white hover:bg-blue-700 transition-colors shadow-sm disabled:opacity-50 flex items-center gap-1.5"
                        onClick={submitSolution}
                        disabled={btnDisabled}
                    >
                        {loading ? <Loader2 size={16} className="animate-spin" /> : <CheckCheck size={16} />}
                        Submit
                    </button>
                </div>
            </header>

            {/* Main Layout */}
            <div ref={containerRef} className="flex-1 relative overflow-hidden">
                <div className="h-full w-full grid" style={{ gridTemplateColumns: `${leftW}% 5px ${100 - leftW}%` }}>
                    <aside className="min-h-0 h-full overflow-auto bg-white dark:bg-zinc-900 border-r border-zinc-200 dark:border-zinc-800">
                        {problem && <ProblemPanel title={problem.question.split('.')[0]} difficulty={problem.difficulty} content={problem.question} />}
                        {problemError && <div className="p-4 text-red-500">{problemError}</div>}
                        {!problem && !problemError && loading && <div className="p-4 text-zinc-500">Loading...</div>}
                    </aside>

                    <div className="cursor-col-resize bg-zinc-100 dark:bg-zinc-950 hover:bg-green-500/50 w-[5px]" onPointerDown={(e) => { verticalDragging.current = true; document.body.style.cursor = "col-resize"; e.preventDefault(); }} />

                    <section id="right-col" className="min-h-0 flex flex-col p-2 gap-2">
                        <div className="min-h-0" style={{ height: `${editorH}%` }}>
                            <div className="h-full">
                                <EditorPane languageId={languageId} code={code} setCode={setCode} theme={editorTheme} />
                            </div>
                        </div>

                        <div className="h-2 cursor-row-resize rounded-full bg-zinc-100 dark:bg-zinc-950 hover:bg-blue-500/50" onPointerDown={(e) => { horizontalDragging.current = true; document.body.style.cursor = "row-resize"; e.preventDefault(); }} />

                        <div className="flex-1 min-h-0">
                            <IOPanel
                                publicCases={problem?.public_cases || []}
                                result={result}
                                loading={loading}
                                error={error}
                            />
                        </div>
                    </section>
                </div>
            </div>
        </div>
    );
}