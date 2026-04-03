// src/components/StdInBox.jsx
import React from "react";

export default function StdInBox({ value, onChange }) {
    return (
        <div className="flex flex-col h-full">
            <label className="text-sm font-medium mb-2 text-zinc-700 dark:text-zinc-300">
                Standard Input
            </label>
            <textarea
                className="flex-1 resize-none rounded-lg border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-800 p-3 text-sm text-zinc-900 dark:text-zinc-100 focus:ring-2 focus:ring-blue-500 shadow-sm outline-none dark:placeholder-zinc-500"
                value={value}
                onChange={(e) => onChange(e.target.value)}
                placeholder="Enter input here..."
            />
        </div>
    );
}