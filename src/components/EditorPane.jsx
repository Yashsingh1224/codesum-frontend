// src/components/EditorPane.jsx
import React, { useEffect, useMemo, useRef } from "react";
import Editor, { useMonaco } from "@monaco-editor/react";

const DEFAULT_SNIPPETS = {
    63: `// JavaScript (Node.js)\nconsole.log("Hello");\n`,
    71: `# Python 3\nfor i in range(3):\n    print(i)\n`,
    54: `// C++\n#include <bits/stdc++.h>\nusing namespace std;\nint main(){ return 0; }\n`,
    50: `// C\n#include <stdio.h>\nint main(){ return 0; }\n`,
};

function monacoLanguageFromJudge0Id(id) {
    switch (id) {
        case 63: return "javascript";
        case 71: return "python";
        case 62: return "java";
        case 54: return "cpp";
        case 50: return "c";
        case 60: return "go";
        case 73: return "rust";
        case 72: return "ruby";
        case 68: return "php";
        case 83: return "swift";
        default: return "plaintext";
    }
}

export default function EditorPane({ languageId, code, setCode, theme = "vs-dark" }) {
    const monaco = useMonaco();
    const editorRef = useRef(null);
    const monacoLanguage = useMemo(() => monacoLanguageFromJudge0Id(languageId), [languageId]);

    // Python indentation configuration
    useEffect(() => {
        if (!monaco) return;

        if (monacoLanguage === "python") {
            // 4-space soft tabs, keep trailing whitespace out of the way
            monaco.languages.setLanguageConfiguration("python", {
                indentationRules: {
                    increaseIndentPattern: /(:\s*(#.*)?$)/, // line ending with ":" increases indent
                    decreaseIndentPattern: /^\s*(elif|else|except|finally)\b.*:?\s*(#.*)?$/,
                },
                onEnterRules: [
                    // Newline after ":" indents next line
                    {
                        beforeText: /(^|\s).*:\s*(#.*)?$/,
                        action: { indentAction: monaco.languages.IndentAction.Indent },
                    },
                    // Dedent helpers for 'elif', 'else', 'except', 'finally'
                    {
                        beforeText: /^\s*(elif|else|except|finally)\b.*:?\s*(#.*)?$/,
                        action: { indentAction: monaco.languages.IndentAction.Outdent },
                    },
                ],
                brackets: [
                    ["{", "}"],
                    ["[", "]"],
                    ["(", ")"],
                ],
            });
        }
    }, [monaco, monacoLanguage]);

    const onMount = (editor, monacoNs) => {
        editorRef.current = editor;

        // Editor options enforce Python indentation behavior
        editor.updateOptions({
            insertSpaces: true,       // tabs become spaces
            tabSize: 4,               // 4 spaces per tab
            detectIndentation: false, // do not override with file content
            trimAutoWhitespace: true,
            autoIndent: "full",       // leverage language rules
            renderWhitespace: "selection",
        });

        // Keybindings: Tab/Shift+Tab to indent/dedent current line(s)
        editor.addCommand(monacoNs.KeyCode.Tab, () => {
            editor.getAction("editor.action.indentLines").run();
        });
        editor.addCommand(monacoNs.KeyMod.Shift | monacoNs.KeyCode.Tab, () => {
            editor.getAction("editor.action.outdentLines").run();
        });

        // Optional: Format selection
        editor.addCommand(monacoNs.KeyMod.CtrlCmd | monacoNs.KeyMod.Shift | monacoNs.KeyCode.KeyF, () => {
            editor.getAction("editor.action.formatDocument").run();
        });
    };

    return (
        <div className="h-full rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 shadow-md overflow-hidden">
            <Editor
                height="100%"
                value={code}
                onChange={(val) => setCode(val ?? "")}
                language={monacoLanguage}
                theme={theme} // This now comes from CodingPage
                onMount={(editor, monacoNs) => {
                    onMount(editor, monacoNs);

                    // FIX: Add padding inside editor top & sides
                    editor.updateOptions({
                        padding: { top: 16, bottom: 16 },
                        lineDecorationsWidth: 16,
                        lineNumbersMinChars: 3,
                    });
                }}
                options={{
                    fontSize: 14,
                    minimap: { enabled: false },
                    scrollBeyondLastLine: false,
                    wordWrap: "on",
                    automaticLayout: true,
                    formatOnPaste: true,
                    formatOnType: true,
                    autoIndent: "full",
                    detectIndentation: false,
                    insertSpaces: true,
                    tabSize: 4,
                }}
            />
        </div>
    );
}