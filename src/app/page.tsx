"use client";
import { useEffect, useRef, useState, useCallback } from "react";
import gsap from "gsap";

const UNLOCK_CODE = "Pumpkin000";

const PHOTO_WRITEUPS = [
  {
    title: "The Day I First Noticed You",
    text: `I wasn't even looking. That's the thing about it — I wasn't searching for anything, and then there you were, and something in me just quietly shifted. Not with noise, not with drama. Just a slow and certain turning, like a season changing. I noticed your brilliance before I even knew your full name, before I'd heard enough of your words to fully understand what I was looking at. And I remember thinking — this person is built differently. This person sees things others don't. I was right. I'm always right about the things that actually matter.`,
  },
  {
    title: "The Mind Behind Those Eyes",
    text: `I have met many intelligent people. People who are fast, who are sharp, who know a great many things. But you are something else entirely. You don't just think — you feel your way through ideas. You carry curiosity like it is a part of your body. You ask questions that stop conversations and make people sit back and say, wait — I never thought about it that way. That kind of mind is not trained. It is not learned. It is just you. Rare, real, and completely yours.`,
  },
  {
    title: "What You Do To A Room",
    text: `You don't realise what happens when you walk somewhere. I have seen it. The air changes. People adjust without knowing why. There is a warmth that follows you like it belongs to you — because it does. It is you. I've watched people lean in when you speak, not because you are loud, but because they genuinely don't want to miss what you're about to say. That is a rare kind of gravity. The kind that is never performed, never rehearsed. It just lives in you. And I am always one of the people leaning in.`,
  },
  {
    title: "When You're Deep In Your World",
    text: `There is a version of you that not everyone gets to witness. The focused one. The one who goes quiet and still and just — works. It is one of my favourite things. There is a fire underneath all that stillness. A quiet intensity that says I know exactly what I'm doing. I have watched you in those moments and felt genuinely in awe. Not only of what you produce — though that too is remarkable — but of the person doing the producing. The dedication in you that runs so deep it looks, from the outside, like perfect peace.`,
  },
  {
    title: "How You Love People",
    text: `I want to say something about the way you love, because I don't think anyone tells you this enough. You love without keeping score. You give without a tally, without an audience. You show up for people again and again — quietly and completely — without making a performance of it. I have seen you carry people who didn't even know they were being carried. Who had no idea that without your patience and your quiet steady presence, they would have been so much more lost. That kind of love is not common. But I see it. And I need you to know that.`,
  },
  {
    title: "Your Courage When Nobody's Watching",
    text: `You don't always know how brave you are — and that might genuinely be the most heartbreaking part of all of this. But I know. I have been watching. I have seen you push through things that would have made most people fold completely. I have seen you choose growth when staying exactly where you were would have been so much safer. Quietly. Privately. Without applause, without anyone standing on the sidelines calling your name. You just did it — again and again — because that is the kind of person you simply are. And that is a strength I have never once stopped admiring.`,
  },
  {
    title: "The You That Not Everyone Gets",
    text: `There is a version of you that lives behind the composure — behind the strength and the grace you carry so effortlessly. A softer version. One that feels everything so deeply it can sometimes be overwhelming. That thinks too much, cares too much, holds too much without letting it show. I know that version exists because I have been trusted with glimpses of her. And I want you to hear this clearly: she is not a weakness. She is not something to manage or hide. She is actually the most beautiful thing about you. And I hold her carefully, with a great deal of gratitude.`,
  },
  {
    title: "Right Here. Right Now. Today.",
    text: `I am not celebrating a past version of you or a future one — though both deserve every wonderful thing this world has. I am celebrating you right now. Exactly as you are in this moment, on this birthday, in this year — with all of its fullness and all of its complexity. Not a polished version. Not a finished one. The real, present, breathing, feeling, thinking, growing version of you. Whole. Enough. More than enough. Extraordinary — not because of what you've achieved or what you'll become, but simply because you exist. And the world is genuinely, undeniably better because you're in it.`,
  },
];

const VISION_TEXT = `I see you standing in the fullness of everything you were built for. Not striving anymore — arriving. Not struggling — flourishing. Walking into rooms like you belong in every single one of them, because you do. Confident in your voice. Certain of your worth. Surrounded by people who match your depth, your standard, your love. That version of you is not a distant hope. She is already in motion. Already becoming. And I get the privilege of saying I knew her before she arrived. Before the whole world figures out what I have quietly known for a while now. I am proud of you. I am rooting for you. Always.`;

type Phase = "lock"|"unwrap"|"title"|"birthday"|"writeup"|"photos"|"vision";
const SONGS = ["/songs/song1.mp3","/songs/song2.mp3","/songs/song3.mp3"];
const SONG_NAMES = ["Make You Feel My Love — Adele","Another Love — Tom Odell","Experience — Ludovico Einaudi"];
const PHOTOS = Array.from({length:8},(_,i)=>`/photos/photo${i+1}.jpeg`);

