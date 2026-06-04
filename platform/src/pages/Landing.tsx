import { useEffect, useLayoutEffect, useRef, useState, useCallback } from 'react'
import { useNavigate } from 'react-router-dom'

/** Cloudinary hero — compressed + capped resolution for smooth autoplay */
const HERO_VIDEO = {
  poster:
    'https://res.cloudinary.com/draxyhehv/video/upload/so_0,q_auto:good,w_1280,c_limit/Sheroz_-_4AM_TRAILER_1_hthufz.jpg',
  mobile:
    'https://res.cloudinary.com/draxyhehv/video/upload/q_auto:eco,w_854,c_limit,f_mp4/Sheroz_-_4AM_TRAILER_1_hthufz.mp4',
  desktop:
    'https://res.cloudinary.com/draxyhehv/video/upload/q_auto:eco,w_1280,c_limit,f_mp4/Sheroz_-_4AM_TRAILER_1_hthufz.mp4',
}

const LANDING_CSS = `
  .landing-wrapper *,.landing-wrapper *::before,.landing-wrapper *::after{margin:0;padding:0;box-sizing:border-box}
  :root{
    --black:#000;--white:#fff;
    --g50:#fafafa;--g100:#f5f5f5;--g200:#e5e5e5;--g300:#d4d4d4;--g400:#a3a3a3;
    --g500:#737373;--g600:#525252;--g700:#404040;--g800:#262626;--g900:#171717;--g950:#0a0a0a;
    --glass:rgba(255,255,255,0.035);--gborder:rgba(255,255,255,0.08);
    --gstrong:rgba(255,255,255,0.06);--ghover:rgba(255,255,255,0.1);
    --page-pad:clamp(20px,5vw,48px);
    --section-y:clamp(80px,10vw,140px);
    --nav-h:72px;
  }

  /* ─── Splash Screen ─── */
  .splash-screen{position:fixed;inset:0;z-index:9999;background:#fff;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:max(24px,env(safe-area-inset-top)) max(20px,env(safe-area-inset-right)) max(24px,env(safe-area-inset-bottom)) max(20px,env(safe-area-inset-left));transition:opacity 0.8s cubic-bezier(0.4,0,0.2,1)}
  .splash-screen.splash-exit{opacity:0}
  .splash-ascii-wrap{position:relative;max-width:92vw;overflow:hidden}
  .splash-ascii-wrap pre{font-family:'JetBrains Mono','Courier New',monospace;font-size:clamp(8px,1.1vw,12px);line-height:1.25;letter-spacing:0.05em;margin:0;padding:0;user-select:none}
  .splash-title{font-family:'Space Grotesk',sans-serif;font-size:clamp(12px,1.8vw,18px);font-weight:700;text-transform:uppercase;letter-spacing:10px;color:#111;margin-top:40px;opacity:0;transition:opacity 0.6s ease,transform 0.6s ease;transform:translateY(8px);position:relative}
  .splash-title.show{opacity:1;transform:translateY(0)}
  .splash-title-wrap{position:relative}
  .splash-title-canvas{position:absolute;top:0;left:50%;transform:translateX(-50%);pointer-events:none}

  /* ─── Film Grain Overlay ─── */
  .landing-wrapper::after{content:'';position:fixed;inset:0;z-index:99;pointer-events:none;opacity:0.035;background-image:url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E");background-repeat:repeat;background-size:128px 128px}

  /* ─── Scroll-triggered effects ─── */
  .landing-wrapper .parallax-video{transition:transform 0.1s linear}
  .landing-wrapper .scale-in{opacity:0;transform:scale(0.9);transition:opacity 0.8s cubic-bezier(0.16,1,0.3,1),transform 0.8s cubic-bezier(0.16,1,0.3,1)}
  .landing-wrapper .scale-in.visible{opacity:1;transform:scale(1)}
  .landing-wrapper .slide-left{opacity:0;transform:translateX(-60px);transition:opacity 0.8s ease,transform 0.8s ease}
  .landing-wrapper .slide-left.visible{opacity:1;transform:translateX(0)}
  .landing-wrapper .slide-right{opacity:0;transform:translateX(60px);transition:opacity 0.8s ease,transform 0.8s ease}
  .landing-wrapper .slide-right.visible{opacity:1;transform:translateX(0)}
  .landing-wrapper .blur-in{opacity:0;filter:blur(10px);transition:opacity 0.8s ease,filter 0.8s ease}
  .landing-wrapper .blur-in.visible{opacity:1;filter:blur(0)}

  /* Section divider glow lines */
  .landing-wrapper .section-glow{position:relative}
  .landing-wrapper .section-glow::before{content:'';position:absolute;top:0;left:10%;right:10%;height:1px;background:linear-gradient(90deg,transparent,rgba(255,255,255,0.15),transparent)}

  .landing-wrapper{font-family:'Inter',system-ui,sans-serif;color:var(--white);line-height:1.6;-webkit-font-smoothing:antialiased;overflow-x:hidden;scroll-behavior:smooth;-webkit-text-size-adjust:100%;text-size-adjust:100%}
  .landing-wrapper img,.landing-wrapper svg,.landing-wrapper video{max-width:100%}
  .landing-wrapper ::selection{background:rgba(255,255,255,0.15)}
  .landing-wrapper .container{max-width:1200px;margin:0 auto;padding-left:max(var(--page-pad),env(safe-area-inset-left));padding-right:max(var(--page-pad),env(safe-area-inset-right))}

  /* ─── Glass ─── */
  .landing-wrapper .glass{background:var(--glass);backdrop-filter:blur(24px) saturate(1.2);-webkit-backdrop-filter:blur(24px) saturate(1.2);border:1px solid var(--gborder);border-radius:20px}
  .landing-wrapper .glass-strong{background:var(--gstrong);backdrop-filter:blur(32px) saturate(1.3);-webkit-backdrop-filter:blur(32px) saturate(1.3);border:1px solid rgba(255,255,255,0.1);border-radius:20px}

  /* ─── Nav ─── */
  .landing-wrapper nav{position:fixed;top:0;left:0;right:0;z-index:100;padding:env(safe-area-inset-top,0) max(var(--page-pad),env(safe-area-inset-right)) 0 max(var(--page-pad),env(safe-area-inset-left));transition:all 0.4s}
  .landing-wrapper .nav-inner{display:flex;align-items:center;justify-content:space-between;height:var(--nav-h);border-bottom:1px solid transparent;transition:border-color 0.4s}
  .landing-wrapper .nav-scrolled .nav-inner{border-bottom-color:var(--gborder)}
  .landing-wrapper .nav-scrolled{background:rgba(0,0,0,0.85);backdrop-filter:blur(24px)}
  .landing-wrapper .nav-logo{display:flex;align-items:center;gap:10px;text-decoration:none}
  .landing-wrapper .nav-logo img{height:28px;width:28px;object-fit:contain;filter:invert(1)}
  .landing-wrapper .nav-logo span{font-family:'Space Grotesk',sans-serif;font-size:14px;font-weight:700;color:var(--white);letter-spacing:3px;text-transform:uppercase}
  .landing-wrapper .nav-links{display:flex;align-items:center;gap:36px}
  .landing-wrapper .nav-links a{font-size:13px;font-weight:500;color:var(--g400);text-decoration:none;text-transform:uppercase;letter-spacing:1.5px;transition:color 0.3s}
  .landing-wrapper .nav-links a:hover{color:var(--white)}
  .landing-wrapper .nav-cta{font-size:12px;font-weight:600;color:var(--black);background:var(--white);border:none;padding:10px 24px;border-radius:100px;cursor:pointer;text-transform:uppercase;letter-spacing:1.5px;transition:all 0.3s;text-decoration:none}
  .landing-wrapper .nav-cta:hover{background:var(--g200);transform:translateY(-1px)}
  .landing-wrapper .nav-mobile-btn{display:none;background:none;border:1px solid var(--gborder);color:var(--white);padding:10px 18px;min-height:44px;min-width:44px;font-size:12px;font-weight:600;cursor:pointer;text-transform:uppercase;letter-spacing:1.5px;border-radius:8px}

  /* ─── Per-section scroll color transition ─── */
  .landing-wrapper .hero-video-bg video,
  .landing-wrapper .video-moment video,
  .landing-wrapper .ds-bg video,
  .landing-wrapper .about-bg video,
  .landing-wrapper .services-bg video,
  .landing-wrapper .featured-bg video,
  .landing-wrapper .contact-bg video{
    transition: filter 1.2s cubic-bezier(0.25, 0.46, 0.45, 0.94) !important;
  }
  .landing-wrapper .hero.section-color .hero-video-bg video{filter:brightness(0.5) contrast(1.15) saturate(1.1)}
  .landing-wrapper .video-moment.section-color video{filter:brightness(0.45) contrast(1.15) saturate(1.1)}
  .landing-wrapper .data-sources-section.section-color .ds-bg video{filter:brightness(0.2) contrast(1.15) saturate(1.1)}
  .landing-wrapper .about-section.section-color .about-bg video{filter:brightness(0.25) contrast(1.15) saturate(1.1)}
  .landing-wrapper .services-section.section-color .services-bg video{filter:brightness(0.25) contrast(1.15) saturate(1.1)}
  .landing-wrapper .featured-section.section-color .featured-bg video{filter:brightness(0.2) contrast(1.15) saturate(1.1)}

  /* Overlay menu */
  .landing-wrapper .overlay-menu{position:fixed;inset:0;background:rgba(0,0,0,0.97);backdrop-filter:blur(40px);z-index:200;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:28px;opacity:0;pointer-events:none;transition:opacity 0.4s}
  .landing-wrapper .overlay-menu.open{opacity:1;pointer-events:all}
  .landing-wrapper .overlay-menu a{font-family:'Space Grotesk',sans-serif;font-size:clamp(28px,5vw,56px);font-weight:600;color:var(--g500);text-decoration:none;text-transform:uppercase;letter-spacing:2px;transition:color 0.3s}
  .landing-wrapper .overlay-menu a:hover{color:var(--white)}
  .landing-wrapper .overlay-close{position:absolute;top:24px;right:32px;background:none;border:none;color:var(--g500);font-size:36px;cursor:pointer;line-height:1}

  /* ─── Reveal ─── */
  .landing-wrapper .reveal{opacity:0;transform:translateY(30px);transition:opacity 0.7s cubic-bezier(0.16,1,0.3,1),transform 0.7s cubic-bezier(0.16,1,0.3,1)}
  .landing-wrapper .reveal.visible{opacity:1;transform:translateY(0)}
  .landing-wrapper .rd1{transition-delay:.1s}.landing-wrapper .rd2{transition-delay:.2s}.landing-wrapper .rd3{transition-delay:.3s}.landing-wrapper .rd4{transition-delay:.4s}

  /* ─── HERO ─── */
  .landing-wrapper .hero{position:relative;min-height:100vh;min-height:100svh;overflow:hidden;display:flex;align-items:center;justify-content:center;background:#000}
  .landing-wrapper .hero-video-bg{position:absolute;inset:0;z-index:0;overflow:hidden}
  .landing-wrapper .hero-video-bg::after{content:'';position:absolute;inset:0;background:linear-gradient(to bottom,rgba(0,0,0,0.12),rgba(0,0,0,0.34));pointer-events:none}
  .landing-wrapper .hero-video-bg video{position:absolute;inset:0;display:block;width:100%;height:100%;object-fit:cover;object-position:center center;filter:grayscale(1) brightness(0.4) contrast(1.1);transform:translateZ(0) scale(1.01);backface-visibility:hidden;opacity:0;transition:opacity 0.5s ease,filter 1.2s cubic-bezier(0.25,0.46,0.45,0.94)}
  .landing-wrapper .hero-video-bg.is-ready video{opacity:1}
  .landing-wrapper .hero-glass-grid{position:absolute;inset:0;z-index:1;display:grid;grid-template-columns:1.3fr 0.7fr 1fr;grid-template-rows:1.2fr 0.8fr;gap:1px}
  .landing-wrapper .hero-glass-cell{position:relative;overflow:hidden;border:1px solid rgba(255,255,255,0.06);background:rgba(255,255,255,0.03);backdrop-filter:blur(6px) saturate(1.15);-webkit-backdrop-filter:blur(6px) saturate(1.15);transition:background 0.5s ease,border-color 0.5s ease}
  .landing-wrapper .hero-glass-cell:hover{background:rgba(255,255,255,0.06);border-color:rgba(255,255,255,0.12)}
  .landing-wrapper .hero-content{position:absolute;inset:0;z-index:2;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;padding:24px;pointer-events:none}
  .landing-wrapper .hero-content>*{pointer-events:auto}
  .landing-wrapper .hero-logo-mark{width:64px;height:64px;margin-bottom:24px;filter:invert(1);opacity:0.9}
  .landing-wrapper .hero-badge{font-size:11px;font-weight:600;text-transform:uppercase;letter-spacing:5px;color:rgba(255,255,255,0.45);margin-bottom:24px;display:flex;align-items:center;gap:12px;justify-content:center}
  .landing-wrapper .hero-badge::before,.landing-wrapper .hero-badge::after{content:'';width:24px;height:1px;background:rgba(255,255,255,0.2)}
  .landing-wrapper .hero-title{font-family:'Space Grotesk',sans-serif;font-size:clamp(52px,11vw,140px);font-weight:700;text-transform:uppercase;line-height:0.9;letter-spacing:-2px}
  .landing-wrapper .hero-title-line{display:block}
  .landing-wrapper .hero-title-outline{-webkit-text-stroke:1.5px rgba(255,255,255,0.9);color:transparent}
  .landing-wrapper .hero-ai-tag{display:inline-flex;align-items:center;gap:8px;margin-top:24px;padding:8px 20px;border-radius:100px;background:rgba(255,255,255,0.06);backdrop-filter:blur(12px);border:1px solid rgba(255,255,255,0.1);font-size:11px;font-weight:600;text-transform:uppercase;letter-spacing:3px;color:rgba(255,255,255,0.6)}
  .landing-wrapper .hero-ai-tag .ai-dot{width:6px;height:6px;border-radius:50%;background:var(--white);animation:aiPulse 2s ease-in-out infinite}
  @keyframes aiPulse{0%,100%{opacity:1;transform:scale(1)}50%{opacity:0.3;transform:scale(0.8)}}
  .landing-wrapper .hero-sub{font-size:15px;color:rgba(255,255,255,0.4);margin-top:20px;max-width:min(460px,100%);line-height:1.8}
  .landing-wrapper .hero-cta-row{display:flex;gap:16px;margin-top:28px;flex-wrap:wrap;justify-content:center}
  .landing-wrapper .btn-white{background:var(--white);color:var(--black);border:none;padding:14px 36px;font-family:'Inter',sans-serif;font-weight:600;font-size:13px;border-radius:100px;cursor:pointer;text-transform:uppercase;letter-spacing:1.5px;transition:all 0.3s}
  .landing-wrapper .btn-white:hover{transform:translateY(-2px);box-shadow:0 8px 32px rgba(255,255,255,0.15)}
  .landing-wrapper .btn-glass{background:rgba(255,255,255,0.08);backdrop-filter:blur(12px);color:var(--white);border:1px solid rgba(255,255,255,0.12);padding:14px 36px;font-family:'Inter',sans-serif;font-weight:600;font-size:13px;border-radius:100px;cursor:pointer;text-transform:uppercase;letter-spacing:1.5px;transition:all 0.3s}
  .landing-wrapper .btn-glass:hover{background:rgba(255,255,255,0.15);border-color:rgba(255,255,255,0.25);transform:translateY(-2px)}

  /* ─── Section Base ─── */
  .landing-wrapper .section{padding:var(--section-y) 0}
  .landing-wrapper .section-label{font-size:11px;font-weight:600;text-transform:uppercase;letter-spacing:4px;color:var(--g500);margin-bottom:16px}
  .landing-wrapper .section-title{font-family:'Space Grotesk',sans-serif;font-size:clamp(32px,5vw,56px);font-weight:700;text-transform:uppercase;letter-spacing:-1px;margin-bottom:16px;line-height:1}
  .landing-wrapper .section-desc{font-size:15px;color:var(--g500);max-width:min(560px,100%);line-height:1.8;margin-bottom:56px}

  /* ─── Video Moment ─── */
  .landing-wrapper .video-moment{position:relative;height:80vh;min-height:500px;overflow:hidden}
  .landing-wrapper .video-moment video{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;filter:grayscale(1) brightness(0.35) contrast(1.15)}
  .landing-wrapper .video-moment-overlay{position:absolute;inset:0;background:linear-gradient(to bottom,rgba(0,0,0,0.1),rgba(0,0,0,0.6))}
  .landing-wrapper .video-moment-caption{position:absolute;bottom:32px;left:32px;right:32px;display:flex;align-items:flex-end;justify-content:space-between;gap:24px;z-index:2;opacity:0;transform:translateY(20px);transition:opacity 0.6s ease,transform 0.6s ease}
  .landing-wrapper .video-moment.visible .video-moment-caption{opacity:1;transform:translateY(0)}
  .landing-wrapper .video-moment-caption-glass{background:rgba(255,255,255,0.06);backdrop-filter:blur(24px) saturate(1.3);-webkit-backdrop-filter:blur(24px) saturate(1.3);border:1px solid rgba(255,255,255,0.1);border-radius:16px;padding:20px 28px;max-width:480px}
  .landing-wrapper .vmc-title{font-family:'Space Grotesk',sans-serif;font-size:18px;font-weight:700;text-transform:uppercase;letter-spacing:0.5px;margin-bottom:4px}
  .landing-wrapper .vmc-meta{font-size:12px;color:var(--g400);font-weight:500}
  .landing-wrapper .vmc-desc{font-size:13px;color:rgba(255,255,255,0.5);line-height:1.6;margin-top:8px}
  .landing-wrapper .video-moment-badge{font-size:10px;font-weight:600;text-transform:uppercase;letter-spacing:3px;color:var(--g500);padding:10px 18px;border:1px solid rgba(255,255,255,0.1);border-radius:100px;background:rgba(255,255,255,0.04);backdrop-filter:blur(12px);white-space:nowrap;flex-shrink:0}

  /* ─── Data Sources Section (replaces AI Banner + Pipeline top) ─── */
  .landing-wrapper .data-sources-section{padding:var(--section-y) 0;position:relative;overflow:hidden}
  .landing-wrapper .data-sources-section .container{position:relative;z-index:2}
  .landing-wrapper .ds-bg{position:absolute;inset:0;z-index:0}
  .landing-wrapper .ds-bg video{width:100%;height:100%;object-fit:cover;filter:grayscale(1) brightness(0.15) contrast(1.1);transition:filter 1.2s cubic-bezier(0.25, 0.46, 0.45, 0.94)}
  /* section-color override is in the transition section above */
  .landing-wrapper .ds-layout{display:grid;grid-template-columns:auto 1fr auto;gap:0;align-items:center}
  .landing-wrapper .ds-agent{display:flex;flex-direction:column;align-items:center;gap:12px;padding:24px}
  .landing-wrapper .ds-agent-icon{width:72px;height:72px;border-radius:50%;background:rgba(255,255,255,0.06);border:2px solid rgba(74,222,128,0.3);display:flex;align-items:center;justify-content:center;animation:nodePulse 2s ease-in-out infinite}
  .landing-wrapper .ds-agent-icon img{width:36px;height:36px;filter:invert(1);opacity:0.9}
  .landing-wrapper .ds-agent-label{font-family:'Space Grotesk',sans-serif;font-size:12px;font-weight:700;text-transform:uppercase;letter-spacing:2px;color:var(--g400);text-align:center}
  .landing-wrapper .ds-agent-sublabel{font-family:'JetBrains Mono',monospace;font-size:9px;color:#4ade80;text-transform:uppercase;letter-spacing:1px}
  .landing-wrapper .ds-center{display:flex;flex-direction:column;align-items:center;gap:16px;padding:0 24px}
  .landing-wrapper .ds-lines-and-sources{display:flex;align-items:center;gap:0;width:100%}
  .landing-wrapper .ds-connect-lines-left{display:flex;flex-direction:column;gap:8px;width:40px;flex-shrink:0}
  .landing-wrapper .ds-connect-line{height:2px;background:linear-gradient(90deg,rgba(74,222,128,0.4),rgba(74,222,128,0.15));border-radius:2px;position:relative;overflow:hidden}
  .landing-wrapper .ds-connect-line::after{content:'';position:absolute;inset:0;background:linear-gradient(90deg,#4ade80,transparent);animation:flowPulse 2s ease-in-out infinite}
  .landing-wrapper .ds-sources-grid{display:grid;grid-template-columns:1fr 1fr 1fr;gap:10px;flex:1}
  .landing-wrapper .ds-source-card{display:flex;align-items:center;gap:10px;padding:12px 14px;border-radius:12px;border:1px solid var(--gborder);background:rgba(255,255,255,0.03);backdrop-filter:blur(16px);transition:all 0.5s cubic-bezier(0.16,1,0.3,1);opacity:0;transform:translateX(-12px)}
  .landing-wrapper .ds-source-card.active{opacity:1;transform:translateX(0);border-color:rgba(255,255,255,0.15);background:rgba(255,255,255,0.05)}
  .landing-wrapper .ds-source-icon{width:32px;height:32px;border-radius:8px;background:rgba(255,255,255,0.06);display:flex;align-items:center;justify-content:center;flex-shrink:0}
  .landing-wrapper .ds-source-name{font-size:12px;font-weight:600;white-space:nowrap}
  .landing-wrapper .ds-source-status{font-family:'JetBrains Mono',monospace;font-size:9px;color:var(--g600);transition:color 0.3s}
  .landing-wrapper .ds-source-card.active .ds-source-status{color:#4ade80}
  .landing-wrapper .ds-flow-connector{display:flex;align-items:center;justify-content:center;padding:24px 0}
  .landing-wrapper .ds-flow-line{height:2px;flex:1;background:linear-gradient(90deg,transparent,rgba(74,222,128,0.3),rgba(74,222,128,0.6));border-radius:2px;position:relative;overflow:hidden}
  .landing-wrapper .ds-flow-line::after{content:'';position:absolute;inset:0;background:linear-gradient(90deg,transparent,#4ade80,transparent);animation:flowPulse 2s ease-in-out infinite}
  @keyframes flowPulse{0%{transform:translateX(-100%)}100%{transform:translateX(100%)}}
  .landing-wrapper .ds-flow-node{width:48px;height:48px;border-radius:50%;background:rgba(74,222,128,0.1);border:1px solid rgba(74,222,128,0.3);display:flex;align-items:center;justify-content:center;flex-shrink:0;font-size:18px;animation:nodePulse 2s ease-in-out infinite}
  @keyframes nodePulse{0%,100%{box-shadow:0 0 0 0 rgba(74,222,128,0.2)}50%{box-shadow:0 0 0 12px rgba(74,222,128,0)}}
  .landing-wrapper .ds-connect-lines-right{display:flex;flex-direction:column;gap:8px;width:40px;flex-shrink:0}
  .landing-wrapper .ds-connect-line-r{height:2px;background:linear-gradient(90deg,rgba(74,222,128,0.15),rgba(34,211,238,0.4));border-radius:2px;position:relative;overflow:hidden}
  .landing-wrapper .ds-connect-line-r::after{content:'';position:absolute;inset:0;background:linear-gradient(90deg,transparent,#22d3ee);animation:flowPulse 2s ease-in-out infinite 0.5s}
  .landing-wrapper .ds-right{display:flex;flex-direction:column;align-items:center;padding:0 8px}

  /* Release status card (kept from pipeline) */
  .landing-wrapper .release-status{border-radius:20px;border:1px solid var(--gborder);background:rgba(255,255,255,0.03);backdrop-filter:blur(24px);overflow:hidden;padding:32px}
  .landing-wrapper .release-status-header{display:flex;align-items:center;gap:14px;margin-bottom:24px}
  .landing-wrapper .release-status-art{width:52px;height:52px;border-radius:12px;background:rgba(255,255,255,0.08);display:flex;align-items:center;justify-content:center;font-size:22px}
  .landing-wrapper .release-status-title{font-family:'Space Grotesk',sans-serif;font-size:17px;font-weight:700}
  .landing-wrapper .release-status-artist{font-size:13px;color:var(--g500);font-weight:500}
  .landing-wrapper .release-status-progress{height:4px;border-radius:4px;background:rgba(255,255,255,0.06);margin-bottom:24px;overflow:hidden}
  .landing-wrapper .release-status-bar{height:100%;border-radius:4px;background:linear-gradient(90deg,#4ade80,#22d3ee);width:0%;transition:width 1s cubic-bezier(0.16,1,0.3,1)}
  .landing-wrapper .status-steps{display:flex;flex-direction:column;gap:14px}
  .landing-wrapper .status-step{display:flex;align-items:center;gap:14px;opacity:0;transform:translateX(-10px);transition:all 0.4s}
  .landing-wrapper .status-step.active{opacity:1;transform:translateX(0)}
  .landing-wrapper .status-step-dot{width:28px;height:28px;border-radius:50%;border:1px solid var(--gborder);display:flex;align-items:center;justify-content:center;flex-shrink:0;font-size:12px;transition:all 0.3s}
  .landing-wrapper .status-step.active .status-step-dot{border-color:#4ade80;background:rgba(74,222,128,0.1);color:#4ade80}
  .landing-wrapper .status-step-text{font-size:13px;font-weight:500;color:var(--g400)}
  .landing-wrapper .status-step.active .status-step-text{color:var(--white)}
  .landing-wrapper .status-step-time{font-size:11px;color:var(--g600);margin-left:auto;white-space:nowrap}

  /* ─── About ─── */
  .landing-wrapper .about-section{position:relative;overflow:hidden}
  .landing-wrapper .about-section .container{position:relative;z-index:2}
  .landing-wrapper .about-bg{position:absolute;inset:0;z-index:0}
  .landing-wrapper .about-bg video{width:100%;height:100%;object-fit:cover;filter:grayscale(1) brightness(0.18) contrast(1.1)}
  .landing-wrapper .about-grid{display:grid;grid-template-columns:1fr 1fr;gap:64px;align-items:start}
  .landing-wrapper .about-text{font-size:15px;color:var(--g400);line-height:1.9;margin-bottom:20px}
  .landing-wrapper .about-values{display:flex;flex-direction:column;gap:12px;margin-top:32px}
  .landing-wrapper .about-value{display:flex;align-items:center;gap:12px;font-size:13px;font-weight:500;color:var(--g300)}
  .landing-wrapper .about-value::before{content:'';width:6px;height:6px;border-radius:50%;background:var(--white);flex-shrink:0}
  .landing-wrapper .about-stats-grid{display:grid;grid-template-columns:1fr 1fr;gap:16px}
  .landing-wrapper .about-stat-card{padding:32px;text-align:center}
  .landing-wrapper .about-stat-num{font-family:'Space Grotesk',sans-serif;font-size:36px;font-weight:700;margin-bottom:4px}
  .landing-wrapper .about-stat-label{font-size:11px;font-weight:600;text-transform:uppercase;letter-spacing:2px;color:var(--g500)}

  /* ─── Services ─── */
  .landing-wrapper .services-section{position:relative;overflow:hidden;background:#fff;color:#111}
  .landing-wrapper .services-section .section-label{color:#888}
  .landing-wrapper .services-section .section-title{color:#111}
  .landing-wrapper .services-section .section-desc{color:#666}
  .landing-wrapper .services-section .service-card{background:rgba(0,0,0,0.03);border:1px solid rgba(0,0,0,0.08);backdrop-filter:none;-webkit-backdrop-filter:none}
  .landing-wrapper .services-section .service-card:hover{background:rgba(0,0,0,0.06)}
  .landing-wrapper .services-section .service-title{color:#111}
  .landing-wrapper .services-section .service-desc{color:#555}
  .landing-wrapper .services-section .service-icon{background:rgba(0,0,0,0.05);color:#333}
  .landing-wrapper .services-section .container{position:relative;z-index:2}
  .landing-wrapper .services-bg{position:absolute;inset:0;z-index:0}
  .landing-wrapper .services-bg video{width:100%;height:100%;object-fit:cover;filter:grayscale(1) brightness(0.18) contrast(1.1)}
  .landing-wrapper .services-grid{display:grid;grid-template-columns:repeat(4,1fr);gap:16px}
  .landing-wrapper .service-card{padding:36px 28px;transition:all 0.4s cubic-bezier(0.16,1,0.3,1)}
  .landing-wrapper .service-card:hover{background:var(--ghover);transform:translateY(-4px)}
  .landing-wrapper .service-icon{width:48px;height:48px;border-radius:14px;background:rgba(255,255,255,0.05);display:flex;align-items:center;justify-content:center;margin-bottom:24px}
  .landing-wrapper .service-title{font-family:'Space Grotesk',sans-serif;font-size:17px;font-weight:600;text-transform:uppercase;letter-spacing:0.5px;margin-bottom:12px}
  .landing-wrapper .service-desc{font-size:13px;color:var(--g500);line-height:1.8}

  /* ─── Featured Artist ─── */
  .landing-wrapper .featured-section{position:relative;overflow:hidden}
  .landing-wrapper .featured-section .container{position:relative;z-index:2}
  .landing-wrapper .featured-bg{position:absolute;inset:0;z-index:0}
  .landing-wrapper .featured-bg video{width:100%;height:100%;object-fit:cover;filter:grayscale(1) brightness(0.15) contrast(1.1)}
  .landing-wrapper .featured-header{display:flex;align-items:flex-end;justify-content:space-between;margin-bottom:56px;gap:24px;flex-wrap:wrap}
  .landing-wrapper .featured-header-right{display:flex;gap:12px;flex-wrap:wrap}
  .landing-wrapper .social-btn{display:flex;align-items:center;gap:8px;padding:10px 20px;font-size:12px;font-weight:600;text-transform:uppercase;letter-spacing:1px;color:var(--g400);text-decoration:none;transition:all 0.3s;border-radius:100px;border:1px solid var(--gborder)}
  .landing-wrapper .social-btn:hover{color:var(--white);border-color:var(--white)}
  .landing-wrapper .social-btn svg{width:16px;height:16px}
  .landing-wrapper .featured-layout{display:grid;grid-template-columns:1.5fr 1fr;gap:48px;align-items:start}
  .landing-wrapper .featured-info-card{padding:48px}
  .landing-wrapper .featured-info-top{display:flex;gap:32px;margin-bottom:24px;align-items:flex-start}
  .landing-wrapper .sheroz-pfp{width:180px;height:220px;border-radius:16px;object-fit:cover;border:1px solid var(--gborder);flex-shrink:0}
  .landing-wrapper .featured-info-text{flex:1;min-width:0}
  .landing-wrapper .f-badge{font-size:11px;font-weight:600;text-transform:uppercase;letter-spacing:3px;color:var(--g500);margin-bottom:20px;display:flex;align-items:center;gap:8px}
  .landing-wrapper .f-badge::before{content:'';width:8px;height:8px;border-radius:50%;background:var(--white);animation:aiPulse 2s ease-in-out infinite}
  .landing-wrapper .f-name{font-family:'Space Grotesk',sans-serif;font-size:clamp(40px,5vw,64px);font-weight:700;text-transform:uppercase;letter-spacing:-1px;line-height:1;margin-bottom:20px}
  .landing-wrapper .f-genre{display:inline-block;font-size:11px;font-weight:600;text-transform:uppercase;letter-spacing:2px;color:var(--g400);padding:8px 16px;border:1px solid var(--gborder);border-radius:100px;margin-bottom:24px}
  .landing-wrapper .f-bio{font-size:15px;color:var(--g400);line-height:1.9;margin-bottom:24px}
  .landing-wrapper .f-stats{display:flex;gap:32px;flex-wrap:wrap}
  .landing-wrapper .f-stat-num{font-family:'Space Grotesk',sans-serif;font-size:28px;font-weight:700;margin-bottom:2px}
  .landing-wrapper .f-stat-label{font-size:10px;font-weight:600;text-transform:uppercase;letter-spacing:2px;color:var(--g500)}
  .landing-wrapper .featured-releases{display:flex;flex-direction:column;gap:12px}
  .landing-wrapper .release-row{display:flex;align-items:center;gap:16px;padding:16px 20px;border-radius:14px;border:1px solid var(--gborder);background:var(--glass);transition:all 0.3s}
  .landing-wrapper .release-row:hover{background:var(--ghover);border-color:rgba(255,255,255,0.15)}
  .landing-wrapper .r-num{font-family:'Space Grotesk',sans-serif;font-size:13px;font-weight:700;color:var(--g600);width:24px;text-align:center}
  .landing-wrapper .r-info{flex:1}
  .landing-wrapper .r-name{font-size:14px;font-weight:600}
  .landing-wrapper .r-meta{font-size:11px;color:var(--g500);margin-top:2px}
  .landing-wrapper .r-year{font-size:12px;font-weight:600;color:var(--g500)}
  .landing-wrapper .release-view-all{display:block;text-align:center;padding:14px;font-size:12px;font-weight:600;text-transform:uppercase;letter-spacing:2px;color:var(--g400);text-decoration:none;border:1px solid var(--gborder);border-radius:14px;margin-top:4px;transition:all 0.3s}
  .landing-wrapper .release-view-all:hover{color:var(--white);border-color:rgba(255,255,255,0.2);background:rgba(255,255,255,0.04)}


  /* ─── Contact ─── */
  .landing-wrapper .contact-section{position:relative;overflow:hidden;padding:var(--section-y) 0;background:rgba(245,245,245,0.92);backdrop-filter:blur(60px) saturate(1.4);-webkit-backdrop-filter:blur(60px) saturate(1.4);border-top:1px solid rgba(255,255,255,0.4);border-bottom:1px solid rgba(255,255,255,0.4)}
  .landing-wrapper .contact-section .section-label{color:#999}
  .landing-wrapper .contact-section .section-title{color:#111}
  .landing-wrapper .contact-section .contact-text{color:#555}
  .landing-wrapper .contact-section .contact-link{color:#333}
  .landing-wrapper .contact-section .contact-link:hover{color:#000}
  .landing-wrapper .contact-section .contact-link svg{color:#888}
  .landing-wrapper .contact-section .contact-form-card{background:rgba(255,255,255,0.6);backdrop-filter:blur(20px);border:1px solid rgba(0,0,0,0.06);border-radius:20px}
  .landing-wrapper .contact-section .form-input,.landing-wrapper .contact-section .form-textarea{background:rgba(255,255,255,0.8);border-color:rgba(0,0,0,0.08);color:#111}
  .landing-wrapper .contact-section .form-input:focus,.landing-wrapper .contact-section .form-textarea:focus{border-color:rgba(0,0,0,0.2);background:#fff}
  .landing-wrapper .contact-section .form-input::placeholder,.landing-wrapper .contact-section .form-textarea::placeholder{color:#aaa}
  .landing-wrapper .contact-section .form-label{color:#666}
  .landing-wrapper .contact-section .form-submit{background:#111;color:#fff}
  .landing-wrapper .contact-section .form-submit:hover{background:#333}
  .landing-wrapper .contact-section .container{position:relative;z-index:2}
  .landing-wrapper .contact-grid{display:grid;grid-template-columns:1fr 1fr;gap:48px;align-items:center}
  .landing-wrapper .contact-text{font-size:15px;color:var(--g400);line-height:1.9;margin-bottom:32px}
  .landing-wrapper .contact-links{display:flex;flex-direction:column;gap:12px}
  .landing-wrapper .contact-link{display:flex;align-items:center;gap:12px;font-size:14px;font-weight:500;color:var(--g300);text-decoration:none;transition:color 0.3s}
  .landing-wrapper .contact-link:hover{color:var(--white)}
  .landing-wrapper .contact-link svg{width:18px;height:18px;color:var(--g500)}
  .landing-wrapper .contact-form-card{padding:40px}
  .landing-wrapper .form-group{margin-bottom:20px}
  .landing-wrapper .form-label{font-size:11px;font-weight:600;text-transform:uppercase;letter-spacing:2px;color:var(--g500);margin-bottom:8px;display:block}
  .landing-wrapper .form-input,.landing-wrapper .form-textarea{width:100%;background:rgba(255,255,255,0.03);border:1px solid var(--gborder);color:var(--white);padding:14px 18px;font-family:'Inter',sans-serif;font-size:14px;border-radius:12px;outline:none;transition:all 0.3s}
  .landing-wrapper .form-input:focus,.landing-wrapper .form-textarea:focus{border-color:rgba(255,255,255,0.25);background:rgba(255,255,255,0.05)}
  .landing-wrapper .form-input::placeholder,.landing-wrapper .form-textarea::placeholder{color:var(--g700)}
  .landing-wrapper .form-textarea{min-height:120px;resize:vertical}
  .landing-wrapper .form-submit{width:100%;background:var(--white);color:var(--black);border:none;padding:14px;font-family:'Inter',sans-serif;font-weight:600;font-size:13px;border-radius:12px;cursor:pointer;text-transform:uppercase;letter-spacing:1.5px;transition:all 0.3s}
  .landing-wrapper .form-submit:hover{background:var(--g200);transform:translateY(-1px)}

  /* ─── Footer: Glassmorphic with animated blob ─── */
  .landing-wrapper footer{position:relative;overflow:hidden;border-top:1px solid var(--gborder);padding:48px max(var(--page-pad),env(safe-area-inset-right)) calc(64px + env(safe-area-inset-bottom,0)) max(var(--page-pad),env(safe-area-inset-left));text-align:center;background:rgba(255,255,255,0.02);backdrop-filter:blur(40px);-webkit-backdrop-filter:blur(40px)}
  .landing-wrapper .footer-blob-container{position:absolute;inset:0;z-index:0;overflow:hidden}
  .landing-wrapper .footer-blob{position:absolute;border-radius:50%;filter:blur(80px);opacity:0.15}
  .landing-wrapper .footer-blob-1{width:400px;height:400px;background:radial-gradient(circle,rgba(160,160,160,0.6),rgba(100,100,100,0.2),transparent);top:-100px;left:-50px;animation:blobMove1 12s ease-in-out infinite}
  .landing-wrapper .footer-blob-2{width:350px;height:350px;background:radial-gradient(circle,rgba(200,200,200,0.5),rgba(140,140,140,0.15),transparent);bottom:-80px;right:-30px;animation:blobMove2 10s ease-in-out infinite}
  .landing-wrapper .footer-blob-3{width:300px;height:300px;background:radial-gradient(circle,rgba(180,180,180,0.4),rgba(120,120,120,0.1),transparent);top:50%;left:50%;transform:translate(-50%,-50%);animation:blobMove3 14s ease-in-out infinite}
  @keyframes blobMove1{0%,100%{transform:translate(0,0) scale(1)}25%{transform:translate(60px,40px) scale(1.1)}50%{transform:translate(30px,80px) scale(0.95)}75%{transform:translate(-20px,30px) scale(1.05)}}
  @keyframes blobMove2{0%,100%{transform:translate(0,0) scale(1)}33%{transform:translate(-50px,-30px) scale(1.08)}66%{transform:translate(-20px,-60px) scale(0.92)}}
  @keyframes blobMove3{0%,100%{transform:translate(-50%,-50%) scale(1)}25%{transform:translate(-40%,-60%) scale(1.15)}50%{transform:translate(-60%,-40%) scale(0.9)}75%{transform:translate(-45%,-55%) scale(1.1)}}
  .landing-wrapper .footer-inner{max-width:1200px;margin:0 auto;position:relative;z-index:1}
  .landing-wrapper .footer-brand{font-family:'Space Grotesk',sans-serif;font-size:clamp(64px,12vw,160px);font-weight:700;text-transform:uppercase;letter-spacing:-4px;line-height:0.85;margin-bottom:40px;background:linear-gradient(to bottom,var(--white),rgba(255,255,255,0.2));-webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text}
  .landing-wrapper .footer-tagline{font-size:13px;font-weight:600;text-transform:uppercase;letter-spacing:6px;color:var(--g600);margin-bottom:40px}
  .landing-wrapper .footer-socials{display:flex;gap:16px;justify-content:center;margin-bottom:40px}
  .landing-wrapper .footer-socials a{color:var(--g600);display:flex;align-items:center;justify-content:center;text-decoration:none;width:48px;height:48px;border-radius:50%;border:1px solid var(--gborder);transition:all 0.3s}
  .landing-wrapper .footer-socials a:hover{color:var(--white);border-color:var(--white)}
  .landing-wrapper .footer-socials svg{width:18px;height:18px}
  .landing-wrapper .footer-copy{font-size:12px;color:var(--g700)}

  /* ─── Login Modal ─── */
  .landing-wrapper .login-overlay{position:fixed;inset:0;background:rgba(0,0,0,0.85);backdrop-filter:blur(20px);z-index:300;display:flex;align-items:center;justify-content:center;opacity:0;pointer-events:none;transition:opacity 0.4s}
  .landing-wrapper .login-overlay.open{opacity:1;pointer-events:all}
  .landing-wrapper .login-card{width:100%;max-width:400px;padding:40px;border-radius:24px;background:rgba(255,255,255,0.04);backdrop-filter:blur(32px);border:1px solid rgba(255,255,255,0.1);position:relative}
  .landing-wrapper .login-close{position:absolute;top:16px;right:16px;background:none;border:none;color:var(--g500);font-size:24px;cursor:pointer;line-height:1}
  .landing-wrapper .login-card h2{font-family:'Space Grotesk',sans-serif;font-size:24px;font-weight:700;margin-bottom:6px}
  .landing-wrapper .login-card .login-sub{font-size:13px;color:var(--g500);margin-bottom:28px}
  .landing-wrapper .login-card label{font-size:11px;font-weight:600;text-transform:uppercase;letter-spacing:2px;color:var(--g500);margin-bottom:6px;display:block}
  .landing-wrapper .login-card input{width:100%;background:rgba(255,255,255,0.03);border:1px solid var(--gborder);color:var(--white);padding:12px 16px;font-family:'Inter',sans-serif;font-size:14px;border-radius:10px;outline:none;transition:border-color 0.3s;margin-bottom:16px}
  .landing-wrapper .login-card input:focus{border-color:rgba(255,255,255,0.25)}
  .landing-wrapper .login-card input::placeholder{color:var(--g700)}
  .landing-wrapper .login-card .login-btn{width:100%;background:var(--white);color:var(--black);border:none;padding:13px;font-family:'Inter',sans-serif;font-weight:600;font-size:13px;border-radius:10px;cursor:pointer;text-transform:uppercase;letter-spacing:1.5px;transition:all 0.3s;margin-top:4px}
  .landing-wrapper .login-card .login-btn:hover{background:var(--g200)}
  .landing-wrapper .login-error{font-size:12px;color:#ef4444;margin-bottom:12px;display:none}
  .landing-wrapper .login-error.show{display:block}

  /* ─── Responsive ─── */
  @media(max-width:1024px){
    .landing-wrapper .services-grid{grid-template-columns:1fr 1fr}
    .landing-wrapper .featured-layout,.landing-wrapper .about-grid,.landing-wrapper .contact-grid{grid-template-columns:1fr}
    .landing-wrapper .about-grid{gap:40px}
    .landing-wrapper .contact-grid{gap:32px}
    .landing-wrapper .video-moment{height:65vh;min-height:400px}
    .landing-wrapper .video-moment-caption{flex-direction:column;align-items:flex-start}
    .landing-wrapper .video-moment-caption-glass{max-width:100%}
    .landing-wrapper .ds-layout{grid-template-columns:1fr;gap:32px}
    .landing-wrapper .ds-agent,.landing-wrapper .ds-right{width:100%}
    .landing-wrapper .ds-sources-grid{grid-template-columns:repeat(3,1fr)}
    .landing-wrapper .featured-layout{gap:32px}
    .landing-wrapper .featured-info-top{flex-direction:column}
    .landing-wrapper .sheroz-pfp{width:100%;height:240px}
    .landing-wrapper .hero-glass-grid{grid-template-columns:repeat(3,1fr);grid-template-rows:repeat(2,1fr)}
  }
  @media(max-width:768px){
    :root{--page-pad:20px;--section-y:clamp(56px,14vw,88px);--nav-h:60px}
    .landing-wrapper .data-sources-section .container>div[style]{margin-bottom:32px!important}
    .landing-wrapper .data-sources-section .section-desc{margin-left:0!important;margin-right:0!important}
    .landing-wrapper nav{padding-top:env(safe-area-inset-top,0)}
    .landing-wrapper .nav-links,.landing-wrapper .nav-cta{display:none}
    .landing-wrapper .nav-mobile-btn{display:block}
    .landing-wrapper .nav-logo span{font-size:12px;letter-spacing:2px}
    .landing-wrapper .hero-glass-grid{grid-template-columns:repeat(2,1fr);grid-template-rows:repeat(3,1fr)}
    .landing-wrapper .hero-glass-cell{backdrop-filter:blur(4px) saturate(1.1);-webkit-backdrop-filter:blur(4px) saturate(1.1)}
    .landing-wrapper .hero-content{padding:calc(var(--nav-h) + 12px + env(safe-area-inset-top,0px)) max(20px,env(safe-area-inset-right)) calc(28px + env(safe-area-inset-bottom,0px)) max(20px,env(safe-area-inset-left))}
    .landing-wrapper .hero-logo-mark{width:52px;height:52px;margin-bottom:18px}
    .landing-wrapper .hero-title{font-size:clamp(40px,12vw,72px);letter-spacing:-1px;overflow-wrap:break-word;word-break:break-word;max-width:100%}
    .landing-wrapper .hero-title-line{max-width:100%}
    .landing-wrapper .hero-title-outline{-webkit-text-stroke-width:1px}
    .landing-wrapper .hero-sub{font-size:14px;max-width:100%;padding:0 4px}
    .landing-wrapper .hero-ai-tag{font-size:10px;letter-spacing:2px;padding:8px 16px}
    .landing-wrapper .hero-cta-row{width:100%;max-width:300px;flex-direction:column;align-items:stretch;gap:12px;margin-top:22px}
    .landing-wrapper .btn-white,.landing-wrapper .btn-glass{width:100%;padding:15px 24px;text-align:center}
    .landing-wrapper .section-desc{margin-bottom:36px;font-size:14px;max-width:100%}
    .landing-wrapper .section-title{max-width:100%;letter-spacing:-0.5px}
    .landing-wrapper .services-grid{grid-template-columns:1fr}
    .landing-wrapper .service-card{padding:28px 22px}
    .landing-wrapper .about-stats-grid{grid-template-columns:1fr 1fr}
    .landing-wrapper .about-stat-card{padding:24px 20px}
    .landing-wrapper .about-stat-num{font-size:30px}
    .landing-wrapper .footer-brand{font-size:clamp(48px,14vw,80px);letter-spacing:-2px}
    .landing-wrapper .footer-tagline{letter-spacing:4px;font-size:11px}
    .landing-wrapper .featured-header{flex-direction:column;align-items:flex-start;margin-bottom:40px}
    .landing-wrapper .featured-header-right{width:100%}
    .landing-wrapper .social-btn{flex:1 1 auto;justify-content:center;min-width:calc(50% - 6px)}
    .landing-wrapper .footer-inner{padding:0}
    .landing-wrapper .footer-socials{flex-wrap:wrap}
    .landing-wrapper .video-moment{height:55vh;min-height:350px}
    .landing-wrapper .video-moment-caption{bottom:max(20px,env(safe-area-inset-bottom,0px));left:max(16px,env(safe-area-inset-left));right:max(16px,env(safe-area-inset-right));gap:16px}
    .landing-wrapper .video-moment-caption-glass{padding:16px 20px;max-width:100%}
    .landing-wrapper .video-moment-badge{align-self:flex-start;white-space:normal}
    .landing-wrapper .ds-connect-lines-left,.landing-wrapper .ds-connect-lines-right{display:none}
    .landing-wrapper .ds-lines-and-sources{flex-direction:column;align-items:stretch}
    .landing-wrapper .ds-sources-grid{grid-template-columns:1fr 1fr;gap:8px}
    .landing-wrapper .ds-source-name{font-size:11px;white-space:normal}
    .landing-wrapper .ds-center{padding:0}
    .landing-wrapper .ds-agent{padding:16px 0}
    .landing-wrapper .release-status{padding:24px 22px}
    .landing-wrapper .status-step-time{display:none}
    .landing-wrapper .featured-info-card{padding:32px 24px}
    .landing-wrapper .featured-info-top{gap:20px}
    .landing-wrapper .f-bio{font-size:14px}
    .landing-wrapper .f-stats{gap:20px}
    .landing-wrapper .contact-section{padding-bottom:calc(var(--section-y) + env(safe-area-inset-bottom,0))}
    .landing-wrapper .contact-form-card{padding:28px 22px}
    .landing-wrapper .form-input,.landing-wrapper .form-textarea{font-size:16px}
    .landing-wrapper .contact-text{font-size:14px}
    .landing-wrapper .release-row{padding:14px 16px}
    .landing-wrapper .overlay-menu{padding:env(safe-area-inset-top,0) 24px env(safe-area-inset-bottom,0)}
    .landing-wrapper .overlay-close{top:max(20px,env(safe-area-inset-top,20px));right:max(20px,env(safe-area-inset-right))}
    .landing-wrapper .login-overlay{padding:max(16px,env(safe-area-inset-left))}
    .landing-wrapper .login-card{padding:32px 24px;max-width:calc(100vw - 32px)}
    .splash-title{letter-spacing:4px;font-size:clamp(10px,2.5vw,14px);padding:0 12px;text-align:center;line-height:1.5}
    .splash-ascii-wrap pre{font-size:clamp(7px,2.2vw,11px)}
  }
  @media(max-width:480px){
    :root{--page-pad:16px;--section-y:clamp(48px,12vw,72px)}
    .landing-wrapper .nav-logo img{height:24px;width:24px}
    .landing-wrapper .nav-logo span{display:none}
    .landing-wrapper .hero-title{font-size:clamp(36px,11.5vw,56px)}
    .landing-wrapper .hero-sub{font-size:13px;line-height:1.7}
    .landing-wrapper .hero-content{padding-left:max(16px,env(safe-area-inset-left));padding-right:max(16px,env(safe-area-inset-right))}
    .landing-wrapper .hero-cta-row{max-width:100%}
    .landing-wrapper .about-stats-grid{grid-template-columns:1fr}
    .landing-wrapper .ds-sources-grid{grid-template-columns:1fr}
    .landing-wrapper .ds-source-card{padding:12px}
    .landing-wrapper .social-btn{min-width:100%}
    .landing-wrapper .f-stats{flex-direction:column;gap:16px}
    .landing-wrapper .featured-info-card{padding:28px 20px}
    .landing-wrapper .f-name{font-size:clamp(32px,10vw,44px)}
    .landing-wrapper .footer-brand{letter-spacing:-1px}
    .landing-wrapper .section-label{letter-spacing:3px}
    .landing-wrapper .vmc-title{font-size:16px}
    .landing-wrapper .vmc-desc{font-size:12px}
    .landing-wrapper .glass,.landing-wrapper .glass-strong{border-radius:16px}
  }
  @media(max-width:390px){
    .landing-wrapper .hero-title{font-size:clamp(32px,10.5vw,48px)}
    .landing-wrapper .hero-sub{font-size:12px}
    .landing-wrapper .featured-info-card{padding:24px 18px}
    .landing-wrapper .f-name{font-size:clamp(28px,9vw,40px)}
    .landing-wrapper .nav-mobile-btn{padding:10px 14px;font-size:11px}
    .landing-wrapper .overlay-menu a{font-size:clamp(24px,8vw,40px)}
    .splash-title{letter-spacing:3px}
  }
  @media(prefers-reduced-motion:reduce){
    .landing-wrapper{scroll-behavior:auto}
    .landing-wrapper .reveal,.landing-wrapper .hero-video-bg video,.landing-wrapper .footer-blob,.landing-wrapper .ai-dot{transition:none;animation:none}
  }
`

