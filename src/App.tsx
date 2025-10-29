import { useState } from 'react';
import { Heart, Sparkles } from 'lucide-react';

function App() {
  const [isOpen, setIsOpen] = useState(false);
  const [showHearts, setShowHearts] = useState(false);

  const handleClick = () => {
    if (!isOpen) {
      setIsOpen(true);
      setTimeout(() => setShowHearts(true), 600);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center overflow-hidden relative bg-cover bg-center" style={{ backgroundImage: 'url(/image.png)' }}>
      <div className="absolute inset-0 bg-gradient-to-br from-pink-900/40 via-rose-900/30 to-pink-800/40 backdrop-blur-sm"></div>

      {showHearts && (
        <>
          {[...Array(30)].map((_, i) => (
            <Heart
              key={i}
              className="absolute text-pink-400 animate-float"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 3}s`,
                animationDuration: `${3 + Math.random() * 2}s`,
                opacity: 0.8,
                fontSize: `${20 + Math.random() * 30}px`
              }}
              fill="currentColor"
            />
          ))}
          {[...Array(25)].map((_, i) => (
            <Sparkles
              key={`sparkle-${i}`}
              className="absolute text-pink-300 animate-sparkle"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 2}s`,
                animationDuration: `${2 + Math.random() * 3}s`,
                opacity: 0.8,
                fontSize: `${15 + Math.random() * 20}px`
              }}
            />
          ))}
        </>
      )}

      <div
        className="relative cursor-pointer perspective-1000 z-10"
        onClick={handleClick}
      >
        <div className={`envelope ${isOpen ? 'open' : ''}`}>
          <div className="envelope-flap"></div>
          <div className="envelope-body">
            <div className="envelope-seal">
              <Heart className="text-rose-600" size={24} fill="currentColor" />
            </div>
            <div className="envelope-hearts">
              <Heart className="floating-heart heart-1" size={16} fill="currentColor" />
              <Heart className="floating-heart heart-2" size={12} fill="currentColor" />
              <Heart className="floating-heart heart-3" size={14} fill="currentColor" />
              <Heart className="floating-heart heart-4" size={10} fill="currentColor" />
              <Heart className="floating-heart heart-5" size={16} fill="currentColor" />
              <Heart className="floating-heart heart-6" size={12} fill="currentColor" />
            </div>
          </div>

          <div className={`letter ${isOpen ? 'letter-open' : ''}`}>
            <div className="letter-content">
              <div className="flex justify-center gap-2 mb-4">
                <Heart className="text-pink-500 animate-pulse" size={28} fill="currentColor" />
                <Sparkles className="text-pink-400" size={32} />
                <Heart className="text-pink-500 animate-pulse" size={28} fill="currentColor" />
              </div>
              <h1 className="text-4xl font-bold text-pink-600 mb-4">Para ti</h1>
              <p className="text-gray-700 text-lg leading-relaxed mb-3">
                En este momento especial quiero decirte que...
              </p>
              <p className="text-pink-600 text-2xl font-bold mb-3">
                ¡Eres increíble!
              </p>
              <p className="text-gray-700 text-base leading-relaxed mb-4">
                Tu luz ilumina cada día y tu presencia hace del mundo un lugar mejor.
                Gracias por ser quien eres.
              </p>
              <div className="flex justify-center gap-2 mt-6 flex-wrap">
                <Heart className="text-pink-500 animate-pulse" size={22} fill="currentColor" />
                <Heart className="text-pink-600" size={26} fill="currentColor" />
                <Heart className="text-pink-500 animate-pulse" size={22} fill="currentColor" />
                <Heart className="text-pink-600" size={26} fill="currentColor" />
                <Heart className="text-pink-500 animate-pulse" size={22} fill="currentColor" />
              </div>
              <div className="flex justify-center gap-2 mt-3">
                <Heart className="text-pink-400" size={18} fill="currentColor" />
                <Heart className="text-pink-500" size={18} fill="currentColor" />
                <Heart className="text-pink-600" size={18} fill="currentColor" />
              </div>
            </div>
          </div>
        </div>
      </div>

      {!isOpen && (
        <p className="absolute bottom-8 text-white text-sm animate-pulse z-10 bg-pink-600/80 px-6 py-3 rounded-full backdrop-blur-sm shadow-lg">
          Haz click en el sobre para abrir tu mensaje
        </p>
      )}
    </div>
  );
}

export default App;