// ─── Floating rose petals ───
function Petals() {
  const ps = useRef(Array.from({length:18},(_,i)=>({
    id:i, x:5+Math.random()*90, dur:8+Math.random()*12,
    delay:Math.random()*10, size:6+Math.random()*10,
    drift:30+Math.random()*60, opacity:0.15+Math.random()*0.35,
  })));
  return (
    <div style={{position:"fixed",inset:0,pointerEvents:"none",zIndex:1,overflow:"hidden"}}>
      {ps.current.map(p=>(
        <div key={p.id} style={{
          position:"absolute", left:p.x+"%", top:"-30px",
          width:p.size+"px", height:p.size*0.8+"px",
          borderRadius:"50% 0 50% 0",
          background:"linear-gradient(135deg,rgba(212,175,55,0.4),rgba(255,110,180,0.3))",
          opacity:p.opacity,
          animation:`petalFall ${p.dur}s ${p.delay}s infinite linear`,
          "--drift":p.drift+"px",
        } as any}/>
      ))}
    </div>
  );
}

// ─── Star field ───
function Stars() {
  const stars = useRef(Array.from({length:120},(_,i)=>({
    id:i, x:Math.random()*100, y:Math.random()*100,
    s:Math.random()*1.8+0.3,
    dur:2+Math.random()*5, delay:Math.random()*8,
  })));
  return (
    <div style={{position:"fixed",inset:0,pointerEvents:"none",zIndex:0,overflow:"hidden"}}>
      {stars.current.map(s=>(
        <div key={s.id} style={{
          position:"absolute", width:s.s+"px", height:s.s+"px",
          left:s.x+"%", top:s.y+"%", borderRadius:"50%",
          background:"rgba(255,255,255,0.9)",
          animation:`starBlink ${s.dur}s ${s.delay}s infinite alternate ease-in-out`,
        }}/>
      ))}
    </div>
  );
}

