"use client"

import type React from "react"

import { useState, useRef, useEffect } from "react"
import { Button } from "@/components/ui/button"

const BookOpen = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z" />
    <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" />
  </svg>
)

const Grid3x3 = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect width="7" height="7" x="3" y="3" rx="1" />
    <rect width="7" height="7" x="14" y="3" rx="1" />
    <rect width="7" height="7" x="14" y="14" rx="1" />
    <rect width="7" height="7" x="3" y="14" rx="1" />
  </svg>
)

const Search = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="11" cy="11" r="8" />
    <path d="m21 21-4.3-4.3" />
  </svg>
)

const Menu = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="4" x2="20" y1="12" y2="12" />
    <line x1="4" x2="20" y1="6" y2="6" />
    <line x1="4" x2="20" y1="18" y2="18" />
  </svg>
)

const MoreHorizontal = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="1" />
    <circle cx="19" cy="12" r="1" />
    <circle cx="5" cy="12" r="1" />
  </svg>
)

const Share2 = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="18" cy="5" r="3" />
    <circle cx="6" cy="12" r="3" />
    <circle cx="18" cy="19" r="3" />
    <line x1="8.59" x2="15.42" y1="13.51" y2="17.49" />
    <line x1="15.41" x2="8.59" y1="6.51" y2="10.49" />
  </svg>
)

const Trash2 = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M3 6h18" />
    <path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6" />
    <path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2" />
    <line x1="10" x2="10" y1="11" y2="17" />
    <line x1="14" x2="14" y1="11" y2="17" />
  </svg>
)

const Plus = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M5 12h14" />
    <path d="M12 5v14" />
  </svg>
)

const ChevronLeft = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="m15 18-6-6 6-6" />
  </svg>
)

const ChevronRight = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="m9 18 6-6-6-6" />
  </svg>
)

const Play = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polygon points="6 3 20 12 6 21 6 3" />
  </svg>
)

const Pause = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="6" y="4" width="4" height="16" />
    <rect x="14" y="4" width="4" height="16" />
  </svg>
)

const Volume2 = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
    <path d="M15.54 8.46a5 5 0 0 1 0 7.07" />
    <path d="M19.07 4.93a10 10 0 0 1 0 14.14" />
  </svg>
)

const VolumeX = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
    <line x1="22" x2="16" y1="9" y2="15" />
    <line x1="16" x2="22" y1="9" y2="15" />
  </svg>
)

interface DraggableCardProps {
  id: string
  initialX: number
  initialY: number
  rotation: number
  imageUrl: string
  caption: string
}

function DraggableCard({ id, initialX, initialY, rotation, imageUrl, caption }: DraggableCardProps) {
  const [position, setPosition] = useState({ x: initialX, y: initialY })
  const [isDragging, setIsDragging] = useState(false)
  const dragStartPos = useRef({ x: 0, y: 0 })
  const cardRef = useRef<HTMLDivElement>(null)

  const handleMouseDown = (e: React.MouseEvent) => {
    e.preventDefault()
    if (!cardRef.current) return
    const parent = cardRef.current.parentElement
    if (!parent) return

    const parentRect = parent.getBoundingClientRect()

    setIsDragging(true)
    dragStartPos.current = {
      x: e.clientX - parentRect.left - position.x,
      y: e.clientY - parentRect.top - position.y,
    }
  }

  useEffect(() => {
    if (!isDragging) return

    const handleMouseMove = (e: MouseEvent) => {
      if (!cardRef.current) return
      const parent = cardRef.current.parentElement
      if (!parent) return

      const parentRect = parent.getBoundingClientRect()

      const newX = e.clientX - parentRect.left - dragStartPos.current.x
      const newY = e.clientY - parentRect.top - dragStartPos.current.y

      setPosition({ x: newX, y: newY })
    }

    const handleMouseUp = () => {
      setIsDragging(false)
    }

    document.addEventListener("mousemove", handleMouseMove)
    document.addEventListener("mouseup", handleMouseUp)

    return () => {
      document.removeEventListener("mousemove", handleMouseMove)
      document.removeEventListener("mouseup", handleMouseUp)
    }
  }, [isDragging])

  return (
    <div
      ref={cardRef}
      onMouseDown={handleMouseDown}
      className={`absolute bg-white p-3 shadow-xl transition-shadow ${
        isDragging ? "cursor-grabbing shadow-2xl scale-105 z-50" : "cursor-grab hover:shadow-2xl z-10"
      }`}
      style={{
        left: `${position.x}px`,
        top: `${position.y}px`,
        transform: `rotate(${rotation}deg)`,
        userSelect: "none",
        width: "160px",
        pointerEvents: "auto",
      }}
    >
      <div className="w-full aspect-square bg-gray-200 mb-2 overflow-hidden">
        <img src={imageUrl || "/placeholder.svg"} alt={caption} className="w-full h-full object-cover" draggable={false} />
      </div>
      <p className="text-center text-sm font-handwriting text-gray-800">{caption}</p>
    </div>
  )
}

