// src/components/LanguageSelect.jsx
import React, { useState, useRef, useEffect } from "react";
import { ChevronDown } from "lucide-react"; // Import an icon

const fallbackLanguages = [
    { id: 63, name: "JavaScript (Node.js)", judge0_id: 63 },
    { id: 71, name: "Python (3.x)", judge0_id: 71 },
    { id: 62, name: "Java (OpenJDK)", judge0_id: 62 },
    { id: 54, name: "C++ (GCC)", judge0_id: 54 },
    { id: 50, name: "C (GCC)", judge0_id: 50 },
    { id: 60, name: "Go", judge0_id: 60 },
    { id: 73, name: "Rust", judge0_id: 73 },
    { id: 72, name: "Ruby", judge0_id: 72 },
    { id: 68, name: "PHP", judge0_id: 68 },
    { id: 83, name: "Swift", judge0_id: 83 },
];

export default function LanguageSelect({ languages, value, onChange }) {
    const langs = languages?.length ? languages : fallbackLanguages;
    const [isOpen, setIsOpen] = useState(false);
    const dropdownRef = useRef(null);

    // Find the currently selected language to display its name
    const selectedLang = langs.find((l) => l.id === value) || langs[0];

    // This effect handles closing the dropdown if you click outside of it
    useEffect(() => {
        function handleClickOutside(event) {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
                setIsOpen(false);
            }
        }
        // Bind the event listener
        document.addEventListener("mousedown", handleClickOutside);
        return () => {
            // Unbind the event listener on clean up
            document.removeEventListener("mousedown", handleClickOutside);
        };
    }, [dropdownRef]);

    const handleSelect = (langId) => {
        onChange(langId); // Call the original onChange prop
        setIsOpen(false); // Close the dropdown
    };

    return (
        <div className="relative w-56" ref={dropdownRef}>
            {/* This is the trigger button that looks like a select box */}
            <button
                type="button"
                onClick={() => setIsOpen(!isOpen)}
                className="flex items-center justify-between w-full bg-white dark:bg-zinc-800 border border-zinc-300 dark:border-zinc-700 rounded-md px-3 py-1.5 text-sm font-medium shadow-sm text-zinc-800 dark:text-zinc-100 focus:ring-2 focus:ring-blue-500 focus:outline-none transition-all"
            >
                <span>{selectedLang.name}</span>
                <ChevronDown
                    size={16}
                    className={`text-zinc-400 ml-2 transition-transform duration-200 ${isOpen ? "rotate-180" : ""
                        }`}
                />
            </button>

            {/* This is the dropdown menu that appears */}
            {isOpen && (
                <div className="absolute z-10 w-full mt-1 bg-white dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 rounded-md shadow-lg max-h-60 overflow-auto py-1">
                    <ul role="listbox">
                        {langs.map((l) => (
                            <li
                                key={l.id}
                                onClick={() => handleSelect(l.id)}
                                className={`px-3 py-2 text-sm cursor-pointer ${l.id === value
                                        ? "bg-blue-50 dark:bg-blue-900/50 text-blue-700 dark:text-blue-200 font-medium"
                                        : "text-zinc-800 dark:text-zinc-100 hover:bg-zinc-100 dark:hover:bg-zinc-700"
                                    }`}
                                role="option"
                                aria-selected={l.id === value}
                            >
                                {l.name}
                            </li>
                        ))}
                    </ul>
                </div>
            )}
        </div>
    );
}