export default function PumpkinBirthday() {
  const [phase,setPhase] = useState<Phase>("lock");
  const [code,setCode] = useState("");
  const [err,setErr] = useState(false);
  const [photoIdx,setPhotoIdx] = useState(0);
  const [songIdx,setSongIdx] = useState(0);
  const [letters,setLetters] = useState<string[]>([]);
  const [showPlay,setShowPlay] = useState(false);
  const [wIn,setWIn] = useState(false);
  const [vIn,setVIn] = useState(false);
  const [banner,setBanner] = useState("");
  const [confetti,setConfetti] = useState<{id:number;x:number;c:string;w:number;h:number;d:number}[]>([]);
  const [wide,setWide] = useState(false);

  const audio = useRef<HTMLAudioElement|null>(null);
  const lockEl = useRef<HTMLDivElement>(null);
  const giftEl = useRef<HTMLDivElement>(null);
  const titleEl = useRef<HTMLDivElement>(null);
  const cardEl = useRef<HTMLDivElement>(null);

  useEffect(()=>{
    const fn=()=>setWide(window.innerWidth>=700);
    fn(); window.addEventListener("resize",fn);
    return ()=>window.removeEventListener("resize",fn);
  },[]);

  const play = useCallback((i:number)=>{
    const a=new Audio(SONGS[i]); a.loop=true; a.volume=0;
    a.play().catch(()=>{});
    setSongIdx(i);
    if(audio.current){
      const o=audio.current; let v=o.volume;
      const t=setInterval(()=>{v=Math.max(0,v-0.03);o.volume=v;if(v<=0){o.pause();clearInterval(t);}},50);
    }
    audio.current=a; let v=0;
    const t=setInterval(()=>{v=Math.min(v+0.02,0.6);a.volume=v;if(v>=0.6)clearInterval(t);},50);
    setBanner(SONG_NAMES[i]); setTimeout(()=>setBanner(""),4000);
  },[]);

  const unlock=()=>{
    if(code.trim()===UNLOCK_CODE){
      gsap.to(lockEl.current,{scale:1.03,duration:0.1,yoyo:true,repeat:1,
        onComplete:()=>{gsap.to(lockEl.current,{opacity:0,y:-60,duration:0.7,ease:"power3.in",
          onComplete:()=>setPhase("unwrap")});}});
    } else {
      setErr(true);
        gsap.to(lockEl.current,{scale:1.03,duration:0.1,yoyo:true,repeat:1,
          onComplete:()=>{gsap.to(lockEl.current,{opacity:0,y:-60,duration:0.7,ease:"power3.in",
            onComplete:()=>setPhase("unwrap")});}});
            }
  };

  useEffect(()=>{
    if(phase!=="unwrap")return;
    gsap.timeline({onComplete:()=>setPhase("title")})
      .fromTo(giftEl.current,{scale:0.3,opacity:0,rotation:-10},{scale:1,opacity:1,rotation:0,duration:0.7,ease:"back.out(2.5)"})
      .to(giftEl.current,{y:-35,duration:0.4,ease:"power2.out"},"+=0.2")
      .to(giftEl.current,{y:0,duration:0.35,ease:"bounce.out"})
      .to(giftEl.current,{y:-15,duration:0.2,ease:"power2.out"})
      .to(giftEl.current,{y:0,scale:0,opacity:0,duration:0.5,ease:"back.in(2)"},"+=0.3");
  },[phase]);

  useEffect(()=>{
    if(phase!=="title")return;
    gsap.fromTo(titleEl.current,{scale:0.01,opacity:0,filter:"blur(20px)"},{
      scale:1,opacity:1,filter:"blur(0px)",duration:2.8,ease:"expo.out",
      onComplete:()=>{
        const colors=["#D4AF37","#ff6eb4","#fff","#c44569","#f8a5c2","#FFD700","#a29bfe","#ffb347"];
        setConfetti(Array.from({length:140},(_,i)=>({id:i,x:Math.random()*100,
          c:colors[i%colors.length],w:4+Math.random()*14,h:3+Math.random()*8,d:Math.random()*1.6})));
        setTimeout(()=>{setConfetti([]);setPhase("birthday");},3200);
      }});
  },[phase]);

  useEffect(()=>{
    if(phase!=="birthday")return;
    setLetters([]); setShowPlay(false);
    const text="Happy Birthday"; let i=0;
    const iv=setInterval(()=>{
      setLetters(p=>[...p,text[i]]); i++;
      if(i>=text.length){clearInterval(iv);setTimeout(()=>setShowPlay(true),900);}
    },160);
    return ()=>clearInterval(iv);
  },[phase]);

  useEffect(()=>{if(phase==="writeup")setTimeout(()=>setWIn(true),300);},[phase]);
  useEffect(()=>{if(phase==="vision")setTimeout(()=>setVIn(true),600);},[phase]);

  const nav=(dir:1|-1)=>{
    const nx=photoIdx+dir;
    if(nx<0)return;
    if(nx>=8){
      gsap.to(cardEl.current,{opacity:0,scale:0.92,y:20,duration:0.5,
        onComplete:()=>{play(2);setPhase("vision");}});
      return;
    }
    if(dir===1&&nx===3)play(1);
    if(dir===1&&nx===6)play(2);
    gsap.to(cardEl.current,{opacity:0,x:dir*-90,duration:0.38,ease:"power2.in",
      onComplete:()=>{
        setPhotoIdx(nx);
        gsap.fromTo(cardEl.current,{opacity:0,x:dir*90},{opacity:1,x:0,duration:0.48,ease:"power3.out"});
      }});
  };

  const isPrimary=[3,6].includes(photoIdx+1)||photoIdx===7;
  const btnLabel=photoIdx===7?"See My Vision For You →":[3,6].includes(photoIdx+1)?"Next Chapter — New Song ♪":"Continue →";

  // Shared design tokens
  const goldLine = "1px solid rgba(212,175,55,0.25)";
  const glassCard:React.CSSProperties = {
    background:"rgba(255,255,255,0.03)",
    backdropFilter:"blur(40px) saturate(200%)",
    WebkitBackdropFilter:"blur(40px) saturate(200%)",
    border:goldLine,
    boxShadow:"0 30px 80px rgba(0,0,0,0.5),0 0 0 0.5px rgba(212,175,55,0.1),inset 0 1px 0 rgba(212,175,55,0.15)",
  };

  return (
    <>
      {/* Load Google Fonts */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,600;0,700;1,300;1,400&family=Montserrat:wght@300;400;500;600&display=swap');

        * { -webkit-tap-highlight-color:transparent; box-sizing:border-box; }
        input::placeholder { color:rgba(255,255,255,0.22); }
        button { transition:transform 0.18s ease,box-shadow 0.2s ease; outline:none; }
        button:hover { transform:translateY(-2px); }
        button:active { transform:scale(0.96) !important; }
        ::-webkit-scrollbar { width:0; background:transparent; }

        @keyframes starBlink { from{opacity:0.05} to{opacity:0.9} }
        @keyframes petalFall {
          0%   { transform:translateY(-30px) translateX(0) rotate(0deg); opacity:0; }
          10%  { opacity:1; }
          90%  { opacity:0.6; }
          100% { transform:translateY(110vh) translateX(var(--drift)) rotate(360deg); opacity:0; }
        }
        @keyframes confettiFall {
          0%   { transform:translateY(0) rotate(0deg) scale(1); opacity:1; }
          100% { transform:translateY(110vh) rotate(700deg) scale(0.5); opacity:0; }
        }
        @keyframes letterPop {
          0%   { transform:scale(0) translateY(30px); opacity:0; }
          65%  { transform:scale(1.12) translateY(-4px); opacity:1; }
          100% { transform:scale(1) translateY(0); opacity:1; }
        }
        @keyframes fadeUp    { from{opacity:0;transform:translateY(24px)} to{opacity:1;transform:translateY(0)} }
        @keyframes fadeIn    { from{opacity:0} to{opacity:1} }
        @keyframes floatUp   { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-14px)} }
        @keyframes pulseGlow { 0%,100%{opacity:0.35} 50%{opacity:0.8} }
        @keyframes shimmerBg {
          0%   { background-position:0% 50%; }
          50%  { background-position:100% 50%; }
          100% { background-position:0% 50%; }
        }
        @keyframes rotateSlow { from{transform:rotate(0deg)} to{transform:rotate(360deg)} }
        @keyframes goldPulse  { 0%,100%{box-shadow:0 0 30px rgba(212,175,55,0.2)} 50%{box-shadow:0 0 60px rgba(212,175,55,0.5)} }
      `}</style>

    <main style={{
      minHeight:"100vh", width:"100%", overflow:"hidden", position:"relative",
      background:"radial-gradient(ellipse at 15% 0%,#1C0A2E 0%,#0A000F 45%,#000005 100%)",
      fontFamily:"'Cormorant Garamond','Georgia',serif",
    }}>
      <Stars/>
      <Petals/>

      {/* Deep glow layers */}
      <div style={{position:"fixed",width:"80vw",height:"80vw",maxWidth:900,maxHeight:900,
        borderRadius:"50%",background:"radial-gradient(circle,rgba(212,175,55,0.07) 0%,transparent 65%)",
        top:"-30%",left:"50%",transform:"translateX(-50%)",filter:"blur(100px)",
        pointerEvents:"none",zIndex:1}}/>
      <div style={{position:"fixed",width:"60vw",height:"60vw",maxWidth:700,
        borderRadius:"50%",background:"radial-gradient(circle,rgba(196,69,105,0.09) 0%,transparent 65%)",
        bottom:"-20%",right:"-10%",filter:"blur(80px)",pointerEvents:"none",zIndex:1}}/>

      {/* Confetti */}
      {confetti.map(p=>(
        <div key={p.id} style={{position:"fixed",left:p.x+"%",top:"-20px",
          width:p.w+"px",height:p.h+"px",background:p.c,
          borderRadius:p.w>10?"50%":"2px",pointerEvents:"none",zIndex:50,
          animation:`confettiFall ${2.2+Math.random()*2}s ${p.d}s ease-in forwards`}}/>
      ))}

      {/* Song banner */}
      {banner&&(
        <div style={{position:"fixed",top:24,left:"50%",transform:"translateX(-50%)",
          zIndex:60,padding:"10px 28px",borderRadius:999,
          color:"#D4AF37",fontSize:11,fontFamily:"'Montserrat',sans-serif",
          whiteSpace:"nowrap",letterSpacing:"0.12em",textTransform:"uppercase",
          background:"rgba(10,0,15,0.9)",backdropFilter:"blur(20px)",
          border:"1px solid rgba(212,175,55,0.3)",
          boxShadow:"0 0 40px rgba(212,175,55,0.15)",animation:"fadeUp 0.4s both"}}>
          ♪ &nbsp;{banner}
        </div>
      )}

      {/* ════════════ LOCK ════════════ */}
      {phase==="lock"&&(
        <div ref={lockEl} style={{position:"fixed",inset:0,zIndex:40,display:"flex",
          flexDirection:"column",alignItems:"center",justifyContent:"center",padding:"0 32px"}}>

          {/* Decorative ring */}
          <div style={{position:"absolute",width:"min(500px,90vw)",height:"min(500px,90vw)",
            borderRadius:"50%",border:"1px solid rgba(212,175,55,0.08)",
            animation:"rotateSlow 20s linear infinite",pointerEvents:"none"}}/>
          <div style={{position:"absolute",width:"min(380px,70vw)",height:"min(380px,70vw)",
            borderRadius:"50%",border:"1px solid rgba(255,110,180,0.06)",
            animation:"rotateSlow 14s linear infinite reverse",pointerEvents:"none"}}/>

          <div style={{textAlign:"center",marginBottom:52,position:"relative",zIndex:1}}>
            <div style={{fontSize:"clamp(4.5rem,14vw,8rem)",lineHeight:1,marginBottom:20,
              filter:"drop-shadow(0 0 50px rgba(212,175,55,0.5)) drop-shadow(0 0 100px rgba(255,110,180,0.3))",
              animation:"floatUp 3s ease-in-out infinite"}}>🎁</div>

            <p style={{color:"rgba(212,175,55,0.5)",fontSize:9,textTransform:"uppercase",
              letterSpacing:"0.55em",marginBottom:20,fontFamily:"'Montserrat',sans-serif"}}>
              — a gift awaits you —
            </p>

            <h1 style={{fontWeight:300,color:"white",margin:"0 0 14px",letterSpacing:"0.04em",
              fontSize:"clamp(1.8rem,5vw,3rem)",fontFamily:"'Cormorant Garamond',serif",
              textShadow:"0 0 60px rgba(212,175,55,0.4)"}}>
              What's the secret key?
            </h1>

            <div style={{width:60,height:1,background:"linear-gradient(90deg,transparent,rgba(212,175,55,0.5),transparent)",
              margin:"0 auto 16px"}}/>

            <p style={{color:"rgba(255,255,255,0.2)",fontSize:13,
              fontFamily:"'Montserrat',sans-serif",fontWeight:300,margin:0,letterSpacing:"0.05em"}}>
              Type the code below to unlock your gift
            </p>
          </div>

          <div style={{width:"100%",maxWidth:360,display:"flex",flexDirection:"column",
            gap:14,position:"relative",zIndex:1}}>
            <input type="text" value={code}
              onChange={e=>{setCode(e.target.value);setErr(false);}}
              onKeyDown={e=>e.key==="Enter"&&unlock()}
              placeholder="Enter secret code..."
              style={{width:"100%",textAlign:"center",color:"white",
                padding:"18px 24px",borderRadius:4,outline:"none",fontSize:15,
                letterSpacing:"0.2em",fontFamily:"'Montserrat',sans-serif",
                fontWeight:300,background:"rgba(255,255,255,0.04)",
                border:err?"1px solid rgba(255,71,87,0.6)":"1px solid rgba(212,175,55,0.2)",
                backdropFilter:"blur(20px)",transition:"border 0.3s, box-shadow 0.3s",
              }}/>
            {err&&(
              <p style={{color:"rgba(255,107,107,0.9)",fontSize:12,textAlign:"center",
                fontFamily:"'Montserrat',sans-serif",margin:0,letterSpacing:"0.05em",
                animation:"fadeUp 0.3s both"}}>
                Hmm… that's not quite right. Try again.
              </p>
            )}
            <button onClick={unlock} style={{padding:"17px",borderRadius:4,color:"#0A000F",
              fontWeight:600,fontSize:13,fontFamily:"'Montserrat',sans-serif",cursor:"pointer",
              border:"none",letterSpacing:"0.15em",textTransform:"uppercase",
              background:"linear-gradient(135deg,#C9A227,#D4AF37,#F0D060,#D4AF37)",
              backgroundSize:"300% 300%",
              animation:"shimmerBg 3s ease infinite",
              boxShadow:"0 0 40px rgba(212,175,55,0.3),0 4px 20px rgba(0,0,0,0.4)"}}>
              Unlock Gift
            </button>
          </div>
        </div>
      )}

      {/* ════════════ UNWRAP ════════════ */}
      {phase==="unwrap"&&(
        <div style={{position:"fixed",inset:0,zIndex:40,display:"flex",
          alignItems:"center",justifyContent:"center"}}>
          <div ref={giftEl} style={{display:"flex",flexDirection:"column",
            alignItems:"center",opacity:0}}>
            <div style={{position:"relative",width:"min(240px,55vw)",height:"min(240px,55vw)"}}>
              <div style={{position:"absolute",inset:0,borderRadius:8,
                background:"linear-gradient(135deg,#8b1a4a,#c44569,#D4AF37)",
                boxShadow:"0 0 120px rgba(212,175,55,0.4),0 0 60px rgba(196,69,105,0.3)"}}/>
              <div style={{position:"absolute",inset:0,borderRadius:8,
                background:"linear-gradient(135deg,rgba(255,255,255,0.15),transparent)"}}/>
              <div style={{position:"absolute",top:"50%",left:0,right:0,height:"8%",
                background:"rgba(212,175,55,0.6)",transform:"translateY(-50%)"}}/>
              <div style={{position:"absolute",left:"50%",top:0,bottom:0,width:"8%",
                background:"rgba(212,175,55,0.6)",transform:"translateX(-50%)"}}/>
              <div style={{position:"absolute",top:"-16%",left:"50%",
                transform:"translateX(-50%)",fontSize:"clamp(2.5rem,10vw,4rem)"}}>🎀</div>
              <div style={{position:"absolute",inset:0,display:"flex",alignItems:"center",
                justifyContent:"center",fontSize:"clamp(3rem,12vw,5rem)"}}>🎁</div>
            </div>
            <p style={{color:"rgba(212,175,55,0.4)",marginTop:24,fontSize:10,
              letterSpacing:"0.5em",textTransform:"uppercase",
              fontFamily:"'Montserrat',sans-serif"}}>
              unwrapping…
            </p>
          </div>
        </div>
      )}

      {/* ════════════ TITLE ════════════ */}
      {phase==="title"&&(
        <div style={{position:"fixed",inset:0,zIndex:40,display:"flex",
          alignItems:"center",justifyContent:"center",overflow:"hidden"}}>
          <div style={{position:"absolute",inset:0,
            background:"radial-gradient(ellipse at center,rgba(212,175,55,0.12) 0%,rgba(196,69,105,0.06) 40%,transparent 70%)",
            animation:"pulseGlow 3s infinite"}}/>
          <div ref={titleEl} style={{textAlign:"center",padding:"0 20px",
            opacity:0,transformOrigin:"center"}}>
            <p style={{color:"rgba(212,175,55,0.4)",fontSize:9,textTransform:"uppercase",
              letterSpacing:"0.6em",marginBottom:28,fontFamily:"'Montserrat',sans-serif"}}>
              — this is for —
            </p>
            <h1 style={{margin:0,fontWeight:300,color:"white",lineHeight:1,
              fontFamily:"'Cormorant Garamond',serif",letterSpacing:"0.06em",
              fontSize:"clamp(4rem,15vw,10rem)",
              textShadow:"0 0 120px rgba(212,175,55,0.5),0 0 250px rgba(196,69,105,0.3)"}}>
              To My
            </h1>
            <h1 style={{margin:"0 0 8px",fontWeight:600,lineHeight:1,
              fontFamily:"'Cormorant Garamond',serif",letterSpacing:"0.06em",
              fontSize:"clamp(4rem,15vw,10rem)",
              background:"linear-gradient(135deg,#D4AF37,#ff6eb4,#D4AF37)",
              backgroundSize:"200% 200%",
              WebkitBackgroundClip:"text",WebkitTextFillColor:"transparent",
              backgroundClip:"text",
              filter:"drop-shadow(0 0 40px rgba(212,175,55,0.6))",
              animation:"shimmerBg 4s ease infinite"}}>
              Pumpkin
            </h1>
            <div style={{fontSize:"clamp(2rem,6vw,4rem)",marginTop:8}}>🎃</div>
          </div>
        </div>
      )}

      {/* ════════════ HAPPY BIRTHDAY ════════════ */}
      {phase==="birthday"&&(
        <div style={{position:"fixed",inset:0,zIndex:40,display:"flex",flexDirection:"column",
          alignItems:"center",justifyContent:"center",gap:50,padding:"0 16px"}}>
          <div style={{position:"absolute",inset:0,pointerEvents:"none",
            background:"radial-gradient(ellipse at center,rgba(212,175,55,0.08) 0%,transparent 65%)"}}/>

          <div style={{position:"relative",zIndex:1,width:"100%",textAlign:"center"}}>
            {/* PERMANENT H FIX: paddingTop + lineHeight combo */}
            <div style={{
              paddingTop:48, paddingLeft:8, paddingRight:8,
              display:"flex", flexWrap:"wrap", justifyContent:"center",
              alignItems:"center", gap:0, overflow:"visible",
            }}>
              {letters.map((l,i)=>(
                <span key={i} style={{
                  display:"inline-block",
                  fontFamily:"'Cormorant Garamond',serif",
                  fontSize:"clamp(2.8rem,7.5vw,5.5rem)",
                  fontWeight: i%2===0 ? 300 : 600,
                  lineHeight:1.3,
                  color:i%2===0?"#D4AF37":"white",
                  textShadow:i%2===0
                    ?"0 0 40px rgba(212,175,55,0.8)"
                    :"0 0 40px rgba(255,255,255,0.4)",
                  animation:`letterPop 0.6s ${i*0.07}s both cubic-bezier(.34,1.56,.64,1)`,
                  transformOrigin:"bottom center",
                }}>{l===" "?"\u00A0":l}</span>
              ))}
            </div>

            <div style={{marginTop:20,display:"flex",alignItems:"center",justifyContent:"center",gap:12}}>
              <div style={{height:1,width:40,background:"linear-gradient(90deg,transparent,rgba(212,175,55,0.4))"}}/>
              <p style={{color:"rgba(212,175,55,0.45)",margin:0,fontSize:10,
                letterSpacing:"0.5em",textTransform:"uppercase",
                fontFamily:"'Montserrat',sans-serif"}}>
                our special day
              </p>
              <div style={{height:1,width:40,background:"linear-gradient(90deg,rgba(212,175,55,0.4),transparent)"}}/>
            </div>
          </div>

          {showPlay&&(
            <div style={{position:"relative",zIndex:1,animation:"fadeUp 1s both",
              display:"flex",flexDirection:"column",alignItems:"center",gap:10}}>
              <button onClick={()=>{play(0);setPhase("writeup");}} style={{
                display:"flex",alignItems:"center",gap:14,
                padding:"16px 52px",borderRadius:4,color:"#0A000F",
                fontWeight:600,fontSize:12,letterSpacing:"0.18em",textTransform:"uppercase",
                fontFamily:"'Montserrat',sans-serif",border:"none",cursor:"pointer",
                background:"linear-gradient(135deg,#C9A227,#D4AF37,#F0D060,#D4AF37)",
                backgroundSize:"300% 300%",animation:"shimmerBg 3s ease infinite",
                boxShadow:"0 0 60px rgba(212,175,55,0.35),0 4px 30px rgba(0,0,0,0.5)"}}>
                <span style={{fontSize:18}}>▶</span> Play &amp; Continue
              </button>
            </div>
          )}
        </div>
      )}

      {/* ════════════ WRITEUP ════════════ */}
      {phase==="writeup"&&(
        <div style={{position:"fixed",inset:0,zIndex:40,overflowY:"auto",display:"flex",
          alignItems:"center",justifyContent:"center",padding:"60px 28px",
          opacity:wIn?1:0,transition:"opacity 1.8s ease"}}>
          <div style={{maxWidth:680,width:"100%",textAlign:"center"}}>
            <p style={{color:"rgba(212,175,55,0.35)",fontSize:9,textTransform:"uppercase",
              letterSpacing:"0.5em",marginBottom:16,fontFamily:"'Montserrat',sans-serif"}}>
              ♪ Make You Feel My Love — Adele
            </p>
            <div style={{width:40,height:1,background:"rgba(212,175,55,0.3)",
              margin:"0 auto 52px"}}/>

            <div style={{position:"relative",marginBottom:60,textAlign:"left",
              fontFamily:"'Cormorant Garamond',serif",
              fontSize:"clamp(1.15rem,2.5vw,1.45rem)",
              lineHeight:2.1,color:"rgba(255,255,255,0.88)",
              fontStyle:"italic",fontWeight:300}}>
              <span style={{color:"#D4AF37",fontSize:"5em",lineHeight:0.15,
                float:"left",marginRight:"0.04em",marginTop:"0.2em",opacity:0.7}}>"</span>
              From the first day I met your brilliance to this very moment — it has been nothing short of spectacular. You carry a light that most people spend their whole lives searching for, and you don't even know it. Every conversation, every moment of depth, every quiet laugh — it has all been a privilege I hold with both hands. I don't take you lightly. I never have. You are one of the most genuinely remarkable people I have ever known — and I mean every single word of that.
              <span style={{color:"#D4AF37",fontSize:"5em",lineHeight:0,
                verticalAlign:"bottom",opacity:0.7}}>"</span>
            </div>

            <button onClick={()=>setPhase("photos")} style={{
              padding:"16px 60px",borderRadius:4,color:"#0A000F",fontWeight:600,
              fontSize:12,letterSpacing:"0.18em",textTransform:"uppercase",
              fontFamily:"'Montserrat',sans-serif",border:"none",cursor:"pointer",
              background:"linear-gradient(135deg,#C9A227,#D4AF37,#F0D060,#D4AF37)",
              backgroundSize:"300% 300%",animation:"shimmerBg 3s ease infinite",
              boxShadow:"0 0 40px rgba(212,175,55,0.25)"}}>
              Now let me show you something →
            </button>
          </div>
        </div>
      )}

      {/* ════════════ PHOTOS ════════════ */}
      {phase==="photos"&&(
        <div style={{position:"fixed",inset:0,zIndex:40,display:"flex",
          alignItems:"center",justifyContent:"center",padding:"20px 16px",overflowY:"auto"}}>
          <div ref={cardEl} style={{width:"100%",maxWidth:960,animation:"fadeUp 0.6s both"}}>

            {/* Song label */}
            <p style={{textAlign:"center",color:"rgba(212,175,55,0.35)",fontSize:9,
              textTransform:"uppercase",letterSpacing:"0.45em",marginBottom:14,
              fontFamily:"'Montserrat',sans-serif"}}>
              ♪ &nbsp;{SONG_NAMES[songIdx]}
            </p>

            {/* Progress dots */}
            <div style={{display:"flex",justifyContent:"center",gap:8,marginBottom:20}}>
              {Array.from({length:8}).map((_,i)=>(
                <div key={i} style={{height:2,borderRadius:999,
                  transition:"all 0.5s cubic-bezier(.34,1.56,.64,1)",
                  width:i===photoIdx?32:6,
                  background:i===photoIdx?"#D4AF37":i<photoIdx?"rgba(212,175,55,0.25)":"rgba(255,255,255,0.08)"}}/>
              ))}
            </div>

            {/* Card */}
            <div style={{
              borderRadius:8,overflow:"hidden",
              ...glassCard,
              display:"flex",
              flexDirection:wide?"row":"column" as any,
              minHeight:wide?520:"auto",
            }}>
              {/* Image side */}
              <div style={{position:"relative",flexShrink:0,
                width:wide?"45%":"100%",
                height:wide?"auto":"min(62vw,360px)",
                minHeight:wide?520:"auto"}}>
                <img src={PHOTOS[photoIdx]} alt="" style={{
                  width:"100%",height:"100%",objectFit:"cover",display:"block"}}/>
                {/* Gradient overlay */}
                <div style={{position:"absolute",inset:0,
                  background:wide
                    ?"linear-gradient(to right,transparent 50%,rgba(10,0,20,0.85) 100%)"
                    :"linear-gradient(to top,rgba(10,0,20,0.9) 0%,rgba(10,0,20,0.05) 50%,transparent 100%)"}}/>
                {/* Gold shimmer bar on image edge */}
                {wide&&<div style={{position:"absolute",top:0,right:0,bottom:0,width:1,
                  background:"linear-gradient(180deg,transparent,rgba(212,175,55,0.3),transparent)"}}/>}
                {/* Counter */}
                <div style={{position:"absolute",top:16,left:16,
                  padding:"4px 14px",borderRadius:2,
                  background:"rgba(0,0,0,0.6)",backdropFilter:"blur(10px)",
                  color:"rgba(212,175,55,0.6)",fontSize:10,
                  fontFamily:"'Montserrat',sans-serif",letterSpacing:"0.1em"}}>
                  {String(photoIdx+1).padStart(2,"0")} / 08
                </div>
                {/* Mobile title */}
                {!wide&&(
                  <div style={{position:"absolute",bottom:0,left:0,right:0,padding:"0 24px 22px"}}>
                    <h3 style={{color:"white",fontWeight:400,margin:0,letterSpacing:"0.03em",
                      fontFamily:"'Cormorant Garamond',serif",
                      fontSize:"clamp(1.2rem,4.5vw,1.6rem)",
                      textShadow:"0 2px 20px rgba(0,0,0,0.9)"}}>
                      {PHOTO_WRITEUPS[photoIdx].title}
                    </h3>
                  </div>
                )}
              </div>

              {/* Text side */}
              <div style={{flex:1,display:"flex",flexDirection:"column",
                justifyContent:"space-between",padding:wide?"48px 52px":"28px 26px"}}>
                <div>
                  {/* Desktop title */}
                  {wide&&(
                    <>
                      <p style={{color:"rgba(212,175,55,0.5)",fontSize:9,margin:"0 0 10px",
                        textTransform:"uppercase",letterSpacing:"0.4em",
                        fontFamily:"'Montserrat',sans-serif"}}>
                        {String(photoIdx+1).padStart(2,"0")} of 08
                      </p>
                      <h3 style={{color:"white",fontWeight:400,margin:"0 0 4px",
                        fontFamily:"'Cormorant Garamond',serif",letterSpacing:"0.03em",
                        fontSize:"clamp(1.4rem,2vw,1.9rem)"}}>
                        {PHOTO_WRITEUPS[photoIdx].title}
                      </h3>
                      <div style={{width:40,height:1,
                        background:"linear-gradient(90deg,rgba(212,175,55,0.5),transparent)",
                        marginBottom:22}}/>
                    </>
                  )}
                  <p style={{color:"rgba(255,255,255,0.72)",margin:0,
                    fontFamily:"'Cormorant Garamond',serif",fontWeight:300,
                    fontStyle:"italic",
                    fontSize:"clamp(1rem,1.6vw,1.18rem)",lineHeight:2.1}}>
                    {PHOTO_WRITEUPS[photoIdx].text}
                  </p>
                </div>

                {/* Nav */}
                <div style={{display:"flex",gap:10,marginTop:36}}>
                  {photoIdx>0&&(
                    <button onClick={()=>nav(-1)} style={{flex:1,padding:"14px",borderRadius:4,
                      color:"rgba(212,175,55,0.5)",fontFamily:"'Montserrat',sans-serif",
                      fontSize:11,letterSpacing:"0.12em",textTransform:"uppercase",
                      background:"transparent",border:"1px solid rgba(212,175,55,0.18)",
                      cursor:"pointer",fontWeight:500}}>
                      ← Back
                    </button>
                  )}
                  <button onClick={()=>nav(1)} style={{
                    flex:2,padding:"14px",borderRadius:4,
                    color:isPrimary?"#0A000F":"rgba(255,255,255,0.7)",
                    fontFamily:"'Montserrat',sans-serif",fontSize:11,
                    letterSpacing:"0.12em",textTransform:"uppercase",
                    fontWeight:600,cursor:"pointer",border:"none",
                    background:isPrimary
                      ?"linear-gradient(135deg,#C9A227,#D4AF37,#F0D060,#D4AF37)"
                      :"rgba(255,255,255,0.05)",
                    backgroundSize:"300% 300%",
                    animation:isPrimary?"shimmerBg 3s ease infinite":"none",
                    ...(isPrimary
                      ?{boxShadow:"0 0 30px rgba(212,175,55,0.3)"}
                      :{border:"1px solid rgba(255,255,255,0.1)"}) as any,
                  }}>
                    {btnLabel}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ════════════ VISION ════════════ */}
      {phase==="vision"&&(
        <div style={{position:"fixed",inset:0,zIndex:40,overflowY:"auto",
          opacity:vIn?1:0,transition:"opacity 2.2s ease"}}>
          <div style={{minHeight:"100%",display:"flex",flexDirection:"column",
            alignItems:"center",justifyContent:"center",padding:"80px 28px"}}>
            <div style={{position:"fixed",inset:0,pointerEvents:"none",
              background:"radial-gradient(ellipse at 50% 20%,rgba(212,175,55,0.07) 0%,rgba(130,100,255,0.05) 40%,transparent 65%)"}}/>

            <p style={{color:"rgba(212,175,55,0.35)",fontSize:9,textTransform:"uppercase",
              letterSpacing:"0.5em",marginBottom:20,fontFamily:"'Montserrat',sans-serif"}}>
              ♪ &nbsp;Experience — Ludovico Einaudi
            </p>
            <div style={{width:40,height:1,background:"rgba(212,175,55,0.25)",
              margin:"0 auto 36px"}}/>

            <h2 style={{fontWeight:300,textAlign:"center",margin:"0 0 48px",
              fontFamily:"'Cormorant Garamond',serif",letterSpacing:"0.08em",
              fontSize:"clamp(3rem,9vw,6rem)",
              background:"linear-gradient(135deg,#D4AF37,#ff6eb4,#a29bfe,#D4AF37)",
              backgroundSize:"200% 200%",
              WebkitBackgroundClip:"text",WebkitTextFillColor:"transparent",
              backgroundClip:"text",
              animation:"shimmerBg 5s ease infinite",
              filter:"drop-shadow(0 0 40px rgba(212,175,55,0.4))"}}>
              What I envision of you
            </h2>

            {/* Vision image */}
            <div style={{width:"100%",maxWidth:400,borderRadius:8,overflow:"hidden",
              marginBottom:52,animation:"goldPulse 4s ease-in-out infinite",
              border:"1px solid rgba(212,175,55,0.2)",
              boxShadow:"0 40px 120px rgba(0,0,0,0.6),0 0 60px rgba(212,175,55,0.1)"}}>
              <img src="/photos/vision.png" alt="Vision"
                style={{width:"100%",maxHeight:480,objectFit:"cover",display:"block"}}/>
            </div>

            {/* Vision text */}
            <div style={{maxWidth:560,textAlign:"center",marginBottom:72,
              fontFamily:"'Cormorant Garamond',serif",fontWeight:300,fontStyle:"italic",
              fontSize:"clamp(1.05rem,2.4vw,1.28rem)",
              color:"rgba(255,255,255,0.82)",lineHeight:2.1}}>
              <span style={{color:"#D4AF37",fontSize:"3.5em",lineHeight:0.25,
                float:"left",marginRight:"0.05em",marginTop:"0.22em",opacity:0.7}}>"</span>
              {VISION_TEXT}
              <span style={{color:"#D4AF37",fontSize:"3.5em",lineHeight:0,
                verticalAlign:"bottom",opacity:0.7}}>"</span>
            </div>

            {/* Closing */}
            <div style={{textAlign:"center",paddingTop:48,width:"100%",maxWidth:440}}>
              <div style={{width:60,height:1,background:"linear-gradient(90deg,transparent,rgba(212,175,55,0.3),transparent)",
                margin:"0 auto 32px"}}/>
              <p style={{color:"rgba(212,175,55,0.35)",fontSize:9,textTransform:"uppercase",
                letterSpacing:"0.5em",marginBottom:18,
                fontFamily:"'Montserrat',sans-serif"}}>
                — happy birthday, pumpkin 🎃 —
              </p>
              <p style={{fontFamily:"'Cormorant Garamond',serif",fontWeight:300,color:"white",
                margin:"0 0 20px",letterSpacing:"0.05em",
                fontSize:"clamp(1.5rem,4.5vw,2.4rem)",
                textShadow:"0 0 60px rgba(212,175,55,0.5)"}}>
                With everything I've got — always.
              </p>
              <div style={{color:"#D4AF37",fontSize:"2.8rem",
                animation:"floatUp 2s ease-in-out infinite",
                filter:"drop-shadow(0 0 20px rgba(212,175,55,0.6))"}}>♥</div>
            </div>
          </div>
        </div>
      )}
    </main>
    </>
  );
}