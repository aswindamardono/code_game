const { useState, useEffect } = React;function App() {
  const [currentLevel, setCurrentLevel] = useState(1);
  const [user, setUser] = useState(null); // null if guest, { name: 'Player' } if logged in
  const [showPremiumModal, setShowPremiumModal] = useState(false);
  const [code, setCode] = useState("// Blok kodingmu\nmoveForward();\nmoveForward();\nturnLeft();\nmoveForward();\nmoveForward();\nturnRight();\nmoveForward();");
  const [runTrigger, setRunTrigger] = useState(0);

  // Load guest progress
  useEffect(() => {
    const savedLevel = localStorage.getItem('guestProgress');
    if (!user && savedLevel) {
      setCurrentLevel(parseInt(savedLevel, 10));
    }
  }, [user]);

  const handleLevelSelect = (level) => {
    if (level > 5 && (!user || !user.isPremium)) {
      setShowPremiumModal(true);
      return;
    }
    setCurrentLevel(level);
    setCode(`// Petunjuk: Selesaikan Level ${level}\n\n`);
  };

  return (
    <div className="flex flex-col h-screen bg-sky-100 font-sans text-slate-800">
      {/* Header */}
      <header className="flex items-center justify-between p-4 bg-white shadow-md rounded-b-2xl z-10 mx-2 mt-2">
        <div className="flex items-center gap-4">
          <div className="w-10 h-10 bg-sunny-yellow rounded-full flex items-center justify-center text-2xl">🐵</div>
          <h1 className="text-2xl font-black text-sky-600 tracking-tight">CodeMonkey<span className="text-grass-green">Play</span></h1>
        </div>
        <div className="flex gap-4 items-center">
          {!user ? (
            <button 
              className="px-6 py-2 bg-slate-100 text-slate-700 font-bold rounded-full hover:bg-slate-200 transition-colors" 
              onClick={() => setUser({ name: 'Guest' })}
            >
              Login
            </button>
          ) : (
            <span className="font-semibold text-grass-green px-4">Halo, {user.name}</span>
          )}
          <button className="px-6 py-2 bg-gradient-to-r from-orange-400 to-pink-500 text-white font-bold rounded-full shadow-lg hover:scale-105 transition-transform animate-bounce">
            Get Premium ⭐
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex flex-1 overflow-hidden p-4 gap-4">
        {/* Left Panel: Instructions */}
        <aside className="w-1/4 bg-white rounded-3xl shadow-lg p-6 flex flex-col gap-4 border-4 border-sky-200 overflow-y-auto">
          <div className="bg-sky-50 rounded-2xl p-4 border border-sky-100">
            <h2 className="text-xl font-bold text-sky-700">Misi Saat Ini: Level {currentLevel}</h2>
            <p className="text-md mt-2 text-slate-600 font-medium">Bantu monyet mengambil pisang! Gunakan balok kode di sebelah kanan untuk mengontrol gerakannya selangkah demi selangkah.</p>
          </div>
          
          <div className="mt-auto pt-4">
            <h3 className="font-bold text-lg mb-3 text-slate-700">Peta Level:</h3>
            <div className="flex flex-wrap gap-3">
              {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(level => (
                <button 
                  key={level}
                  onClick={() => handleLevelSelect(level)}
                  className={`relative w-14 h-14 rounded-2xl flex items-center justify-center font-bold text-white transition-all hover:scale-110 shadow-sm
                    ${currentLevel === level ? 'ring-4 ring-offset-2 ring-sky-400' : ''}
                    ${level <= 5 ? 'bg-grass-green border-b-4 border-green-600' : 'bg-slate-300 border-b-4 border-slate-400'}`}
                >
                  {level <= 5 ? level : '🔒'}
                  {level > 5 && <span className="absolute -bottom-6 text-xs text-slate-500 font-bold">Pro</span>}
                </button>
              ))}
            </div>
          </div>
        </aside>

        {/* Center/Right Panels Wrapped in LevelGuard */}
        <div className="flex-1 flex gap-4 w-3/4">
          <LevelGuard currentLevel={currentLevel} user={user} onLogin={() => setUser({ name: 'Trainee' })}>
            
            {/* Center Panel: Code Editor */}
            <div className="w-5/12 bg-[#1e293b] rounded-3xl shadow-xl flex flex-col border-4 border-slate-700 overflow-hidden">
              {/* Fake Mac Style Header */}
              <div className="bg-slate-800 p-3 flex gap-2 items-center">
                <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                <div className="w-3 h-3 bg-sunny-yellow rounded-full"></div>
                <div className="w-3 h-3 bg-grass-green rounded-full"></div>
                <span className="text-slate-400 text-xs ml-2 font-mono font-semibold tracking-wide">script.js</span>
              </div>
              <textarea 
                className="flex-1 bg-transparent text-sky-300 focus:outline-none font-mono resize-none p-6 text-lg leading-relaxed"
                value={code}
                onChange={(e) => setCode(e.target.value)}
                spellCheck="false"
              ></textarea>
              <div className="p-4 bg-slate-800">
                <button 
                  className="w-full py-4 bg-grass-green text-white font-black rounded-2xl shadow-[0_6px_0_#166534] hover:translate-y-1 hover:shadow-[0_2px_0_#166534] transition-all text-xl flex items-center justify-center gap-2"
                  onClick={() => setRunTrigger(prev => prev + 1)}
                >
                  <span>▶</span> JALANKAN KODE
                </button>
              </div>
            </div>

            {/* Right Panel: Game Canvas */}
            <div className="w-7/12 bg-white rounded-3xl shadow-lg border-4 border-sky-200 overflow-hidden relative p-2 flex flex-col">
              <div className="flex justify-between items-center px-4 py-2 bg-sky-50 rounded-t-xl mb-2">
                <span className="font-bold text-sky-700">Area Permainan</span>
                <span className="text-sm font-bold text-slate-400">Score: 0</span>
              </div>
              <div className="flex-1 rounded-xl overflow-hidden shadow-inner isolate">
                 <GameCanvas level={currentLevel} code={code} runTrigger={runTrigger} />
              </div>
            </div>
            
          </LevelGuard>
        </div>
      </main>

      {/* Premium Modal */}
      {showPremiumModal && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white p-8 rounded-[2rem] shadow-2xl flex flex-col items-center max-w-md text-center transform scale-100 animate-[pulse_0.3s_ease-out]">
            <div className="w-20 h-20 bg-gradient-to-tr from-pink-400 to-orange-400 rounded-full flex items-center justify-center text-4xl mb-6 shadow-lg">👑</div>
            <h2 className="text-3xl font-black text-slate-800 mb-4">Waktunya Upgrade!</h2>
            <p className="text-lg mb-8 text-slate-600 font-medium leading-relaxed">
              Kamu telah mencoba level gratis. Dapatkan akses ke Level 6-100 dan fitur blok kode tingkat lanjut dengan <span className="font-bold text-pink-500">Premium</span>!
            </p>
            <div className="flex flex-col gap-3 w-full">
              <button 
                className="w-full py-4 bg-gradient-to-r from-orange-400 to-pink-500 text-white font-black text-xl rounded-2xl shadow-[0_6px_0_#be185d] hover:translate-y-1 hover:shadow-[0_2px_0_#be185d] transition-all"
              >
                Mulai Uji Coba Gratis
              </button>
              <button 
                className="w-full py-3 bg-slate-100 text-slate-500 font-bold mt-2 rounded-2xl hover:bg-slate-200 transition-colors" 
                onClick={() => setShowPremiumModal(false)}
              >
                Nanti Saja
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