const LANDING_HTML = `
<!-- Nav -->
<nav id="mainNav">
  <div class="nav-inner">
    <a href="#" class="nav-logo">
      <img src="/media/br-logo-star.png" alt="BR">
      <span>Breaking Records</span>
    </a>
    <div class="nav-links">
      <a href="#about">About</a>
      <a href="#services">Services</a>
      <a href="#artist">Roster</a>
      <a href="#contact">Contact</a>
    </div>
    <div style="display:flex;align-items:center;gap:10px">
      <button class="nav-cta" style="background:transparent;border:1px solid var(--gborder);color:var(--white);cursor:pointer" id="loginBtn">Login</button>
      <a href="#contact" class="nav-cta">Get in Touch</a>
    </div>
    <button class="nav-mobile-btn" id="menuBtn">Menu</button>
  </div>
</nav>

<div class="overlay-menu" id="overlayMenu">
  <button class="overlay-close" id="closeMenu">&times;</button>
  <a href="#about">About</a>
  <a href="#services">Services</a>
  <a href="#artist">Roster</a>
  <a href="#contact">Contact</a>
</div>

<!-- Hero -->
<section class="hero">
  <div class="hero-video-bg" id="heroVideoBg">
    <video autoplay muted loop playsinline webkit-playsinline preload="auto" fetchpriority="high" aria-hidden="true" poster="${HERO_VIDEO.poster}">
      <source media="(max-width: 768px)" src="${HERO_VIDEO.mobile}" type="video/mp4">
      <source src="${HERO_VIDEO.desktop}" type="video/mp4">
    </video>
  </div>
  <div class="hero-glass-grid">
    <div class="hero-glass-cell"></div>
    <div class="hero-glass-cell"></div>
    <div class="hero-glass-cell"></div>
    <div class="hero-glass-cell"></div>
    <div class="hero-glass-cell"></div>
    <div class="hero-glass-cell"></div>
  </div>
  <div class="hero-content">
    <img src="/media/br-logo-star.png" alt="BR" class="hero-logo-mark">
    <h1 class="hero-title">
      <span class="hero-title-line">Breaking</span>
      <span class="hero-title-line hero-title-outline">Records</span>
    </h1>
    <div class="hero-ai-tag"><span class="ai-dot"></span> AI-Powered Label</div>
    <p class="hero-sub">Breaking records through multinational, boundary-defying artists who bridge cultures and redefine the sound of a generation.</p>
    <div class="hero-cta-row">
      <button class="btn-white" onclick="document.getElementById('artist').scrollIntoView({behavior:'smooth'})">Meet the Roster</button>
      <button class="btn-glass" onclick="document.getElementById('about').scrollIntoView({behavior:'smooth'})">Learn More</button>
    </div>
  </div>
</section>

<!-- Video Moment: GT Road -->
<section class="video-moment">
  <video autoplay muted loop playsinline webkit-playsinline preload="auto"><source src="https://res.cloudinary.com/draxyhehv/video/upload/q_auto:good,w_1920,h_1080,c_fill/REEL_2_-_upscaled_1_1_eruar5.mp4" type="video/mp4"></video>
  <div class="video-moment-overlay"></div>
  <div class="video-moment-caption">
    <div class="video-moment-caption-glass">
      <div class="vmc-title">GT Road</div>
      <div class="vmc-meta">Sheroz &middot; Official Video &middot; 2025</div>
      <div class="vmc-desc">A cinematic journey tracing the legendary highway from Lahore to Peshawar &mdash; blending Punjabi heritage with modern hip-hop.</div>
    </div>
    <span class="video-moment-badge">Featured Release</span>
  </div>
</section>

<!-- About -->
<section class="section about-section section-glow" id="about">
  <div class="container">
    <div class="about-grid">
      <div>
        <div class="section-label reveal">About Us</div>
        <h2 class="section-title reveal" style="margin-bottom:24px">Artist-First.<br>AI-Powered.</h2>
        <p class="about-text reveal">Breaking Records is an AI-native independent record label. We use artificial intelligence to automate distribution, royalty tracking, analytics, and marketing &mdash; so our team can focus entirely on what matters: the artist and the music.</p>
        <p class="about-text reveal">We will never use AI to create music. The creative process stays human. Always.</p>
        <div class="about-values reveal">
          <div class="about-value">AI automates the backend, not the art</div>
          <div class="about-value">Authenticity over algorithms</div>
          <div class="about-value">Global reach with cultural roots</div>
          <div class="about-value">Transparent, real-time royalties</div>
        </div>
      </div>
      <div class="about-stats-grid reveal">
        <div class="about-stat-card glass"><div class="about-stat-num">500K+</div><div class="about-stat-label">Total Streams</div></div>
        <div class="about-stat-card glass"><div class="about-stat-num">44.3K</div><div class="about-stat-label">Monthly Listeners</div></div>
        <div class="about-stat-card glass"><div class="about-stat-num">15+</div><div class="about-stat-label">Releases</div></div>
        <div class="about-stat-card glass"><div class="about-stat-num">2.5M+</div><div class="about-stat-label">Total Plays</div></div>
      </div>
    </div>
  </div>
</section>

<!-- Services -->
<section class="section services-section section-glow" id="services">
  <div class="container">
    <div class="section-label reveal">What We Do</div>
    <h2 class="section-title reveal">Services</h2>
    <p class="section-desc reveal">End-to-end support for artists &mdash; powered by AI infrastructure.</p>
    <div class="services-grid">
      <div class="service-card glass reveal">
        <div class="service-icon"><svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M12 8V4H8"/><rect width="16" height="12" x="4" y="8" rx="2"/><path d="m2 14 6-6 6 6"/><path d="m14 12 4-4 4 4"/></svg></div>
        <div class="service-title">Artist Development</div>
        <p class="service-desc">Sound, image, and performance refinement. We help you find your voice and amplify it.</p>
      </div>
      <div class="service-card glass reveal rd1">
        <div class="service-icon"><svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="12" cy="18" r="4"/><path d="M16 18V2"/><path d="M16 2h-4"/><path d="M12 2v6"/></svg></div>
        <div class="service-title">Music Production</div>
        <p class="service-desc">Producer-led creative sessions. From studio to final master &mdash; all human, all real.</p>
      </div>
      <div class="service-card glass reveal rd2">
        <div class="service-icon"><svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="12" cy="12" r="10"/><path d="M2 12h20"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg></div>
        <div class="service-title">AI Distribution</div>
        <p class="service-desc">Automated global distribution. Your music on every platform, optimized by machine intelligence.</p>
      </div>
      <div class="service-card glass reveal rd3">
        <div class="service-icon"><svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z"/><path d="m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z"/><path d="M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0"/><path d="M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5"/></svg></div>
        <div class="service-title">Smart Marketing</div>
        <p class="service-desc">AI-optimized campaigns, playlist pitching, and audience targeting. Human creativity, machine precision.</p>
      </div>
    </div>
  </div>
</section>

<!-- Data Sources Section -->
<section class="data-sources-section" id="pipeline">
  <div class="container">
    <div style="text-align:center;margin-bottom:48px">
      <div class="section-label reveal">How It Works</div>
      <h2 class="section-title reveal" style="margin-bottom:16px">Connects To All Your Data Sources</h2>
      <p class="section-desc reveal" style="max-width:560px;margin-left:auto;margin-right:auto">Drop a master file. Our AI handles the rest &mdash; distribution, registration, royalty splits, and social promotion. Automatically.</p>
    </div>

    <div class="ds-layout reveal">
      <!-- Far Left: BR Agent -->
      <div class="ds-agent">
        <div class="ds-agent-icon"><img src="/media/br-logo-star.png" alt="BR"></div>
        <div class="ds-agent-label">BR Agent</div>
        <div class="ds-agent-sublabel">Active</div>
      </div>

      <!-- Center: Connection lines + Data Sources + Connection lines -->
      <div class="ds-center">
        <div class="ds-lines-and-sources">
          <div class="ds-connect-lines-left">
            <div class="ds-connect-line" style="width:32px"></div>
            <div class="ds-connect-line" style="width:24px;margin-top:4px"></div>
            <div class="ds-connect-line" style="width:36px;margin-top:4px"></div>
            <div class="ds-connect-line" style="width:28px;margin-top:4px"></div>
            <div class="ds-connect-line" style="width:20px;margin-top:4px"></div>
            <div class="ds-connect-line" style="width:32px;margin-top:4px"></div>
            <div class="ds-connect-line" style="width:24px;margin-top:4px"></div>
            <div class="ds-connect-line" style="width:36px;margin-top:4px"></div>
            <div class="ds-connect-line" style="width:28px;margin-top:4px"></div>
          </div>
          <div class="ds-sources-grid" id="dsSourcesGrid">
            <div class="ds-source-card" data-ds="0">
              <div class="ds-source-icon"><svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z"/><path d="m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z"/></svg></div>
              <div><div class="ds-source-name">DistroKid</div><div class="ds-source-status">Pending...</div></div>
            </div>
            <div class="ds-source-card" data-ds="1">
              <div class="ds-source-icon"><svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="12" cy="12" r="10"/><path d="M8 15s1.5-2 4-2 4 2 4 2"/><path d="M7 12s2-3 5-3 5 3 5 3"/></svg></div>
              <div><div class="ds-source-name">Spotify</div><div class="ds-source-status">Pending...</div></div>
            </div>
            <div class="ds-source-card" data-ds="2">
              <div class="ds-source-icon"><svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="12" cy="18" r="4"/><path d="M16 18V2"/></svg></div>
              <div><div class="ds-source-name">Apple Music</div><div class="ds-source-status">Pending...</div></div>
            </div>
            <div class="ds-source-card" data-ds="3">
              <div class="ds-source-icon"><svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17"/><path d="m10 15 5-3-5-3z"/></svg></div>
              <div><div class="ds-source-name">YouTube</div><div class="ds-source-status">Pending...</div></div>
            </div>
            <div class="ds-source-card" data-ds="4">
              <div class="ds-source-icon"><svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M3 12h4l3-9 4 18 3-9h4"/></svg></div>
              <div><div class="ds-source-name">Amazon</div><div class="ds-source-status">Pending...</div></div>
            </div>
            <div class="ds-source-card" data-ds="5">
              <div class="ds-source-icon"><svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/></svg></div>
              <div><div class="ds-source-name">ASCAP</div><div class="ds-source-status">Pending...</div></div>
            </div>
            <div class="ds-source-card" data-ds="6">
              <div class="ds-source-icon"><svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.5"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg></div>
              <div><div class="ds-source-name">Songtrust</div><div class="ds-source-status">Pending...</div></div>
            </div>
            <div class="ds-source-card" data-ds="7">
              <div class="ds-source-icon"><svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.5"><rect width="20" height="20" x="2" y="2" rx="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/></svg></div>
              <div><div class="ds-source-name">Instagram</div><div class="ds-source-status">Pending...</div></div>
            </div>
            <div class="ds-source-card" data-ds="8">
              <div class="ds-source-icon"><svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5"/></svg></div>
              <div><div class="ds-source-name">TikTok</div><div class="ds-source-status">Pending...</div></div>
            </div>
          </div>
          <div class="ds-connect-lines-right">
            <div class="ds-connect-line-r" style="width:28px"></div>
            <div class="ds-connect-line-r" style="width:36px;margin-top:4px"></div>
            <div class="ds-connect-line-r" style="width:24px;margin-top:4px"></div>
            <div class="ds-connect-line-r" style="width:32px;margin-top:4px"></div>
            <div class="ds-connect-line-r" style="width:20px;margin-top:4px"></div>
            <div class="ds-connect-line-r" style="width:36px;margin-top:4px"></div>
          </div>
        </div>
      </div>

      <!-- Far Right: Release Status Animation -->
      <div class="ds-right">
        <div class="release-status" id="releaseStatus">
          <div class="release-status-header">
            <div class="release-status-art">&#9835;</div>
            <div>
              <div class="release-status-title">Sada Dil</div>
              <div class="release-status-artist">Sheroz &middot; Single &middot; 2026</div>
            </div>
          </div>
          <div class="release-status-progress"><div class="release-status-bar" id="progressBar"></div></div>
          <div class="status-steps">
            <div class="status-step" data-step="0"><div class="status-step-dot"></div><div class="status-step-text">Uploading master file</div><div class="status-step-time"></div></div>
            <div class="status-step" data-step="1"><div class="status-step-dot"></div><div class="status-step-text">Distributing to all platforms</div><div class="status-step-time"></div></div>
            <div class="status-step" data-step="2"><div class="status-step-dot"></div><div class="status-step-text">Registering publishing rights</div><div class="status-step-time"></div></div>
            <div class="status-step" data-step="3"><div class="status-step-dot"></div><div class="status-step-text">Configuring royalty splits</div><div class="status-step-time"></div></div>
            <div class="status-step" data-step="4"><div class="status-step-dot"></div><div class="status-step-text">Scheduling social media posts</div><div class="status-step-time"></div></div>
            <div class="status-step" data-step="5"><div class="status-step-dot"></div><div class="status-step-text">Release live on 9 platforms</div><div class="status-step-time"></div></div>
          </div>
        </div>
      </div>
    </div>
  </div>
</section>

<!-- Video Moment: No Mercy -->
<section class="video-moment">
  <video autoplay muted loop playsinline webkit-playsinline preload="auto"><source src="https://res.cloudinary.com/draxyhehv/video/upload/q_auto:good,w_1920,h_1080,c_fill/no_mercy_reel_1_1_il5non.mp4" type="video/mp4"></video>
  <div class="video-moment-overlay"></div>
  <div class="video-moment-caption">
    <div class="video-moment-caption-glass">
      <div class="vmc-title">No Mercy</div>
      <div class="vmc-meta">Sheroz &middot; Single &middot; 2025</div>
      <div class="vmc-desc">Raw energy meets lyrical precision. A statement track that solidifies Sheroz's place in the South Asian hip-hop movement.</div>
    </div>
    <span class="video-moment-badge">Latest Single</span>
  </div>
</section>

<!-- Featured Artist -->
<section class="section featured-section section-glow" id="artist">
  <div class="container">
    <div class="featured-header">
      <div><div class="section-label reveal">Featured Artist</div><h2 class="section-title reveal">Sheroz</h2></div>
      <div class="featured-header-right reveal">
        <a href="https://www.instagram.com/sherozofficial/" target="_blank" class="social-btn"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><rect width="20" height="20" x="2" y="2" rx="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg>Instagram</a>
        <a href="https://open.spotify.com/artist/3GVjGMgX0SKJG6A3GwrDnD" target="_blank" class="social-btn"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="12" cy="12" r="10"/><path d="M8 15s1.5-2 4-2 4 2 4 2"/><path d="M7 12s2-3 5-3 5 3 5 3"/></svg>Spotify</a>
        <a href="https://music.apple.com/us/artist/sheroz/724760334" target="_blank" class="social-btn"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="12" cy="18" r="4"/><path d="M16 18V2"/></svg>Apple Music</a>
      </div>
    </div>
    <div class="featured-layout">
      <div class="featured-info-card glass-strong reveal">
        <div class="featured-info-top">
          <img src="/media/sheroz-pfp.jpg" alt="Sheroz" class="sheroz-pfp">
          <div class="featured-info-text">
            <div class="f-badge">Now Streaming</div>
            <div class="f-name">Sheroz</div>
            <div class="f-genre">Hip-Hop / Punjabi / Urban Pop</div>
          </div>
        </div>
        <p class="f-bio">Born in Kharian, Punjab. Based in Boston, MA. Sheroz blends West Coast hip-hop, Punjabi poetry, and urban pop. A storyteller unafraid to blur cultural lines &mdash; bridging continents with sincerity and raw emotion.</p>
        <p class="f-bio">Featured in <strong style="color:var(--white)">Grazia Pakistan</strong>. 500K+ Spotify streams. 2.5M+ plays across platforms.</p>
        <div class="f-stats">
          <div><div class="f-stat-num">44.3K</div><div class="f-stat-label">Monthly Listeners</div></div>
          <div><div class="f-stat-num">2.5M+</div><div class="f-stat-label">Total Plays</div></div>
          <div><div class="f-stat-num">77K</div><div class="f-stat-label">Instagram</div></div>
          <div><div class="f-stat-num">15+</div><div class="f-stat-label">Releases</div></div>
        </div>
      </div>
      <div class="featured-releases reveal rd1">
        <div class="release-row"><div class="r-num">01</div><div class="r-info"><div class="r-name">Sada Dil</div><div class="r-meta">Single</div></div><div class="r-year">2026</div></div>
        <div class="release-row"><div class="r-num">02</div><div class="r-info"><div class="r-name">No Mercy</div><div class="r-meta">Single</div></div><div class="r-year">2025</div></div>
        <div class="release-row"><div class="r-num">03</div><div class="r-info"><div class="r-name">GT Road</div><div class="r-meta">Single</div></div><div class="r-year">2025</div></div>
        <div class="release-row"><div class="r-num">04</div><div class="r-info"><div class="r-name">Dastaan</div><div class="r-meta">Single &middot; Featured in Grazia</div></div><div class="r-year">2025</div></div>
        <div class="release-row"><div class="r-num">05</div><div class="r-info"><div class="r-name">Gangsta Luv</div><div class="r-meta">Single</div></div><div class="r-year">2024</div></div>
        <div class="release-row"><div class="r-num">06</div><div class="r-info"><div class="r-name">Broken Promises</div><div class="r-meta">Single</div></div><div class="r-year">2024</div></div>
        <div class="release-row"><div class="r-num">07</div><div class="r-info"><div class="r-name">Confess</div><div class="r-meta">Single</div></div><div class="r-year">2024</div></div>
        <a href="https://open.spotify.com/artist/3GVjGMgX0SKJG6A3GwrDnD" target="_blank" class="release-view-all">View All Releases &rarr;</a>
      </div>
    </div>
  </div>
</section>


<!-- Contact -->
<section class="contact-section section-glow" id="contact">
  <div class="container">
    <div class="contact-grid">
      <div>
        <div class="section-label reveal">Get in Touch</div>
        <h2 class="section-title reveal" style="margin-bottom:24px">Let's Talk</h2>
        <p class="contact-text reveal">Submit a demo, explore a partnership, or just connect &mdash; we'd love to hear from you.</p>
        <div class="contact-links reveal">
          <a href="mailto:izaan@breakingrecords.us" class="contact-link"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>izaan@breakingrecords.us</a>
          <a href="mailto:salman@breakingrecords.us" class="contact-link"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>salman@breakingrecords.us</a>
          <a href="https://www.instagram.com/sherozofficial/" target="_blank" class="contact-link"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><rect width="20" height="20" x="2" y="2" rx="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg>@sherozofficial</a>
          <a href="https://www.tiktok.com/@sherozofficiall" target="_blank" class="contact-link"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5"/></svg>@sherozofficiall</a>
          <a href="https://youtube.com/@sherozglobal" target="_blank" class="contact-link"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17"/><path d="m10 15 5-3-5-3z"/></svg>@sherozglobal</a>
        </div>
      </div>
      <div class="contact-form-card glass-strong reveal">
        <form id="contactForm">
          <div class="form-group"><label class="form-label">Name</label><input type="text" class="form-input" placeholder="Your name" required></div>
          <div class="form-group"><label class="form-label">Email</label><input type="email" class="form-input" placeholder="you@email.com" required></div>
          <div class="form-group"><label class="form-label">Message</label><textarea class="form-textarea" placeholder="Tell us about your project, demo, or inquiry..." required></textarea></div>
          <button type="submit" class="form-submit">Send Message</button>
        </form>
      </div>
    </div>
  </div>
</section>

<!-- Footer -->
<footer>
  <div class="footer-blob-container">
    <div class="footer-blob footer-blob-1"></div>
    <div class="footer-blob footer-blob-2"></div>
    <div class="footer-blob footer-blob-3"></div>
  </div>
  <div class="footer-inner">
    <div class="footer-brand">Breaking<br>Records</div>
    <div class="footer-tagline">AI-Powered Record Label</div>
    <div class="footer-socials">
      <a href="https://www.instagram.com/sherozofficial/" target="_blank"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><rect width="20" height="20" x="2" y="2" rx="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg></a>
      <a href="https://open.spotify.com/artist/3GVjGMgX0SKJG6A3GwrDnD" target="_blank"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="12" cy="12" r="10"/><path d="M8 15s1.5-2 4-2 4 2 4 2"/><path d="M7 12s2-3 5-3 5 3 5 3"/></svg></a>
      <a href="https://music.apple.com/us/artist/sheroz/724760334" target="_blank"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="12" cy="18" r="4"/><path d="M16 18V2"/></svg></a>
      <a href="https://youtube.com/@sherozglobal" target="_blank"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17"/><path d="m10 15 5-3-5-3z"/></svg></a>
      <a href="https://www.tiktok.com/@sherozofficiall" target="_blank"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5"/></svg></a>
    </div>
    <div class="footer-copy">&copy; 2026 Breaking Records. All Rights Reserved.</div>
  </div>
</footer>

<!-- Login Modal -->
<div class="login-overlay" id="loginOverlay">
  <div class="login-card">
    <button class="login-close" id="loginClose">&times;</button>
    <h2>Sign In</h2>
    <p class="login-sub">Access the Breaking Records platform</p>
    <form id="loginForm">
      <label>Email</label>
      <input type="email" id="loginEmail" placeholder="you@breakingrecords.us" required>
      <label>Password</label>
      <input type="password" id="loginPassword" placeholder="Enter password" required>
      <div class="login-error" id="loginError">Invalid email or password</div>
      <button type="submit" class="login-btn">Sign In</button>
    </form>
  </div>
</div>
`

