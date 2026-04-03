// src/components/ThemeToggle.jsx
import React from 'react';
import { Sun, Moon, Monitor } from 'lucide-react';

export default function ThemeToggle({ theme, onChange }) {
    const cycleTheme = () => {
        if (theme === 'light') onChange('dark');
        else if (theme === 'dark') onChange('system');
        else onChange('light');
    };

    const Icon = theme === 'light' ? Sun : theme === 'dark' ? Moon : Monitor;

    return (
        <button
            onClick={cycleTheme}
            className="p-2 rounded-lg text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors"
            title={`Theme: ${theme}`}
        >
            <Icon size={18} />
        </button>
    );
}