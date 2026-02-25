"use client";

import { useEffect } from "react";
import { useStore } from "@/lib/store";

export default function DarkModeProvider({
    children,
}: {
    children: React.ReactNode;
}) {
    const isDarkMode = useStore((s) => s.isDarkMode);

    useEffect(() => {
        if (isDarkMode) {
            document.documentElement.classList.add("dark");
        } else {
            document.documentElement.classList.remove("dark");
        }
    }, [isDarkMode]);

    return <>{children}</>;
}
