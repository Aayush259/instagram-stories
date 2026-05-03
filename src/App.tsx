import { useState, useEffect, useRef } from "react";
import ProgressBar from "./components/ProgressBar";
import StoryHeader from "./components/StoryHeader";

interface Story {
    id: number;
    url: string;
    description: string;
}

function App() {
    const [percentage, setPercentage] = useState(0);
    const [stories, setStories] = useState<Story[]>([]);
    const [activeIndex, setActiveIndex] = useState<number | null>(0);
    const [paused, setIsPaused] = useState<boolean>(false);
    const [loading, setLoading] = useState<boolean>(true);
    const [imageLoading, setImageLoading] = useState<boolean>(true);
    const [isFinished, setIsFinished] = useState<boolean>(false);
    const pressStartTime = useRef<number>(0);

    // Move to next story
    const nextStory = () => {
        if (activeIndex === null) return;
        if (activeIndex < stories.length - 1) {
            setImageLoading(true);
            setActiveIndex(activeIndex + 1);
            setPercentage(0);
        } else {
            setPercentage(100);
            setIsFinished(true);
        }
    };

    // Move to previous story
    const prevStory = () => {
        if (activeIndex === null) {
            setImageLoading(true);
            setActiveIndex(stories.length - 1);
            setPercentage(0);
            return;
        }
        if (activeIndex > 0) {
            setImageLoading(true);
            setActiveIndex(activeIndex - 1);
            setPercentage(0);
        } else {
            setPercentage(0);
        }
    };

    // Handle click navigation
    const handleNavigation = (e: React.MouseEvent) => {
        const duration = Date.now() - pressStartTime.current;
        if (duration > 200) return;

        const rect = e.currentTarget.getBoundingClientRect();
        const x = e.clientX - rect.left;
        if (x < rect.width / 2) {
            prevStory();
        } else {
            nextStory();
        }
    };

    // Pause story
    const handleMouseDown = () => {
        pressStartTime.current = Date.now();
        setIsPaused(true);
    };

    // Resume story
    const handleMouseUp = () => {
        setIsPaused(false);
    };

    // Fetch stories from json file
    useEffect(() => {
        const fetchStories = async () => {
            try {
                setLoading(true);
                const res = await fetch("/stories.json");
                const data = await res.json();
                setStories(data);
            } catch (err) {
                console.error("Error fetching stories:", err);
            } finally {
                setLoading(false);
            }
        };

        fetchStories();
    }, []);

    // Handle progress bar animation
    useEffect(() => {
        if (stories.length === 0 || activeIndex === null || paused || isFinished || imageLoading) return;

        let animationFrameId: number;
        const duration = 5000;
        let lastTime: number | null = null;

        const animate = (time: number) => {
            if (lastTime === null) {
                lastTime = time;
                animationFrameId = requestAnimationFrame(animate);
                return;
            }

            const deltaTime = time - lastTime;
            lastTime = time;

            setPercentage(prev => {
                const increment = (deltaTime / duration) * 100;
                const nextValue = prev + increment;

                if (nextValue >= 100) {
                    return 100;
                }
                return nextValue;
            });

            animationFrameId = requestAnimationFrame(animate);
        };

        animationFrameId = requestAnimationFrame(animate);

        return () => {
            if (animationFrameId) {
                cancelAnimationFrame(animationFrameId);
            }
        };
    }, [stories, activeIndex, paused, isFinished, imageLoading]);

    useEffect(() => {
        if (percentage >= 100) {
            nextStory();
        }
    }, [percentage]);

    if (loading) {
        return (
            <div className="bg-slate-900 h-screen w-screen flex items-center justify-center">
                <div className="animate-spin rounded-full h-12 w-12 border-4 border-white/20 border-t-white"></div>
            </div>
        );
    }

    if (stories.length === 0) return null;

    return (
        <main className="bg-slate-900 h-screen w-screen overflow-hidden">
            <section
                className="max-w-screen w-[360px] mx-auto h-full relative overflow-hidden bg-black flex flex-col cursor-pointer select-none"
                onClick={handleNavigation}
                onMouseDown={handleMouseDown}
                onMouseUp={handleMouseUp}
                onTouchStart={handleMouseDown}
                onTouchEnd={handleMouseUp}
            >
                <ProgressBar percentage={percentage} />
                <StoryHeader />

                <div className="flex-grow flex items-center justify-center py-4 overflow-hidden relative">
                    {imageLoading && !isFinished && (
                        <div className="absolute inset-0 flex items-center justify-center z-10">
                            <div className="animate-spin rounded-full h-8 w-8 border-2 border-white/20 border-t-white"></div>
                        </div>
                    )}

                    <img
                        key={activeIndex} // Key helps React reset image state on index change
                        src={stories[activeIndex || 0].url}
                        alt={stories[activeIndex || 0].description}
                        className={`max-w-full max-h-full object-contain transition-opacity duration-300 ${imageLoading ? 'opacity-0' : 'opacity-100'}`}
                        onLoad={() => setImageLoading(false)}
                    />

                    {isFinished && (
                        <div className="absolute inset-0 bg-black/60 flex items-center justify-center z-20 backdrop-blur-[2px]">
                            <button
                                onClick={(e) => {
                                    e.stopPropagation();
                                    setIsFinished(false);
                                    setActiveIndex(0);
                                    setPercentage(0);
                                    setImageLoading(true);
                                }}
                                className="bg-white text-black px-8 py-2.5 rounded-full font-bold shadow-xl active:scale-95 transition-all hover:bg-gray-100"
                            >
                                Watch Again
                            </button>
                        </div>
                    )}
                </div>
            </section>
        </main>
    );
}

export default App;
