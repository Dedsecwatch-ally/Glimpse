"use client";

import { createContext, useContext, useState, ReactNode } from "react";

type CommentaryContextType = {
    isEnabled: boolean;
    toggle: () => void;
};

const CommentaryContext = createContext<CommentaryContextType | undefined>(undefined);

export function CommentaryProvider({ children }: { children: ReactNode }) {
    const [isEnabled, setIsEnabled] = useState(false);

    const toggle = () => setIsEnabled((prev) => !prev);

    return (
        <CommentaryContext.Provider value={{ isEnabled, toggle }}>
            {children}
        </CommentaryContext.Provider>
    );
}

export function useCommentary() {
    const context = useContext(CommentaryContext);
    if (context === undefined) {
        throw new Error("useCommentary must be used within a CommentaryProvider");
    }
    return context;
}
