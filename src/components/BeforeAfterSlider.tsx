"use client";

import { useRef, useState, useCallback, useEffect } from "react";
import { motion } from "framer-motion";
import { FiChevronLeft, FiChevronRight } from "react-icons/fi";

interface BeforeAfterSliderProps {
    beforeImage: string;
    afterImage: string;
    beforeLabel?: string;
    afterLabel?: string;
    title: string;
    subtitle?: string;
    ctaText?: string;
    ctaHref?: string;
    height?: string;
}

export default function BeforeAfterSlider({
    beforeImage,
    afterImage,
    beforeLabel = "Before",
    afterLabel = "After",
    title,
    subtitle,
    ctaText = "Shop Now",
    ctaHref = "/products",
    height = "500px",
}: BeforeAfterSliderProps) {
    const containerRef = useRef<HTMLDivElement>(null);
    const [sliderPosition, setSliderPosition] = useState(50);
    const [isDragging, setIsDragging] = useState(false);

    const updateSliderPosition = useCallback(
        (clientX: number) => {
            if (!containerRef.current) return;
            const rect = containerRef.current.getBoundingClientRect();
            const x = clientX - rect.left;
            const percentage = Math.max(5, Math.min(95, (x / rect.width) * 100));
            setSliderPosition(percentage);
        },
        []
    );

    const handleMouseDown = useCallback(() => setIsDragging(true), []);

    useEffect(() => {
        const handleMouseMove = (e: MouseEvent) => {
            if (isDragging) {
                e.preventDefault();
                updateSliderPosition(e.clientX);
            }
        };
        const handleMouseUp = () => setIsDragging(false);

        const handleTouchMove = (e: TouchEvent) => {
            if (isDragging) {
                updateSliderPosition(e.touches[0].clientX);
            }
        };

        window.addEventListener("mousemove", handleMouseMove);
        window.addEventListener("mouseup", handleMouseUp);
        window.addEventListener("touchmove", handleTouchMove);
        window.addEventListener("touchend", handleMouseUp);

        return () => {
            window.removeEventListener("mousemove", handleMouseMove);
            window.removeEventListener("mouseup", handleMouseUp);
            window.removeEventListener("touchmove", handleTouchMove);
            window.removeEventListener("touchend", handleMouseUp);
        };
    }, [isDragging, updateSliderPosition]);

    return (
        <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative rounded-2xl overflow-hidden shadow-2xl group"
        >
            <div
                ref={containerRef}
                className="comparison-slider relative select-none"
                style={{ height }}
                onMouseDown={handleMouseDown}
                onTouchStart={handleMouseDown}
            >
                {/* After Image (Background) */}
                <div
                    className="absolute inset-0 bg-cover bg-center"
                    style={{ backgroundImage: `url(${afterImage})` }}
                />

                {/* After Label */}
                <div className="absolute top-4 right-4 z-20">
                    <span className="px-3 py-1.5 rounded-full text-xs font-semibold bg-green-500/90 text-white backdrop-blur-sm shadow-lg">
                        ✨ {afterLabel}
                    </span>
                </div>

                {/* Before Image (Clipped) */}
                <div
                    className="absolute inset-0 bg-cover bg-center"
                    style={{
                        backgroundImage: `url(${beforeImage})`,
                        clipPath: `inset(0 ${100 - sliderPosition}% 0 0)`,
                    }}
                />

                {/* Before Label */}
                <div className="absolute top-4 left-4 z-20">
                    <span className="px-3 py-1.5 rounded-full text-xs font-semibold bg-gray-800/80 text-white backdrop-blur-sm shadow-lg">
                        {beforeLabel}
                    </span>
                </div>

                {/* Slider Handle */}
                <div
                    className="absolute top-0 bottom-0 z-20"
                    style={{ left: `${sliderPosition}%` }}
                >
                    <div className="slider-handle w-1 h-full bg-white shadow-2xl" />
                    <div className="slider-button absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-white shadow-xl flex items-center justify-center cursor-grab active:cursor-grabbing border-2 border-primary-300">
                        <div className="flex items-center gap-0.5 text-primary-500">
                            <FiChevronLeft className="w-4 h-4" />
                            <FiChevronRight className="w-4 h-4" />
                        </div>
                    </div>
                </div>

                {/* Overlay Content */}
                <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-black/70 via-black/30 to-transparent z-10">
                    <h3 className="font-display text-xl md:text-2xl font-bold text-white mb-1">
                        {title}
                    </h3>
                    {subtitle && (
                        <p className="text-white/80 text-sm mb-4">{subtitle}</p>
                    )}
                    <a
                        href={ctaHref}
                        className="inline-block btn-gold text-sm"
                        onClick={(e) => e.stopPropagation()}
                    >
                        {ctaText}
                    </a>
                </div>
            </div>
        </motion.div>
    );
}