function initLandingScripts(container: HTMLElement, navigate: (path: string) => void) {
  const cleanups: (() => void)[] = []

  const ensurePlaying = (video: HTMLVideoElement) => {
    if (document.hidden) return
    if (video.paused || video.ended) {
      const playPromise = video.play()
      if (playPromise && typeof playPromise.catch === 'function') playPromise.catch(() => {})
    }
  }

  const primeVideo = (video: HTMLVideoElement, priority = false) => {
    video.muted = true
    video.defaultMuted = true
    video.loop = true
    video.playsInline = true
    video.preload = priority ? 'auto' : 'metadata'
    video.setAttribute('autoplay', '')
    video.setAttribute('muted', '')
    video.setAttribute('loop', '')
    video.setAttribute('playsinline', '')
    video.setAttribute('webkit-playsinline', '')
    video.setAttribute('disableremoteplayback', '')
    ;(video as HTMLVideoElement & { disablePictureInPicture?: boolean }).disablePictureInPicture = true
    if (priority && video.readyState === 0) video.load()
    ensurePlaying(video)
  }

  const wirePlayback = (video: HTMLVideoElement) => {
    const onPlay = () => ensurePlaying(video)
    const onStall = () => window.setTimeout(() => ensurePlaying(video), 200)
    ;['canplay', 'playing'].forEach(eventName => video.addEventListener(eventName, onPlay, { passive: true }))
    ;['stalled', 'waiting'].forEach(eventName => video.addEventListener(eventName, onStall, { passive: true }))
    cleanups.push(() => {
      ;['canplay', 'playing'].forEach(eventName => video.removeEventListener(eventName, onPlay))
      ;['stalled', 'waiting'].forEach(eventName => video.removeEventListener(eventName, onStall))
    })
  }

  const heroBg = container.querySelector('#heroVideoBg') as HTMLElement | null
  const heroVideo = heroBg?.querySelector('video') as HTMLVideoElement | null
  if (heroVideo && heroBg) {
    primeVideo(heroVideo, true)
    wirePlayback(heroVideo)
    const markReady = () => heroBg.classList.add('is-ready')
    if (heroVideo.readyState >= 2) markReady()
    else heroVideo.addEventListener('canplay', markReady, { once: true })
  }

  const deferredVideos = Array.from(container.querySelectorAll('video')).filter(
    v => !v.closest('.hero-video-bg'),
  ) as HTMLVideoElement[]

  deferredVideos.forEach(video => {
    primeVideo(video, false)
    wirePlayback(video)
  })

  const lazyObs = new IntersectionObserver(
    entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return
        const video = entry.target as HTMLVideoElement
        if (video.dataset.lazyPrimed === '1') return
        video.dataset.lazyPrimed = '1'
        video.preload = 'auto'
        if (video.readyState === 0) video.load()
        ensurePlaying(video)
        lazyObs.unobserve(video)
      })
    },
    { rootMargin: '280px 0px', threshold: 0.01 },
  )
  deferredVideos.forEach(video => lazyObs.observe(video))
  cleanups.push(() => lazyObs.disconnect())

  const handleVisibilityChange = () => {
    if (!document.hidden && heroVideo) {
      primeVideo(heroVideo, true)
      ensurePlaying(heroVideo)
    }
  }
  const onPageShow = () => {
    if (heroVideo) primeVideo(heroVideo, true)
  }
  window.addEventListener('pageshow', onPageShow, { passive: true })
  document.addEventListener('visibilitychange', handleVisibilityChange)
  cleanups.push(() => window.removeEventListener('pageshow', onPageShow))
  cleanups.push(() => document.removeEventListener('visibilitychange', handleVisibilityChange))

  // Menu
  const menuBtn = container.querySelector('#menuBtn') as HTMLElement
  const overlay = container.querySelector('#overlayMenu') as HTMLElement
  const closeBtn = container.querySelector('#closeMenu') as HTMLElement
  menuBtn?.addEventListener('click', () => { overlay?.classList.add('open'); document.body.style.overflow = 'hidden' })
  closeBtn?.addEventListener('click', () => { overlay?.classList.remove('open'); document.body.style.overflow = '' })
  overlay?.querySelectorAll('a').forEach(a => a.addEventListener('click', () => { overlay.classList.remove('open'); document.body.style.overflow = '' }))

  // Scroll reveal
  const obs = new IntersectionObserver(entries => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); obs.unobserve(e.target) } })
  }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' })
  container.querySelectorAll('.reveal').forEach(el => obs.observe(el))
  cleanups.push(() => obs.disconnect())

  // Video moment caption reveal
  const vmObs = new IntersectionObserver(entries => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); vmObs.unobserve(e.target) } })
  }, { threshold: 0.25 })
  container.querySelectorAll('.video-moment').forEach(el => vmObs.observe(el))
  cleanups.push(() => vmObs.disconnect())

  // Nav scroll
  const navEl = container.querySelector('#mainNav') as HTMLElement
  const handleScroll = () => navEl?.classList.toggle('nav-scrolled', window.scrollY > 50)
  window.addEventListener('scroll', handleScroll)
  cleanups.push(() => window.removeEventListener('scroll', handleScroll))

  // Per-section scroll color transition
  const colorObs = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('section-color')
      }
    })
  }, { threshold: 0.3, rootMargin: '0px 0px -10% 0px' })
  container.querySelectorAll('.hero, .video-moment, .data-sources-section, .about-section, .services-section, .featured-section, .contact-section').forEach(section => colorObs.observe(section))
  cleanups.push(() => colorObs.disconnect())

  // Contact form
  const contactForm = container.querySelector('#contactForm') as HTMLFormElement
  contactForm?.addEventListener('submit', (e) => {
    e.preventDefault()
    const btn = contactForm.querySelector('.form-submit') as HTMLElement
    if (btn) { btn.textContent = 'Sent!'; setTimeout(() => { btn.textContent = 'Send Message' }, 2000) }
  })

  // Login Modal
  const loginBtn = container.querySelector('#loginBtn') as HTMLElement
  const loginOverlay = container.querySelector('#loginOverlay') as HTMLElement
  const loginClose = container.querySelector('#loginClose') as HTMLElement
  const loginForm = container.querySelector('#loginForm') as HTMLFormElement
  const loginError = container.querySelector('#loginError') as HTMLElement

  loginBtn?.addEventListener('click', () => { loginOverlay?.classList.add('open'); document.body.style.overflow = 'hidden' })
  loginClose?.addEventListener('click', () => { loginOverlay?.classList.remove('open'); document.body.style.overflow = '' })
  loginOverlay?.addEventListener('click', (e) => { if (e.target === loginOverlay) { loginOverlay.classList.remove('open'); document.body.style.overflow = '' } })

  loginForm?.addEventListener('submit', (e) => {
    e.preventDefault()
    const email = (container.querySelector('#loginEmail') as HTMLInputElement).value
    const pass = (container.querySelector('#loginPassword') as HTMLInputElement).value
    if (email === 'izaan@breakingrecords.us' && pass === 'admin') {
      loginError?.classList.remove('show')
      const user = JSON.stringify({ id: '1', name: 'Izaan Ali', email, role: 'Admin' })
      localStorage.setItem('br_user', user)
      loginOverlay?.classList.remove('open')
      document.body.style.overflow = ''
      navigate('/dashboard')
    } else {
      loginError?.classList.add('show')
    }
  })

  // Data Sources + Release Status Pipeline Animation
  const pipelineSection = container.querySelector('#pipeline') as HTMLElement
  let pipelineStarted = false
  if (pipelineSection) {
    const pipelineObs = new IntersectionObserver(entries => {
      entries.forEach(e => {
        if (e.isIntersecting && !pipelineStarted) {
          pipelineStarted = true
          runPipeline(container)
        }
      })
    }, { threshold: 0.2 })
    pipelineObs.observe(pipelineSection)
    cleanups.push(() => pipelineObs.disconnect())
  }

  return () => { cleanups.forEach(fn => fn()) }
}

