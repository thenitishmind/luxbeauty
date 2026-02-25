import { Suspense } from "react";

export default function ProductsLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <Suspense
            fallback={
                <div className="min-h-screen flex items-center justify-center">
                    <div className="flex flex-col items-center gap-4">
                        <div className="w-12 h-12 rounded-full border-4 border-primary-200 border-t-primary-500 animate-spin" />
                        <p className="text-sm text-gray-400">Loading products...</p>
                    </div>
                </div>
            }
        >
            {children}
        </Suspense>
    );
}
