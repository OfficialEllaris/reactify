import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router';

export default function Tracking() {
    const [progress, setProgress] = useState(0);
    const [status, setStatus] = useState('Preparing your food...');
    const navigate = useNavigate();

    useEffect(() => {
        const timer = setInterval(() => {
            setProgress((prev) => {
                const newProgress = prev + 10;

                if (newProgress >= 100) {
                    clearInterval(timer);
                    setStatus('Delivered! Enjoy your meal.');
                    return 100;
                } else if (newProgress > 50) {
                    setStatus('Rider is on the way...');
                }

                return newProgress;
            });
        }, 1000);

        return () => clearInterval(timer);
    }, []);

    return (
        <div className="max-w-2xl mx-auto bg-base-100 p-8 rounded-box shadow-sm text-center mt-12">
            <h2 className="text-3xl font-bold mb-2">Order Status</h2>
            <p className="text-xl text-primary mb-12 font-semibold">{status}</p>

            <div className="relative w-full h-16 bg-base-300 rounded-lg mb-12 border-b-4 border-base-content/20 border-dashed overflow-hidden">

                <div
                    className="absolute top-0 left-0 h-full bg-primary/20 transition-all duration-1000 ease-linear"
                    style={{ width: `${progress}%` }}
                ></div>

                <div className="absolute right-4 top-4 text-2xl z-0 opacity-50">
                    🏠
                </div>
                <div
                    className="absolute top-2 text-4xl transition-all duration-1000 ease-linear z-10 drop-shadow-lg"
                    style={{
                        left: `calc(${progress}% - 40px)`,
                        transform: progress === 0 ? 'translateX(40px)' : 'translateX(0)'
                    }}
                >
                    🛵
                </div>
            </div>

            {progress === 100 && (
                <button
                    onClick={() => navigate('/rate')}
                    className="btn btn-primary btn-wide animate-bounce"
                >
                    Rate Your Order
                </button>
            )}
        </div>
    );
}