function runPipeline(container: HTMLElement) {
  const sources = container.querySelectorAll('.ds-source-card')
  const statusSteps = container.querySelectorAll('.status-step')
  const progressBar = container.querySelector('#progressBar') as HTMLElement
  const platformStatuses = ['Connected', 'Published', 'Published', 'Published', 'Published', 'Registered', 'Configured', 'Scheduled', 'Scheduled']
  const stepTimes = ['Just now', '2s ago', '5s ago', '8s ago', '10s ago', '']

  function reset() {
    sources.forEach(s => {
      s.classList.remove('active')
      const status = s.querySelector('.ds-source-status')
      if (status) status.textContent = 'Pending...'
    })
    statusSteps.forEach(s => {
      s.classList.remove('active')
      const dot = s.querySelector('.status-step-dot')
      const time = s.querySelector('.status-step-time')
      if (dot) dot.textContent = ''
      if (time) time.textContent = ''
    })
    if (progressBar) progressBar.style.width = '0%'
  }

  function animate() {
    reset()
    let delay = 0

    // Animate data source cards
    sources.forEach((source, i) => {
      setTimeout(() => {
        source.classList.add('active')
        const status = source.querySelector('.ds-source-status')
        if (status) status.textContent = platformStatuses[i] || 'Done'
        if (progressBar) progressBar.style.width = ((i + 1) / sources.length * 60) + '%'
      }, delay + i * 300)
    })

    // Animate release status steps
    const statusDelay = delay + sources.length * 300 + 500
    statusSteps.forEach((s, i) => {
      setTimeout(() => {
        s.classList.add('active')
        const dot = s.querySelector('.status-step-dot')
        if (dot) dot.textContent = '\u2713'
        const time = s.querySelector('.status-step-time')
        if (stepTimes[i] && time) time.textContent = stepTimes[i]
        if (progressBar) progressBar.style.width = (60 + (i + 1) / statusSteps.length * 40) + '%'
      }, statusDelay + i * 500)
    })

    // Loop
    const totalTime = statusDelay + statusSteps.length * 500 + 4000
    setTimeout(animate, totalTime)
  }

  animate()
}

