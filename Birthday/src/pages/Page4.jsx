import React, { useState, useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { useNavigate } from 'react-router-dom'
import BackButton from '../components/BackButton'

const Page4 = () => {
  const navigate = useNavigate()
  const [isOpen, setIsOpen] = useState(false)
  const letterRef = useRef(null)
  const contentRef = useRef(null)
  // YouTube player state for birthday song
  const ytPlayerRef = useRef(null)
  const YT_ID = '4yZ-mn0u8NE'
  const [ytReady, setYtReady] = useState(false)
  const [isPlaying, setIsPlaying] = useState(false)
  const [isMuted, setIsMuted] = useState(true)

  useEffect(() => {
    // Initial animation for the closed letter
    if (!isOpen) {
      gsap.from(letterRef.current, {
        y: 50,
        duration: 1,
        ease: 'back.out(1.7)',
      })
    }
  }, [])

  useEffect(() => {
    if (isOpen && contentRef.current) {
      // Animate content when letter opens
      gsap.from(contentRef.current, {
        y: 30,
        duration: 0.8,
        ease: 'power2.out',
      })
    }
  }, [isOpen])

  const handleOpenLetter = () => {
    setIsOpen(true)
  }

  const handleCloseLetter = () => {
    setIsOpen(false)
    // stop/destroy youtube player when closing
    try {
      if (ytPlayerRef.current) {
        if (ytPlayerRef.current.pauseVideo) ytPlayerRef.current.pauseVideo()
        if (ytPlayerRef.current.destroy) ytPlayerRef.current.destroy()
        ytPlayerRef.current = null
      }
    } catch (e) {
      // ignore
    }
  }

  // Create/destroy YouTube player when letter opens/closes
  useEffect(() => {
    if (!isOpen) return

    function createPlayer() {
      if (!window.YT || !window.YT.Player) return
      if (ytPlayerRef.current) return

      ytPlayerRef.current = new window.YT.Player('page4-yt', {
        height: '0',
        width: '0',
        videoId: YT_ID,
        playerVars: {
          autoplay: 1,
          controls: 0,
          modestbranding: 1,
          rel: 0,
          playsinline: 1,
          mute: 1,
        },
        events: {
          onReady: (e) => {
            setYtReady(true)
            setIsMuted(true)
            try { e.target.playVideo() } catch (err) { }
            setIsPlaying(true)
          },
          onStateChange: (e) => {
            setIsPlaying(e.data === window.YT.PlayerState.PLAYING)
          }
        }
      })
    }

    if (!window.YT) {
      const tag = document.createElement('script')
      tag.src = 'https://www.youtube.com/iframe_api'
      document.body.appendChild(tag)
      window.onYouTubeIframeAPIReady = () => createPlayer()
    } else {
      createPlayer()
    }

    return () => {
      if (ytPlayerRef.current && ytPlayerRef.current.destroy) {
        ytPlayerRef.current.destroy()
        ytPlayerRef.current = null
      }
    }
  }, [isOpen])

  return (
    <div className="min-h-screen bg-gradient-to-br from-rose-50 via-pink-50 to-purple-50 p-8">
      <BackButton />
      {!isOpen ? (
        // Closed Letter View
        <div className="flex items-center justify-center min-h-screen">
          <div
            ref={letterRef}
            className="relative cursor-pointer transform transition-all duration-300 hover:scale-105"
            onClick={handleOpenLetter}
          >
            {/* Envelope */}
            <div className="relative w-80 h-56 bg-gradient-to-br from-rose-100 to-pink-200 rounded-lg shadow-2xl overflow-hidden border-4 border-rose-300">
              {/* Envelope flap */}
              <div className="absolute top-0 left-0 w-full h-full">
                <div className="absolute top-0 left-0 w-0 h-0 border-l-[160px] border-l-transparent border-r-[160px] border-r-transparent border-t-[112px] border-t-rose-300"></div>
              </div>

              {/* Letter peeking out */}
              <div className="absolute top-8 left-1/2 -translate-x-1/2 w-64 h-40 bg-white rounded-t-lg shadow-lg">
                <div className="p-4 text-center">
                  <div className="text-6xl mb-2">💌</div>
                  <p className="text-rose-800 font-semibold text-lg serif">A Letter For My Jaan</p>
                  <p className="text-rose-600 text-sm mt-2">Click to open</p>
                </div>
              </div>

              {/* Wax seal */}
              <div className="absolute bottom-4 left-1/2 -translate-x-1/2 w-12 h-12 bg-red-600 rounded-full flex items-center justify-center shadow-lg border-2 border-red-700">
                <span className="text-white text-xl">❤</span>
              </div>
            </div>

            {/* Floating hearts animation */}
            <div className="absolute -top-4 -right-4 text-pink-400 text-2xl animate-bounce">💕</div>
            <div className="absolute -bottom-4 -left-4 text-rose-400 text-xl animate-pulse">✨</div>
          </div>
        </div>
      ) : (
        // Opened Letter View (Scrollable)
        <div className="max-w-4xl mx-auto">
          <div
            ref={contentRef}
            className="bg-white rounded-2xl shadow-2xl p-8 md:p-12 border-4 border-rose-200 relative"
          >
            {/* Close button */}
            <button
              onClick={handleCloseLetter}
              className="absolute top-4 right-4 bg-rose-500 hover:bg-rose-600 text-white w-10 h-10 rounded-full flex items-center justify-center shadow-lg transition-colors"
            >
              ✕
            </button>

            {/* Letter Header */}
            <div className="text-center mb-8">
              {/* <div className="text-6xl mb-4">💖</div> */}
              <h1 className="text-4xl md:text-5xl font-bold text-rose-800 mb-2 serif">My Puchkkuuuu J💖</h1>
              <div className="w-32 h-1 bg-gradient-to-r from-transparent via-rose-400 to-transparent mx-auto"></div>
            </div>

              {/* Audio controls for the birthday song (autoplays muted when letter opens) */}
              <div className="flex justify-center gap-3 mb-6">
                <div className="bg-rose-50/90 px-4 py-2 rounded-full shadow-sm flex items-center gap-3">
                  <div className="text-sm text-rose-700 font-medium">Birthday Song</div>
                  <button
                    className="px-3 py-1 bg-rose-500 text-white rounded-md text-sm"
                    onClick={() => {
                      if (!ytPlayerRef.current) return
                      if (isPlaying) ytPlayerRef.current.pauseVideo()
                      else ytPlayerRef.current.playVideo()
                    }}
                  >
                    {isPlaying ? 'Pause' : 'Play'}
                  </button>
                  <button
                    className="px-3 py-1 bg-pink-100 text-rose-700 rounded-md text-sm"
                    onClick={() => {
                      if (!ytPlayerRef.current) return
                      if (isMuted) { ytPlayerRef.current.unMute(); setIsMuted(false) }
                      else { ytPlayerRef.current.mute(); setIsMuted(true) }
                    }}
                  >
                    {isMuted ? 'Unmute' : 'Mute'}
                  </button>
                </div>
              </div>

              {/* hidden YT player container */}
              <div id="page4-yt" style={{ width: 0, height: 0, overflow: 'hidden' }} />

            {/* Letter Content - Scrollable */}
            <div className="space-y-6 text-gray-700  leading-relaxed text-lg serif max-h-[60vh] overflow-y-auto pr-4 custom-scrollbar">
              <p className="first-letter:text-5xl first-letter:font-bold first-letter:text-rose-600 first-letter:mr-1 first-letter:float-left">
               So finally finally after me waiting for months Mere babbbyyy jjj....Mere puchkuuuu jjjj ka birthday agya...Happiest birthday Mrs Gia Sharma...my baby🩷...my bubdu💘..my Malkin j💗...my wifey j❣️...my whole 🌎❣️ You are my everythingggg...So first of all thank you meri life mein ane ke liye🫀agr app na aate to mein aaj bhi pata ni Kahan dhake kha rha hota😭..I am so so so grateful to have u in my life🫂💌...thank u for choosing mee..thank you for not giving up on me yrr..thank you for always listening me out..🩷 Thank you for always helping me out in every way possible..thank you for consoling me whenever I cry🥹..ur hug is the safest place for me in the entire world 🌎 .. thank you for enduring my anger🥹🫂..

I still remember when I first saw u in +1..sach bataun to merko terko first time dekhke  kuch kuch hua th🤭🫀..phele aap ekdum stranger th but fer dhere dhere baat shuru hui..then i felt a connection between u...and u literally gave me butterflies🦋..fer merko pata laga u are dating so meine kbhi bataya hi nahi..and merko aaj bhi hr ek moment +1 +2 ka apke sath yaad rhega..thank you for those beautiful memories..thank u for choosing me as your friend best friend 💟..and idk ki tune mere sath tuition rkhi ya tune wahi padhna th..but woh 1 saal mein apni life mein kabhi ni bhulunga jaan🥹🫀..woh tution jaldi ana sediyon pe bethna..hrkete krni.. evrything 🥹😭💘andr bethke shaam shaam tk tu mere sath padhaai krii..merko itna itna khilaya bhr ka..jb bhi meine paise mange tune merko bina puchhe ki hn ky krne h kyaa kaam h dediye and afc piche jaake woh hrkte krni🥹🫂..that was the best part of my life💗..baaki aage jaake ky pata live in mein kaisa kaisa hoga..who knows😋🤭..but bahut kuch Krna h🥹😋💋..aur meine trick to bata hi di h ki "Gia goyal baby aage live in mein hum sath rhenge jb bhi agr apko badi se badi glti ho..apne kya Krna h bss corset ya (fer seedha 🤤clotheless ) ajana h samne aur ky🤭😋🥹...mein fer gussaa kya merko apna kuch yaad ni rhena😁

 <div></div>
 Terse pata kabhi yrr dost wali vibe ayi hi nahi.. starting se when I talked to u n...merko lagta th ki hn Aryan yeh ladki bakiyon se alg h..then mein terko jaane laga..merko pata laga ki yrr terko to kabhi kuch mila hi nahi life se..to hr kisi ka itna krti h and in return u don't get anything..ussi din sochlia th ki she is the girl..jo bina kisi mtlb ke kuch bhi kre..bss ab sari umar rhena h to iske sath hi rhena h..tbh phele merko teri itni kdr ni thi but ab tere bina meri life ekdum adhuri h jaan🥹🩷..mein sach bataun na tere bina 1 min bhi ni rhe skta yrr..i want your presence around me 24/7🥹🫂🫀...
 <div></div>
And I'm very grateful to u Gia goyal merko pata h meine kya kya chutiyape kiye h😭..and seriously koi aur hoti to merko chodke chli jati😔..tune mere sath hrkte kri even when I said Abt that V..and u still gave me chances again and again..u said ki 2-3 apko khayal aya ki tod dungi ab seedha bolungi..but u didn't...Thank you for choosing me again and again🥹🩷🫂..maybe it was god's destiny that's why today we're still together with daily growing more and more love and bond🥹💗
<div></div>

May God bless you with me sari zindagi aur agle janam mein bhi jitni bhi lifes mile sbmein i want to be yr Freind❤️, bestfriend🤍 Boyfriend💘,Ur Man🫂..Thank you for coming in my life🫀
Babbbyyyyy i don't want to loose u anytime in my life..yrr tu meri zindagi ka woh main cheez ban gyi h jiske bina mein nahi rhe skta...u are a pure amrit🫀 to me jaise hum Bina paani ke nahi rhe skte I can't stay without u..I can't even imagine my life without u yrrr...u are very very precious to me..we have a long future ahead yrr.. please do not leave me ever in future 😭🙏...
<div></div>

I have many plans for our future baby j yrrr....merko apke sath bahut kuch experience Krna h yrr..apke sath live in mein rhena h..sath mein Sona h..sath mein uthna h.. fresh hona..tyaar hona..ghr aake quality time spend karna hai ..saath mein ghumna h..sath mein daru peni h🤭😋...fer merko aap belt se marlena..meine terko apne godi mein sulana h bahon mein sulana h tere sath cuddle Krna h teri bak bak bak sunni h🥹❤️..mein apke liye yrr khana bhi bana dunga..kapde bhi dho dunga..bartan bhi dho dunga..merko bss apka sath chahiye yrr sari umar ka❤️...sach bataun na ab sahi mein...tere bina na guzara haiii😭🥹🩷
<div></div>
Bss yrr aur kya hi bolna h..bss app khush rha kro baby j apko life mein koi tension leni ki lod nahi h..bs thodi si padhai krlo yrr 3 year mein placement leni h dono ne😭🙏.. please meri jaan padh lia kr thoda sa Mera bahut man h live in mein rhene ka mein ni rhe skta tere bina...jaane meri padhne ka man kisi ka ni krta..and mein terko smjhata hu hemesha jane..i don't gussa u or na hi mein terko sunata hu...nobody loves hardwork , challengs toughness in life..but agr tune ek baar isse krlia n jaan abhi to hamara future age ka live in ka secure hojega yrr🥺🥹..sath mein duur jana h...tu meri baat ka gussa na mana kr yrr jaan..merko teri fikr h Malkin j isiliye bolta hu terko..aur tu mereko bhi kabhi gussa hone diya kr yrr😭..merko bhi hota h ki hn Mera baby merko manaye..tera jaise merko koi kabhi ni milskta yrr life mein..the way u treat me..the way u care for me..mein roz baghwan j ko thank you bolta hu🥹🫂..aur u ask me na ki hn agr koi aur pasand agyi to...so Wifeyy j meri to puri guarantee h apko ki mar jaunga pr ab akhri saans tk sirf aap hi ho mera sbkuch🥹🌎🩷...apka pata ni ab 🤭😂..
<div></div>
Aur meri baby jjj app  future ki tension mtt lia krrooo....sb thik hi hona h jaane..aur rahi shaadi ki baat to Gia Goyal pyaar hamara agr sacha hoga na koi ni rok skta hume krne se..so be positive betaaa hum shaadi krenge aur ekdum grand krenge aur merko meri wifeyy bs ek hi ladki chahiye puri duniya mein se bakiyon se mujhe ghanta mtlb ni h ..but usse phele hum dono ne Milke dhedsare paise kamane h fer ek ghr lena h uske baad shaadi karenge 😋❤️...tbh ab merko koi mtlb ni h tu motiii ho to patli ho..tu sundar ho( joki to h)..tu jaisi bhi h meri h ab hmesha ke liye🥹🦋...mein baghwan j se daily bss ek hi dua krta hu ki Bagwan j yeh life mein kabhi bhi dukhi n ho,na roye,tere hisse ka rona bhi merko dede...bs tuu hmesha khush rhe..tere chehra dekhke din ki shuruaat ho and din khtm to bsss aur ky chahiye merkoooo 🥹🫀....





              </p>

              <p className="text-center font-semibold text-rose-700 text-xl mt-8">
                TU SIRF MERRII HHHH...TERA SARA TIME MERA H SIRFF...MEINE TERKO KOI SPACE..KOI PRIVACY NAHI DENI...MERESE AGR MILEGA WOH H PYAAR PYAAR BSS PYAARR
                ...In the end Again Happy Birthday🥹💘 meri jaan tu mer liye sb kuch h🥹 ❤️💗
              </p>
              <p className="text-center font-semibold text-orange-500 text-xl mt-8">People might say u ki pyaar vyaar kuch ni hota ek time ko sb kuch khtm hojata h But I WANT U TO LISTEN <div></div>
                If you are heaven , I would love to Die🥹 <div></div>
                If you are tears , I would love to cry ❣️<div></div>
                If you are pain , I would love to get hurt 🫶🏻<div></div>
                You think im gonna leave u. but Darling your name is my favourite word 💘<div></div>
                If you are ocean , I'll be the wave💗 <div></div>
                In winters you are the warmth i crave🖤<div></div>
                If you are the moon , I'll be the closest star 🧿<div></div>
                I'll always love you , no matter where you are 💌 <div></div>

                 </p>
                 <p className="text-center font-semibold text-pink-700 text-xl mt-8">
                 

                 </p>
          

              <div className="text-center mt-8 mb-4">
                <p className="text-2xl text-rose-600 mb-2">Forever and Always♥️🫀</p>
                <p className="text-3xl font-bold text-rose-800 serif">With All My Heart Your Future Husband❤️</p>
              </div>

              {/* Gallery Button */}
              <div className="flex justify-center mt-12">
                <button
                  onClick={() => navigate('/page5')}
                  className="bg-rose-500 hover:bg-rose-600 text-white px-8 py-4 rounded-full font-semibold shadow-lg transition-all duration-300 transform hover:scale-105 flex items-center gap-3"
                >
                  View My Gallery
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M9 18l6-6-6-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </button>
              </div>

              {/* Decorative elements */}
              <div className="flex justify-center gap-4 text-3xl mt-6">
                <span>💕</span>
                <span>🌹</span>
                <span>✨</span>
                <span>💖</span>
                <span>🌟</span>
              </div>
            </div>
          </div>
        </div>
      )}

      <style jsx>{`
        .custom-scrollbar::-webkit-scrollbar {
          width: 8px;
        }
        
        .custom-scrollbar::-webkit-scrollbar-track {
          background: #fce7f3;
          border-radius: 10px;
        }
        
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: #f43f5e;
          border-radius: 10px;
        }
        
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: #e11d48;
        }
      `}</style>
    </div>
  )
}

export default Page4
