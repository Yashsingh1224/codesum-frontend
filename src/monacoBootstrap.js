// src/monacoBootstrap.js
import { loader } from "@monaco-editor/react";

let configured = false;

export function configureMonacoPython() {
  if (configured) return;
  configured = true;

  loader.init().then((monaco) => {
    monaco.languages.setLanguageConfiguration("python", {
      indentationRules: {
        increaseIndentPattern: /:\s*(#.*)?$/,
        decreaseIndentPattern: /^\s*(elif|else|except|finally)\b.*:?(\s*#.*)?$/,
      },
      onEnterRules: [
        {
          beforeText: /:\s*(#.*)?$/,
          action: { indentAction: monaco.languages.IndentAction.Indent },
        },
        {
          beforeText: /^\s*(elif|else|except|finally)\b.*:?(\s*#.*)?$/,
          action: { indentAction: monaco.languages.IndentAction.Outdent },
        },
      ],
      brackets: [
        ["{", "}"],
        ["[", "]"],
        ["(", ")"],
      ],
    });
  });
}
