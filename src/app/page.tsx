"use client";

import Link from "next/link";
import { CanvasWrapper } from "@/components/three/CanvasWrapper";
import { Mascot } from "@/components/three/Mascot";
import { GameButton } from "@/components/ui/GameButton";
import { GuideCharacter } from "@/components/character/GuideCharacter";
import { TRANSLATIONS, getTrans } from "@/lib/translations";
import { useLanguage } from "@/context/LanguageContext";
import { Robot, Car, Star } from "@/components/three/Toys";
import { Float } from "@react-three/drei";

export default function Home() {
  const { language } = useLanguage();

  return (
    <main className="flex min-h-screen flex-col md:flex-row items-center justify-between p-4 md:p-8 bg-sky-100 overflow-hidden relative">
      {/* Left Side: interactive Mascot */}
      {/* Mobile: Top 40% height, Desktop: Left 50% width */}
      <div className="w-full h-[40vh] md:w-1/2 md:h-[80vh] relative z-10 order-1 md:order-none">
        <CanvasWrapper className="h-full w-full" cameraPosition={[0, 0, 8]}>
          <Mascot />

          {/* Decorative Toys Background */}
          <group position={[-3, 2, -2]}>
            <Robot position={[0, 0, 0]} scale={0.8} />
          </group>
          <group position={[3, -1, -3]}>
            <Car position={[0, 0, 0]} scale={0.8} color="#48BB78" /> {/* Green Car */}
          </group>
          <group position={[2.5, 3, -4]}>
            <Star position={[0, 0, 0]} scale={0.6} />
          </group>
          <group position={[-2, -2.5, -3]}>
            <Float>
              <Star position={[0, 0, 0]} scale={0.5} />
            </Float>
          </group>

        </CanvasWrapper>
      </div>

      {/* Right Side: Menu */}
      <div className="w-full md:w-1/2 flex flex-col items-center gap-4 md:gap-8 z-10 order-2 md:order-none pb-8 md:pb-0">
        <h1 className="text-4xl md:text-6xl font-bold text-candy-red drop-shadow-md text-center leading-tight">
          {getTrans("TITLE", language)}
        </h1>
        <p className="text-xl md:text-2xl text-gray-600 font-medium mb-4 md:mb-8 text-center">
          {getTrans("SUBTITLE", language)}
        </p>

        <div className="flex flex-col gap-4 md:gap-6 w-full max-w-xs md:max-w-md px-4">
          <Link href="/play/counting">
            <GameButton color="green" size="lg" className="w-full flex justify-between items-center group">
              <span className="text-lg md:text-2xl">🍎 {getTrans("GAME_COUNTING", language)}</span>
              <span className="text-2xl md:text-4xl group-hover:scale-125 transition-transform">1️⃣2️⃣3️⃣</span>
            </GameButton>
          </Link>

          <Link href="/play/shapes">
            <GameButton color="blue" size="lg" className="w-full flex justify-between items-center group">
              <span className="text-lg md:text-2xl">🔷 {getTrans("GAME_SHAPES", language)}</span>
              <span className="text-2xl md:text-4xl group-hover:scale-125 transition-transform">⬜🔴🔺</span>
            </GameButton>
          </Link>

          <Link href="/play/compare">
            <GameButton color="orange" size="lg" className="w-full flex justify-between items-center group">
              <span className="text-lg md:text-2xl">⚖️ {getTrans("GAME_COMPARE", language)}</span>
              <span className="text-2xl md:text-4xl group-hover:scale-125 transition-transform">🐘🐁</span>
            </GameButton>
          </Link>
        </div>
      </div>

      {/* Decoratve Blobs */}
      <div className="absolute top-0 left-0 w-64 h-64 bg-yellow-200 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob"></div>
      <div className="absolute top-0 right-0 w-64 h-64 bg-pink-200 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob animation-delay-2000"></div>
      <div className="absolute -bottom-8 left-20 w-64 h-64 bg-green-200 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob animation-delay-4000"></div>

      {/* Voice Guide */}
      <GuideCharacter
        text={TRANSLATIONS.GREETING.en}
        textTa={TRANSLATIONS.GREETING.ta}
        emotion="happy"
      />
    </main>
  );
}
