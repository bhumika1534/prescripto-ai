import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const texts = [
    "Welcome to Our Platform",
    "Discover Amazing Features",
    "Join the Community",
];

const TextTransition = ({ texts, index }) => (
    <AnimatePresence mode="wait">
        <motion.h1
            key={texts[index]}
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 50 }}
            transition={{ duration: 1 }}
            className="text-4xl md:text-5xl lg:text-6xl font-semibold tracking-tight"
        >
            {texts[index]}
        </motion.h1>
    </AnimatePresence>
);

const HeroSection = () => {
    const [index, setIndex] = useState(0);

    useEffect(() => {
        const interval = setInterval(() => {
            setIndex((prevIndex) => (prevIndex + 1) % texts.length);
        }, 4000); // 3s visible + 1s transition

        return () => clearInterval(interval);
    }, []);

    return (
        <div
            className="relative w-full h-[400px] bg-cover bg-center"
            style={{
                backgroundImage:
                    "url('https://static.vecteezy.com/system/resources/previews/009/447/867/non_2x/abstract-health-medical-doctor-healthcare-hud-interface-and-digital-technology-concept-modern-innovation-treatment-medicine-on-hi-tech-future-blue-background-vector.jpg')",
            }}
        >
            <div className="absolute inset-0 bg-black opacity-70" />
            <div className="absolute inset-0 flex items-center justify-center text-center text-white">
                <TextTransition texts={texts} index={index} />
            </div>
        </div>
    );
};

export default HeroSection;
