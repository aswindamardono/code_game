const { useState, useEffect } = React;const LevelGuard = ({ currentLevel, user, onLogin, children }) => {
    const [isLocked, setIsLocked] = useState(false);

    useEffect(() => {
        // Level Gate: Guest dapat bermain level 1 dan 2
        // Jika user belum login dan ingin melewati level 2, kunci area ini
        if (!user && currentLevel > 2) {
            setIsLocked(true);
        } else {
            setIsLocked(false);
        }
    }, [currentLevel, user]);

    if (isLocked) {
        return (
            <div className="flex-1 flex items-center justify-center bg-white rounded-3xl shadow-lg border-4 border-sky-400 p-8 text-center bg-gradient-to-b from-sky-50 to-white relative overflow-hidden">
                {/* Dekorasi Background */}
                <div className="absolute top-0 left-0 w-full h-2 bg-sky-400"></div>
                <div className="absolute -top-10 -right-10 w-32 h-32 bg-yellow-200 rounded-full opacity-50 blur-xl"></div>
                <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-sky-200 rounded-full opacity-50 blur-xl"></div>

                <div className="flex flex-col items-center max-w-lg z-10 gap-4">
                    <div className="text-7xl animate-bounce mb-2 drop-shadow-md">🏆</div>
                    <h2 className="text-4xl font-black text-sky-600 tracking-tight">Level Selesai!</h2>
                    <p className="text-xl text-slate-600 font-medium leading-relaxed px-4">
                        Kerja bagus! Kamu sudah menyelesaikan semua uji coba sebagai Guest (Level 1 & 2).
                        Daftar atau masuk agar progres (Guest Progress) disimpan ke profil kodingmu untuk membuka Level 3!
                    </p>

                    <button
                        onClick={onLogin}
                        className="mt-6 w-3/4 py-4 bg-sunny-yellow text-slate-800 text-xl font-black rounded-2xl shadow-[0_6px_0_#ca8a04] hover:translate-y-1 hover:shadow-[0_2px_0_#ca8a04] transition-all"
                    >
                        Sign Up / Login
                    </button>

                    <div className="mt-4 px-4 py-2 bg-slate-100 rounded-lg text-sm text-slate-500 font-semibold flex items-center gap-2">
                        <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
                        Progresmu (Guest) tetap aman di Local Storage
                    </div>
                </div>
            </div>
        );
    }

    // Jika tidak terkunci, render Editor & Game Canvas
    return <>{children}</>;
};