// ─── ASCII Grid Record Animation (Aletheia-style) ───
// Single continuous frame counter — no pauses between phases.
// Phases: draw-in → spin → platinum morph → shatter

const COLS = 44
const ROWS = 22

// Frame budgets (continuous, no gaps) — 45ms per frame (~22fps), slower & gradual
const DRAW_END    = 55   // frames 0-54: rings draw in slowly
const SPIN_END    = 95   // frames 55-94: spinning vinyl
const PLAT_END    = 140  // frames 95-139: morph to platinum
const SHATTER_END = 175  // frames 140-174: shatter apart
const LOGO_START  = 175  // frames 175+: star logo fades in
const LOGO_HOLD   = 220  // frames 195-219: logo holds
const TOTAL = LOGO_HOLD

// Colors — platinum/silver palette (no gold)
const K = {
  vinyl: '#1a1a1a',
  vinylLight: '#333',
  groove: '#888',
  grooveDark: '#666',
  label: '#444',
  center: '#111',
  platinum: '#b0b0b0',
  platBright: '#d0d0d0',
  platShine: '#e8e8e8',
  platHighlight: '#f0f0f0',
  platMid: '#999',
  crack: '#c8c8c8',
  empty: 'transparent',
}

type Cell = { char: string; color: string }
const EMPTY: Cell = { char: ' ', color: K.empty }

