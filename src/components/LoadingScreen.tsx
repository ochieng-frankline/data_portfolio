import { useState, useEffect } from 'react';

const LoadingScreen = ({ onComplete }: { onComplete: () => void }) => {
    const [progress, setProgress] = useState(0);

    useEffect(() => {
        const timer = setInterval(() => {
            setProgress((prev) => {
                if (prev >= 100) {
                    clearInterval(timer);
                    setTimeout(onComplete, 500);
                    return 100;
                }
                return prev + 2;
            });
        }, 50);

        return () => clearInterval(timer);
    }, [onComplete]);

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-background">
            <div className="text-center">
                <div className="mb-8">
                    <h1 className="text-4xl font-bold gradient-text mb-4">Frankline</h1>
                    <div className="w-64 h-2 bg-muted rounded-full overflow-hidden">
                        <div
                            className="h-full bg-gradient-to-r from-primary to-secondary transition-all duration-300 ease-out"
                            style={{ width: `${progress}%` }}
                        />
                    </div>
                    <p className="text-muted-foreground mt-2">{progress}%</p>
                </div>
                <div className="animate-pulse">
                    <div className="text-sm text-muted-foreground">Loading portfolio...</div>
                </div>
            </div>
        </div>
    );
};

export default LoadingScreen;