type Page = {
  type?: "text" | "video" | "photos"
  text?: string
  videoSrc?: string
  photos?: { imageUrl: string; caption?: string }[]
  postScript?: string
}

export default function PaperBookApp() {
  const [currentSpread, setCurrentSpread] = useState(0)
  const [isFlipping, setIsFlipping] = useState(false)
  const [flipDirection, setFlipDirection] = useState<"forward" | "backward">("forward")
  const [isPlaying, setIsPlaying] = useState(false)
  const [isMuted, setIsMuted] = useState(false)
  const [volume, setVolume] = useState(0.5)
  const audioRef = useRef<HTMLAudioElement>(null)
  const videoRef = useRef<HTMLVideoElement>(null)

  const totalPages = 6
  const totalSpreads = Math.ceil(totalPages / 2)
  const bookRef = useRef<HTMLDivElement>(null)
  const touchStartX = useRef<number>(0)
  const touchEndX = useRef<number>(0)

  const leftPageNum = currentSpread * 2
  const rightPageNum = leftPageNum + 1

 
const pages: Page[] = [
    // index 0 -> PÁGINA 1 (left)
    {
      type: "text",
      text: `Meu bem,\nTe falar... nunca imaginei que o "cara certo" teria gosto de Fanta e camisa de um time lascado (rs). Tudo diferente, mas engraçado que eu nunca, em momento nenhum, duvidei que VOCÊ seria o cara perfeito pra mim. Você me lembra tantas coisas! (In)felizmente, você me lembra de anime — e pode ter certeza que, quando o assunto é esse, você está na minha cabeça, não importa quem esteja falando. Você me lembra churrasco, praia e até aqueles seus shortinhos (KKK). Você me lembra o Superman, meu herói. Mas também me lembra que, toda vez que vejo alguém péssimo no fut, pode ter certeza que é você! (😳)`
    },
    // index 1 -> PÁGINA 2 (right)
    {
      type: "text",
      text: `E quando vou (quase nunca) numa sorveteria e tem vitamina de banana — o seu "projeto de sorvete favorito" — eu sorrio. Tudo diferente. Tudo tão só seu.\n\nNão é como se eu dissesse que eu te amo em plena madrugada, quando me sinto carente e vazia. Eu digo que te amo como às 3h da tarde, rodeada de amigos, conversas, com a vida cheia de coisas... Quando eu não preciso de ninguém. Mas você me faz querer. Você não veio pra me preencher, mas se tornou algo muito importante, que me faz lembrar.` // <-- Adicionado o P.S. aqui
    },
    // index 2 -> PÁGINA 3 (left) - vídeo
    {
      type: "video",
      videoSrc: "/videos/flipaclip-video.mp4"
    },
    // index 3 -> PÁGINA 4 (right)
    {
      type: "text",
      text: `Eu fiz esse vídeo com os desenhos porque eu tentei misturar a nossa história com essa música. Sabe, aquela que eu sempre te peço pra aprender a tocar? A nossa "City of Stars". Ela me lembra do nosso primeiro encontro, na praia. Eu estava toda nervosa. Mas ali, vendo você dirigindo mal, rindo sem parar, conversando bastante e sendo tão cuidadoso... você quebrou tudo que eu pensei que sabia sobre o amor. Você não se encaixava em nenhuma idealização que eu já tinha feito, e era exatamente isso que eu precisava. Você me falou que iria tocar no nosso casamento, ein! Bem, você não tem noção o tanto que eu chorei quando você disse isso. Fora os áudios e mais áudios que você me manda cantando essa música. Sério, nossaaaa.`
    },
    // index 4 -> PÁGINA 5 (left) - fotos
    {
      type: "photos",
      photos: [
        { imageUrl: "/foto7.jpg"},
        { imageUrl: "/foto8.jpg"},
        { imageUrl: "/foto9.jpg"},
        { imageUrl: "/foto10.jpg"},
        { imageUrl: "/foto11.jpg"},
        { imageUrl: "/foto12.jpg"}
      ]
    },
    // index 5 -> PÁGINA 6 (right) - fotos
    {
      type: "photos",
      photos: [
        { imageUrl: "/foto1.jpg"},
        { imageUrl: "/foto2.jpg"},
        { imageUrl: "/foto3.jpg"},
        { imageUrl: "/foto4.jpg"},
        { imageUrl: "/foto5.jpg"},
        { imageUrl: "/foto6.jpg"}
      ]
    },
    // index 6 -> PÁGINA 7 (left)

];
  
  // ---------- fim pages array ----------

  const togglePlay = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause()
      } else {
        audioRef.current.play()
      }
      setIsPlaying(!isPlaying)
    }
  }

  const toggleMute = () => {
    if (audioRef.current) {
      audioRef.current.muted = !isMuted
      setIsMuted(!isMuted)
    }
  }

  const handleVolumeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newVolume = Number.parseFloat(e.target.value)
    setVolume(newVolume)
    if (audioRef.current) {
      audioRef.current.volume = newVolume
    }
  }

  const nextSpread = () => {
    if (currentSpread < totalSpreads - 1 && !isFlipping) {
      setFlipDirection("forward")
      setIsFlipping(true)
      setTimeout(() => {
        setCurrentSpread(currentSpread + 1)
        setIsFlipping(false)
      }, 1000)
    }
  }

  const prevSpread = () => {
    if (currentSpread > 0 && !isFlipping) {
      setFlipDirection("backward")
      setIsFlipping(true)
      setTimeout(() => {
        setCurrentSpread(currentSpread - 1)
        setIsFlipping(false)
      }, 1000)
    }
  }

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX
  }

  const handleTouchMove = (e: React.TouchEvent) => {
    touchEndX.current = e.touches[0].clientX
  }

  const handleTouchEnd = () => {
    if (!touchStartX.current || !touchEndX.current) return

    const distance = touchStartX.current - touchEndX.current
    const minSwipeDistance = 50

    if (distance > minSwipeDistance) {
      nextSpread()
    } else if (distance < -minSwipeDistance) {
      prevSpread()
    }

    touchStartX.current = 0
    touchEndX.current = 0
  }

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") {
        nextSpread()
      } else if (e.key === "ArrowLeft") {
        prevSpread()
      }
    }

    window.addEventListener("keydown", handleKeyDown)
    return () => window.removeEventListener("keydown", handleKeyDown)
  }, [currentSpread, isFlipping])

  // helpers to get current page objects (may be undefined if out of range)
  const leftPage = pages[leftPageNum]
  const rightPage = pages[rightPageNum]

  return (
    <div className="min-h-screen bg-[#0a0a0a] flex flex-col relative overflow-hidden">
      <audio ref={audioRef} src="/music/background-music.mp3" loop onEnded={() => setIsPlaying(false)} />

      <div className="fixed top-6 right-6 z-50 flex items-center gap-3 bg-black/40 backdrop-blur-md rounded-full px-4 py-3 border border-white/20">
        <Button onClick={togglePlay} variant="ghost" size="icon" className="h-10 w-10 rounded-full bg-white/10 hover:bg-white/20 text-white">
          {isPlaying ? <Pause /> : <Play />}
        </Button>

        <Button onClick={toggleMute} variant="ghost" size="icon" className="h-10 w-10 rounded-full bg-white/10 hover:bg-white/20 text-white">
          {isMuted ? <VolumeX /> : <Volume2 />}
        </Button>

        <input
          type="range"
          min="0"
          max="1"
          step="0.01"
          value={volume}
          onChange={handleVolumeChange}
          className="w-20 h-1 bg-white/20 rounded-lg appearance-none cursor-pointer [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-3 [&::-webkit-slider-thumb]:h-3 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-white [&::-moz-range-thumb]:w-3 [&::-moz-range-thumb]:h-3 [&::-moz-range-thumb]:rounded-full [&::-moz-range-thumb]:bg-white [&::-moz-range-thumb]:border-0"
        />
      </div>

      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {Array.from({ length: 80 }).map((_, i) => {
          const duration = Math.random() * 15 + 10 // 10-25 seconds for slow fall
          const delay = Math.random() * 5 // stagger the start times
          const size = Math.random() * 3 + 1

          return (
            <div
              key={i}
              className="absolute rounded-full animate-fall-and-twinkle"
              style={{
                left: `${Math.random() * 100}%`,
                top: `-${Math.random() * 20}%`, // Start above viewport
                width: `${size}px`,
                height: `${size}px`,
                backgroundColor: i % 3 === 0 ? "#ffd700" : i % 3 === 1 ? "#fff8dc" : "#fffacd",
                opacity: Math.random() * 0.7 + 0.3,
                animationDelay: `${delay}s`,
                animationDuration: `${duration}s`,
                boxShadow: `0 0 ${Math.random() * 10 + 5}px currentColor`,
              }}
            />
          )
        })}
      </div>

      {/* Header */}
      <header className="flex items-center justify-between p-6 relative z-10">
        <div className="flex items-center gap-4">
          <Button variant="ghost" size="icon" className="h-14 w-14 rounded-full bg-white/10 hover:bg-white/20 text-white border border-white/20">
            <BookOpen />
          </Button>
          <Button variant="ghost" size="icon" className="h-14 w-14 rounded-full bg-white/10 hover:bg-white/20 text-white border border-white/20">
            <Grid3x3 />
          </Button>
        </div>
        <div className="flex items-center gap-4">
          <Button variant="ghost" size="icon" className="h-14 w-14 rounded-full bg-white/10 hover:bg-white/20 text-white border border-white/20">
            <Search />
          </Button>
          <Button variant="ghost" size="icon" className="h-14 w-14 rounded-full bg-white/10 hover:bg-white/20 text-white border border-white/20">
            <Menu />
          </Button>
        </div>
      </header>

      {/* Book Container */}
      <div className="flex-1 flex items-center justify-center px-4 pb-32 relative z-10" style={{ perspective: "2500px" }}>
        <div className="relative w-full max-w-5xl aspect-[16/9]">
          {/* Navigation Buttons */}
          {currentSpread > 0 && (
            <Button
              onClick={prevSpread}
              disabled={isFlipping}
              variant="ghost"
              size="icon"
              className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-16 z-50 h-12 w-12 rounded-full bg-white/10 hover:bg-white/20 text-white border border-white/20 disabled:opacity-50"
            >
              <ChevronLeft />
            </Button>
          )}

          {currentSpread < totalSpreads - 1 && (
            <Button
              onClick={nextSpread}
              disabled={isFlipping}
              variant="ghost"
              size="icon"
              className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-16 z-50 h-12 w-12 rounded-full bg-white/10 hover:bg-white/20 text-white border border-white/20 disabled:opacity-50"
            >
              <ChevronRight />
            </Button>
          )}

          {/* Book Spread */}
          <div ref={bookRef} className="relative w-full h-full" onTouchStart={handleTouchStart} onTouchMove={handleTouchMove} onTouchEnd={handleTouchEnd} style={{ transformStyle: "preserve-3d" }}>
            {/* Background pages for depth */}
            <div className="absolute inset-0 translate-x-2 translate-y-2 bg-[#e8e3d5] rounded-lg shadow-2xl opacity-40" />
            <div className="absolute inset-0 translate-x-1 translate-y-1 bg-[#ebe6d8] rounded-lg shadow-2xl opacity-60" />

            <div className="absolute inset-0 flex">
              {/* Left Page */}
              <div className="w-1/2 h-full relative" style={{ transformStyle: "preserve-3d" }}>
                <div
                  className={`absolute inset-0 bg-[#f0ebe0] rounded-l-lg shadow-2xl border-r border-[#d4cfc0] ${
                    isFlipping && flipDirection === "backward" ? "animate-page-turn-left" : ""
                  }`}
                  style={{
                    transformStyle: "preserve-3d",
                    transformOrigin: "right center",
                  }}
                >
                  {/* Front of left page */}
                  <div className="absolute inset-0 backface-hidden" style={{ backfaceVisibility: "hidden" }}>
                    <div className="w-full h-full p-8 md:p-12 overflow-hidden relative">
                      <div className="text-[#3d4f6b] space-y-4">
                        <h2 className="text-2xl md:text-3xl font-semibold mb-6">Página {leftPageNum + 1}</h2>

                        {/* Render left page from pages array */}
                        {leftPage ? (
                          leftPage.type === "text" ? (
                            <div>
                              <p className="text-base leading-relaxed mb-4">{/* small intro line if needed */}</p>
                              <p className="text-base md:text-lg leading-relaxed whitespace-pre-line text-justify">{leftPage.text}</p>
                            </div>
                          ) : leftPage.type === "video" ? (
                            <div className="space-y-4">
                              <p className="text-base md:text-lg leading-relaxed mb-4">Se liga no flipaclip que eu fiz</p>
                              <div className="relative w-full aspect-video bg-[#f0ebe0] rounded-lg overflow-hidden border-2 border-[#d4cfc0] shadow-inner">
                                <video ref={videoRef} className="w-full h-full object-contain" controls loop playsInline>
                                  <source src={leftPage.videoSrc} type="video/mp4" />
                                  Seu navegador não suporta vídeos.
                                </video>
                              </div>
                              
                            </div>
                          ) : leftPage.type === "photos" ? (
                            <div className="relative w-full h-full">
                              {leftPage.photos!.map((p, i) => (
                                <DraggableCard key={i} id={`photo-l-${i}`} initialX={10 + (i % 3) * 140} initialY={40 + Math.floor(i / 3) * 160} rotation={i % 2 ? 4 : -5} imageUrl={p.imageUrl} caption={p.caption || ""} />
                              ))}
                            </div>
                          ) : null
                        ) : (
                          <p className="text-base md:text-lg leading-relaxed whitespace-pre-line text-justify">Conteúdo não definido para esta página.</p>
                        )}
                      </div>
                    </div>
                    <div className="absolute bottom-4 left-8 text-sm text-[#3d4f6b]/60">{leftPageNum + 1}</div>
                  </div>

                  {/* Back of left page */}
                  <div className="absolute inset-0 backface-hidden bg-[#f0ebe0] rounded-l-lg" style={{ backfaceVisibility: "hidden", transform: "rotateY(180deg)" }}>
                    <div className="w-full h-full p-8 md:p-12 overflow-auto">
                      <div className="text-[#3d4f6b] space-y-4" style={{ transform: "scaleX(-1)" }}>
                        <p className="text-base leading-relaxed opacity-30">Virando página...</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Right Page */}
              <div className="w-1/2 h-full relative" style={{ transformStyle: "preserve-3d" }}>
                <div
                  className={`absolute inset-0 bg-[#f0ebe0] rounded-r-lg shadow-2xl border-l border-[#d4cfc0] ${isFlipping && flipDirection === "forward" ? "animate-page-turn-right" : ""}`}
                  style={{
                    transformStyle: "preserve-3d",
                    transformOrigin: "left center",
                  }}
                >
                  {/* Front of right page */}
                  <div className="absolute inset-0 backface-hidden" style={{ backfaceVisibility: "hidden" }}>
                    <div className="w-full h-full p-8 md:p-12 overflow-hidden relative">
                      <div className="text-[#3d4f6b] space-y-4">
                        <h2 className="text-2xl md:text-3xl font-semibold mb-6">{rightPageNum < totalPages ? `Página ${rightPageNum + 1}` : ""}</h2>

                        {/* Render right page from pages array */}
                        {rightPage ? (
                          rightPage.type === "text" ? (
                            <div>
                              <p className="text-base md:text-lg leading-relaxed whitespace-pre-line text-justify">{rightPage.text}</p>
                              
                              {rightPageNum === 1 && (
                                <div className="mt-8 p-4 bg-white/50 rounded-lg">
                                  <p className="text-sm text-[#3d4f6b]/80">
                                    <strong>P.S.:</strong> Depois de ler, escuta ‘Singular’, da Anavitória.
                                  </p>
                                </div>
                              )}
                            </div>
                          ) : rightPage.type === "photos" ? (
                            <div className="relative w-full h-full">
                              {rightPage.photos!.map((p, i) => (
                                <DraggableCard key={i} id={`photo-r-${i}`} initialX={20 + (i % 3) * 140} initialY={50 + Math.floor(i / 3) * 160} rotation={i % 2 ? -6 : 7} imageUrl={p.imageUrl} caption={p.caption || ""} />
                              ))}
                            </div>
                          ) : rightPage.type === "video" ? (
                            <div className="space-y-4">
                              <div className="relative w-full aspect-video bg-[#f0ebe0] rounded-lg overflow-hidden border-2 border-[#d4cfc0] shadow-inner">
                                <video className="w-full h-full object-contain" controls loop playsInline>
                                  <source src={rightPage.videoSrc} type="video/mp4" />
                                  Seu navegador não suporta vídeos.
                                </video>
                              </div>
                            </div>
                          ) : null
                        ) : (
                          <p className="text-base md:text-lg leading-relaxed whitespace-pre-line text-justify">Conteúdo não definido para esta página.</p>
                        )}
                      </div>
                    </div>
                    {rightPageNum < totalPages && <div className="absolute bottom-4 right-8 text-sm text-[#3d4f6b]/60">{rightPageNum + 1}</div>}
                  </div>

                  {/* Back of right page */}
                  <div className="absolute inset-0 backface-hidden bg-[#f0ebe0] rounded-r-lg" style={{ backfaceVisibility: "hidden", transform: "rotateY(180deg)" }}>
                    <div className="w-full h-full p-8 md:p-12 overflow-auto">
                      <div className="text-[#3d4f6b] space-y-4" style={{ transform: "scaleX(-1)" }}>
                        <p className="text-base leading-relaxed opacity-30">Virando página...</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Center binding shadow */}
            <div className="absolute left-1/2 top-0 bottom-0 w-1 -translate-x-1/2 bg-gradient-to-r from-black/20 via-black/10 to-black/20 pointer-events-none" />
          </div>
        </div>
      </div>

      {/* Page Indicator */}
      <div className="fixed bottom-2 left-1/2 -translate-x-1/2 flex gap-2 z-20">
        {Array.from({ length: totalSpreads }).map((_, index) => (
          <div key={index} className={`h-1.5 rounded-full transition-all ${index === currentSpread ? "w-8 bg-white" : "w-1.5 bg-white/40"}`} />
        ))}
      </div>
    </div>
  )
}