const GROOVE = ['~', '-', '=', ':', '.', ',', ';']
const VINYL  = ['@', '#', '%', '&', '*', 'O', 'o', '+']
const PLAT   = ['$', '#', '@', '*', '%', '&', 'O', '+']
const BREAK  = ['/', '\\', '|', '*', '+', 'x', '\'', '`', '^', '.']

function pick(arr: string[], y: number, x: number, f: number): string {
  return arr[((y * 17 + x * 7 + f * 3) & 0x7fffffff) % arr.length]
}

function d(x: number, y: number): number {
  const dx = (x - COLS / 2) * 0.48, dy = y - ROWS / 2
  return Math.sqrt(dx * dx + dy * dy)
}
function a(x: number, y: number): number {
  return Math.atan2(y - ROWS / 2, (x - COLS / 2) * 0.48)
}

// Procedural 5-pointed star — computed per-cell
function isInsideStar(px: number, py: number, cx: number, cy: number, outerR: number, innerR: number): boolean {
  const dx = (px - cx) * 0.48 // aspect ratio correction
  const dy = py - cy
  const angle = Math.atan2(dy, dx)
  const dist = Math.sqrt(dx * dx + dy * dy)

  // 5-pointed star: alternating outer/inner vertices
  const sliceAngle = Math.PI / 5
  // Rotate so top point is up (-PI/2)
  const a = ((angle + Math.PI / 2) % (Math.PI * 2) + Math.PI * 2) % (Math.PI * 2)
  const slice = Math.floor(a / sliceAngle)
  const sliceLocal = a - slice * sliceAngle

  // Interpolate between outer and inner radius
  const r = slice % 2 === 0
    ? outerR - (outerR - innerR) * (sliceLocal / sliceAngle)
    : innerR + (outerR - innerR) * (sliceLocal / sliceAngle)

  return dist <= r
}

function renderCell(x: number, y: number, frame: number): Cell {
  const dd = d(x, y)
  const aa = a(x, y)

  // Hard clip — nothing renders beyond max radius (except during star phase)
  if (frame < LOGO_START && dd > 9.8) return EMPTY

  // ── Phase 5: Star Logo (LOGO_START → TOTAL) ──
  if (frame >= LOGO_START) {
    const logoT = Math.min(1, (frame - LOGO_START) / 12)

    const cx = COLS / 2, cy = ROWS / 2
    if (!isInsideStar(x, y, cx, cy, 9, 3.6)) return EMPTY

    // Radial wipe-in
    const cellDist = Math.sqrt(Math.pow((x - cx) * 0.48, 2) + Math.pow(y - cy, 2))
    if (cellDist > logoT * 11) return EMPTY

    // Edge detection — lighter at edges for definition
    const isEdge = !isInsideStar(x + 1, y, cx, cy, 8.5, 3.3) ||
                   !isInsideStar(x - 1, y, cx, cy, 8.5, 3.3) ||
                   !isInsideStar(x, y + 1, cx, cy, 8.5, 3.3) ||
                   !isInsideStar(x, y - 1, cx, cy, 8.5, 3.3)

    if (isEdge) return { char: '#', color: '#222' }

    const shimmer = Math.sin(frame * 0.25 + x * 0.4 + y * 0.6) > 0.4
    return { char: shimmer ? '@' : '#', color: '#111' }
  }

  // ── Phase 1: Draw in — full disc fills from center outward ──
  if (frame < DRAW_END) {
    const t = frame / DRAW_END // 0→1
    const maxR = 9.5

    // Linear fill — simple and visible from frame 1
    const drawnRadius = 1 + t * (maxR - 1) // starts at radius 1, grows to maxR
    if (dd > drawnRadius) return EMPTY

    if (dd < 1.2) return { char: 'o', color: K.center }
    if (dd < 3.5) {
      if (dd < 1.8) return { char: '@', color: K.center }
      return { char: pick(['*', '+', '.'], y, x, 0), color: K.vinylLight }
    }
    if (dd < 4.2) return { char: 'O', color: K.vinyl }

    const ring = Math.floor((dd - 4.2) * 2)
    const w = Math.sin(aa * 3 + dd * 0.5 + frame * 0.04)
    if (ring % 3 === 0) return { char: w > 0.3 ? '=' : w > -0.3 ? '-' : '~', color: K.groove }
    if (ring % 3 === 1) return { char: pick(VINYL, y, x, frame), color: dd > 7.5 ? K.grooveDark : K.vinylLight }
    return { char: pick(GROOVE, y, x, frame), color: K.groove }
  }

  // ── Phase 2: Spin (DRAW_END → SPIN_END) ──
  if (frame < SPIN_END) {
    const t = (frame - DRAW_END) / (SPIN_END - DRAW_END)
    const spin = t * 4 + t * t * 3 // accelerating rotation

    if (dd > 9.8) return EMPTY
    if (dd < 1.2) return { char: 'o', color: K.center }

    if (dd < 3.5) {
      if (dd < 1.8) return { char: '@', color: K.center }
      const label = 'BREAKING RECORDS '
      const ra = ((aa + spin) % (Math.PI * 2) + Math.PI * 2) % (Math.PI * 2)
      const idx = Math.floor(ra / (Math.PI * 2) * label.length)
      if (dd > 2.2 && dd < 3.2) return { char: label[idx % label.length], color: K.label }
      return { char: '*', color: K.vinylLight }
    }
    if (dd < 4.2) return { char: 'O', color: K.vinyl }

    const ra = aa + spin
    const ring = Math.floor((dd - 4.2) * 2)
    const w = Math.sin(ra * 4 + dd * 0.8 + frame * 0.06)
    const shimmer = Math.sin(frame * 0.35 + dd * 2 + aa * 3) > 0.65

    if (ring % 3 === 0) {
      const ch = w > 0.4 ? '=' : w > 0 ? '-' : w > -0.4 ? '~' : ':'
      return { char: shimmer ? pick(GROOVE, y, x, frame) : ch, color: K.groove }
    }
    if (ring % 3 === 1) return { char: pick(VINYL, y, x, frame), color: shimmer ? K.vinyl : K.vinylLight }
    return { char: shimmer ? '*' : pick(GROOVE, y, x, frame), color: K.grooveDark }
  }

  // ── Phase 3: Platinum morph (SPIN_END → PLAT_END) ──
  if (frame < PLAT_END) {
    const t = (frame - SPIN_END) / (PLAT_END - SPIN_END) // 0→1
    const eased = 1 - Math.pow(1 - t, 3) // easeOutCubic
    const spin = 7 + t * 2
    const morphWave = eased * 11 // radial wave

    if (dd > 9.8) return EMPTY
    if (dd < 1.2) return { char: 'o', color: dd < morphWave ? K.platHighlight : K.center }

    const morphed = dd < morphWave

    if (dd < 3.5) {
      if (dd < 1.8) return { char: '@', color: morphed ? K.platBright : K.center }
      const lbl = 'BREAKING RECORDS '
      const ra = ((aa + spin) % (Math.PI * 2) + Math.PI * 2) % (Math.PI * 2)
      const idx = Math.floor(ra / (Math.PI * 2) * lbl.length)
      if (dd > 2.2 && dd < 3.2) return { char: lbl[idx % lbl.length], color: morphed ? K.platMid : K.label }
      return { char: morphed ? '#' : '*', color: morphed ? K.platinum : K.vinylLight }
    }

    if (dd < 4.2) return { char: 'O', color: morphed ? K.platBright : K.vinyl }

    const ra = aa + spin
    const ring = Math.floor((dd - 4.2) * 2)
    const w = Math.sin(ra * 4 + dd * 0.8 + frame * 0.04)
    const sparkle = Math.sin(frame * 0.5 + dd * 3 + aa * 5) > 0.7

    if (!morphed) {
      if (ring % 3 === 0) return { char: w > 0 ? '=' : '-', color: K.groove }
      return { char: pick(VINYL, y, x, frame), color: K.vinylLight }
    }

    // Platinum surface with shimmer
    if (sparkle) return { char: pick(['*', '+', '#'], y, x, frame), color: K.platHighlight }
    if (ring % 3 === 0) return { char: w > 0.3 ? '=' : w > -0.3 ? '-' : '~', color: K.platBright }
    if (ring % 3 === 1) return { char: pick(PLAT, y, x, frame), color: K.platinum }
    return { char: pick(GROOVE, y, x, frame), color: K.platBright }
  }

  // ── Phase 4: Shatter (PLAT_END → SHATTER_END) ──
  const t = (frame - PLAT_END) / (SHATTER_END - PLAT_END) // 0→1

  // Last 20% — fully empty, clean slate for star
  if (t > 0.8) return EMPTY

  // Global dissolve — everything fades
  if (t > 0.3) {
    const dissolve = (t - 0.3) / 0.5 // 0→1 over the middle portion
    const hash = ((x * 31 + y * 17 + frame * 7) & 0xff) / 255
    if (hash < dissolve * dissolve * 1.5) return EMPTY
  }

  // Platinum crack lines
  const numCracks = 8
  let onCrack = false
  for (let i = 0; i < numCracks; i++) {
    const ca = (i / numCracks) * Math.PI * 2 + 0.3
    const diff = Math.abs(((aa - ca + Math.PI * 3) % (Math.PI * 2)) - Math.PI)
    if (diff < 0.06 + t * 0.18 && dd < 9.5 && dd > 1.5) onCrack = true
  }
  if (onCrack && t > 0.05 && t < 0.5) {
    return { char: pick(BREAK, y, x, frame), color: K.platHighlight }
  }

  // Pieces drift apart
  const sector = Math.floor(((aa + Math.PI) / (Math.PI * 2)) * numCracks)
  const drift = t * t * 10
  const fx = Math.cos(aa + (sector % 2 === 0 ? 0.2 : -0.2)) * drift
  const fy = Math.sin(aa + (sector % 2 === 0 ? 0.2 : -0.2)) * drift * 0.5
  const srcX = x - fx / 0.48
  const srcY = y - fy
  const srcD = d(Math.round(srcX), Math.round(srcY))

  if (srcD > 9.8 || srcD < 1) return EMPTY
  if (dd > 9.8 + drift * 2) return EMPTY

  if (t > 0.5) {
    return { char: pick(['.', ',', '\'', '`'], y, x, frame), color: K.platMid }
  }
  return { char: pick(PLAT, y, x, frame), color: K.platinum }
}

// ─── ASCII Grid Component — direct DOM, zero React reconciliation ───
function AsciiRecordGrid({ onDone }: { onDone: () => void }) {
  const onDoneRef = useRef(onDone)
  onDoneRef.current = onDone
  const animRef = useRef<{ done: boolean; rafId: number }>({ done: false, rafId: 0 })

  // Callback ref — runs every time the <pre> mounts, guaranteed fresh DOM
  const preCallback = useCallback((pre: HTMLPreElement | null) => {
    // Cleanup previous animation
    if (animRef.current.rafId) cancelAnimationFrame(animRef.current.rafId)
    animRef.current.done = true

    if (!pre) return

    // Clear any leftover children from HMR
    pre.innerHTML = ''

    animRef.current.done = false
    let startTime = 0
    const MS_PER_FRAME = 45

    const rowEls: HTMLDivElement[] = []
    for (let y = 0; y < ROWS; y++) {
      const div = document.createElement('div')
      div.style.whiteSpace = 'pre'
      pre.appendChild(div)
      rowEls.push(div)
    }

    function renderFrame(f: number) {
      for (let y = 0; y < ROWS; y++) {
        let html = ''
        let hasContent = false
        for (let x = 0; x < COLS; x++) {
          const cell = renderCell(x, y, f)
          if (cell.color === K.empty) {
            html += ' '
          } else {
            hasContent = true
            const bold = cell.char === '@' || cell.char === '#' || cell.char === '*' || cell.char === 'O'
            html += bold
              ? `<b style="color:${cell.color}">${cell.char}</b>`
              : `<span style="color:${cell.color}">${cell.char}</span>`
          }
        }
        rowEls[y].innerHTML = hasContent ? html : ' '.repeat(COLS)
      }
    }

    // Render frame 0 immediately
    renderFrame(0)

    function loop(now: number) {
      if (animRef.current.done) return
      if (!startTime) startTime = now

      const frame = Math.floor((now - startTime) / MS_PER_FRAME) + 1

      if (frame > TOTAL) {
        if (!animRef.current.done) {
          animRef.current.done = true
          onDoneRef.current()
        }
        return
      }

      renderFrame(frame)
      animRef.current.rafId = requestAnimationFrame(loop)
    }

    animRef.current.rafId = requestAnimationFrame(loop)
  }, [])

  return (
    <pre
      ref={preCallback}
      style={{
        fontFamily: "'JetBrains Mono', 'Courier New', monospace",
        fontSize: 'clamp(8px, 1.1vw, 12px)',
        lineHeight: 1.25,
        letterSpacing: '0.05em',
        margin: 0,
        padding: 0,
      }}
    />
  )
}

export default function Landing() {
  const containerRef = useRef<HTMLDivElement>(null)
  const navigate = useNavigate()
  const cleanupRef = useRef<(() => void) | null>(null)
  const [splashDone, setSplashDone] = useState(false)
  const [splashExiting, setSplashExiting] = useState(false)
  const [titleClass, setTitleClass] = useState('')

  useEffect(() => {
    // Inject CSS
    const styleEl = document.createElement('style')
    styleEl.setAttribute('data-landing', 'true')
    styleEl.textContent = LANDING_CSS
    document.head.appendChild(styleEl)

    // Inject Google Fonts
    const fontLink = document.createElement('link')
    fontLink.href = 'https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&family=Space+Grotesk:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500&display=swap'
    fontLink.rel = 'stylesheet'
    fontLink.setAttribute('data-landing', 'true')
    document.head.appendChild(fontLink)

    // Prime hero video CDN + file while splash runs
    const preconnect = document.createElement('link')
    preconnect.rel = 'preconnect'
    preconnect.href = 'https://res.cloudinary.com'
    preconnect.crossOrigin = 'anonymous'
    preconnect.setAttribute('data-landing', 'true')
    document.head.appendChild(preconnect)

    const heroPreload = document.createElement('link')
    heroPreload.rel = 'preload'
    heroPreload.as = 'video'
    heroPreload.type = 'video/mp4'
    heroPreload.href =
      window.matchMedia('(max-width: 768px)').matches ? HERO_VIDEO.mobile : HERO_VIDEO.desktop
    heroPreload.setAttribute('data-landing', 'true')
    document.head.appendChild(heroPreload)

    // Override body for landing page
    const prevBg = document.body.style.backgroundColor
    const prevColor = document.body.style.color
    const prevOverflow = document.body.style.overflowX
    document.body.style.backgroundColor = '#000'
    document.body.style.color = '#fff'
    document.body.style.overflowX = 'hidden'
    document.body.style.overflow = 'hidden'

    // Show title immediately — it stays until star animation finishes
    setTitleClass('show')

    return () => {
      document.head.querySelectorAll('[data-landing]').forEach(el => el.remove())
      document.body.style.backgroundColor = prevBg
      document.body.style.color = prevColor
      document.body.style.overflowX = prevOverflow
      document.body.style.overflow = ''
      cleanupRef.current?.()
    }
  }, [])

  const titleRef = useRef<HTMLDivElement>(null)

  const handleAsciiDone = useCallback(() => {
    const el = titleRef.current
    if (!el) { setSplashExiting(true); return }

    // Render text to an offscreen canvas to sample pixel positions
    const rect = el.getBoundingClientRect()
    const dpr = window.devicePixelRatio || 1
    const w = Math.ceil(rect.width)
    const h = Math.ceil(rect.height)

    const offscreen = document.createElement('canvas')
    offscreen.width = w * dpr
    offscreen.height = h * dpr
    const octx = offscreen.getContext('2d')!
    octx.scale(dpr, dpr)
    const style = getComputedStyle(el)
    octx.font = `${style.fontWeight} ${style.fontSize} ${style.fontFamily}`
    octx.fillStyle = '#111'
    octx.textBaseline = 'top'
    octx.letterSpacing = style.letterSpacing
    octx.fillText(el.textContent || '', 0, 0)

    // Sample dark pixels → particles
    const imgData = octx.getImageData(0, 0, offscreen.width, offscreen.height)
    const step = 2 // sample every 2px for density
    interface Particle { x: number; y: number; vx: number; vy: number; life: number }
    const particles: Particle[] = []
    for (let py = 0; py < offscreen.height; py += step * dpr) {
      for (let px = 0; px < offscreen.width; px += step * dpr) {
        const idx = (py * offscreen.width + px) * 4
        if (imgData.data[idx + 3] > 80) { // has alpha
          particles.push({
            x: px / dpr,
            y: py / dpr,
            vx: (Math.random() - 0.5) * 4,
            vy: (Math.random() - 0.5) * 4 - 1.5,
            life: 1,
          })
        }
      }
    }

    // Hide original text, overlay canvas
    el.style.opacity = '0'
    const canvas = document.createElement('canvas')
    canvas.width = w * dpr
    canvas.height = h * dpr
    canvas.style.width = w + 'px'
    canvas.style.height = h + 'px'
    canvas.className = 'splash-title-canvas'
    el.parentElement!.appendChild(canvas)
    const ctx = canvas.getContext('2d')!

    let frame = 0
    function animatePixels() {
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      ctx.save()
      ctx.scale(dpr, dpr)

      let alive = 0
      for (const p of particles) {
        if (p.life <= 0) continue
        alive++
        p.x += p.vx
        p.y += p.vy
        p.vy += 0.08 // gravity
        p.vx *= 0.99
        p.life -= 0.025

        ctx.globalAlpha = Math.max(0, p.life)
        ctx.fillStyle = '#111'
        ctx.fillRect(p.x, p.y, step, step)
      }

      ctx.restore()
      frame++
      if (alive > 0 && frame < 60) {
        requestAnimationFrame(animatePixels)
      } else {
        canvas.remove()
        setSplashExiting(true)
        setTimeout(() => {
          setSplashDone(true)
          document.body.style.overflow = ''
        }, 800)
      }
    }

    requestAnimationFrame(animatePixels)
  }, [])

  // Start hero buffering as soon as markup is in the DOM (during splash)
  useEffect(() => {
    const hero = containerRef.current?.querySelector('#heroVideoBg video') as HTMLVideoElement | null
    if (!hero) return
    hero.muted = true
    hero.defaultMuted = true
    hero.preload = 'auto'
    if (hero.readyState === 0) hero.load()
  }, [])

  // Init landing scripts after splash is done
  useEffect(() => {
    if (splashDone && containerRef.current) {
      cleanupRef.current = initLandingScripts(containerRef.current, navigate)
      initScrollEffects(containerRef.current)
    }
  }, [splashDone, navigate])

  return (
    <>
      {!splashDone && (
        <div className={`splash-screen ${splashExiting ? 'splash-exit' : ''}`}>
          <div className="splash-ascii-wrap">
            <AsciiRecordGrid onDone={handleAsciiDone} />
          </div>
          <div className="splash-title-wrap">
            <div ref={titleRef} className={`splash-title ${titleClass}`}>Breaking Records, Inc.</div>
          </div>
        </div>
      )}
      <div
        ref={containerRef}
        className="landing-wrapper"
        style={{ opacity: splashDone ? 1 : 0, transition: 'opacity 0.8s ease' }}
        dangerouslySetInnerHTML={{ __html: LANDING_HTML }}
      />
    </>
  )
}

function initScrollEffects(container: HTMLElement) {
  // Parallax on video backgrounds
  const videoBgs = container.querySelectorAll('.about-bg, .services-bg, .featured-bg, .ds-bg')

  const handleParallax = () => {
    videoBgs.forEach(bg => {
      const rect = (bg as HTMLElement).getBoundingClientRect()
      const speed = 0.15
      const yOffset = (rect.top * speed)
      const videoEl = bg.querySelector('video') as HTMLElement
      if (videoEl) {
        videoEl.style.transform = `translateY(${yOffset}px) scale(1.1)`
      }
    })
  }
  window.addEventListener('scroll', handleParallax, { passive: true })

  // Scale-in and slide effects via Intersection Observer
  const effectObs = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('visible')
        effectObs.unobserve(e.target)
      }
    })
  }, { threshold: 0.15, rootMargin: '0px 0px -60px 0px' })

  container.querySelectorAll('.scale-in, .slide-left, .slide-right, .blur-in').forEach(el => effectObs.observe(el))

  // Add scroll-triggered classes to existing elements for stagger
  const aboutCards = container.querySelectorAll('.about-stat-card')
  aboutCards.forEach((card, i) => {
    card.classList.add('scale-in')
    ;(card as HTMLElement).style.transitionDelay = `${i * 0.1}s`
    effectObs.observe(card)
  })

  const serviceCards = container.querySelectorAll('.service-card')
  serviceCards.forEach((card, i) => {
    ;(card as HTMLElement).style.transitionDelay = `${i * 0.08}s`
  })

  const releaseRows = container.querySelectorAll('.release-row')
  releaseRows.forEach((row, i) => {
    row.classList.add('slide-right')
    ;(row as HTMLElement).style.transitionDelay = `${i * 0.05}s`
    effectObs.observe(row)
  })

  // Section title scale effect
  const sectionTitles = container.querySelectorAll('.section-title, .hero-title, .footer-brand')
  const titleObs = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        (e.target as HTMLElement).style.transition = 'transform 0.8s cubic-bezier(0.16,1,0.3,1)'
        ;(e.target as HTMLElement).style.transform = 'scale(1)'
        titleObs.unobserve(e.target)
      }
    })
  }, { threshold: 0.2 })
  sectionTitles.forEach(t => {
    (t as HTMLElement).style.transform = 'scale(0.92)'
    titleObs.observe(t)
  })
}
