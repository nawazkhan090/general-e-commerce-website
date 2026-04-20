import React, { useState, useEffect, useRef, useCallback } from "react";

const CSS = `
@import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;0,600;0,700;1,300;1,400;1,500&family=Raleway:wght@200;300;400;500;600;700&display=swap');

*{margin:0;padding:0;box-sizing:border-box}
:root{
  --gold:#c9a96e;--gold2:#f0d080;--gold3:#8a6928;--gold4:rgba(201,169,110,0.12);
  --bg:#05040a;--bg2:#0a0812;--bg3:#100e1a;--bg4:#181422;
  --text:#f5ede0;--text2:#b89a78;--text3:#6a5840;
  --border:rgba(201,169,110,0.15);--border2:rgba(201,169,110,0.38);
  --glow:rgba(201,169,110,0.35);
  --nav-h:70px;
}
html{scroll-behavior:smooth}
body{font-family:'Raleway',sans-serif;background:var(--bg);color:var(--text);overflow-x:hidden;min-height:100vh;cursor:default}
button{cursor:pointer;font-family:'Raleway',sans-serif}
a{text-decoration:none;color:inherit}
img{display:block;width:100%;height:100%;object-fit:cover}

::-webkit-scrollbar{width:3px}
::-webkit-scrollbar-track{background:var(--bg)}
::-webkit-scrollbar-thumb{background:linear-gradient(var(--gold3),var(--gold));border-radius:3px}

#bgCanvas{position:fixed;top:0;left:0;width:100%;height:100%;z-index:0;pointer-events:none}
nav,main,#toastArea{position:relative;z-index:10}

/* ─── NAV ─── */
nav{
  position:sticky;top:0;z-index:500;
  height:var(--nav-h);display:flex;align-items:center;padding:0 3rem;gap:1.8rem;
  background:rgba(5,4,10,0.95);backdrop-filter:blur(30px) saturate(180%);
  border-bottom:1px solid var(--border);
}
nav::after{content:'';position:absolute;bottom:0;left:8%;right:8%;height:1px;background:linear-gradient(90deg,transparent,var(--gold),transparent);opacity:0.4}

.logo{
  font-family:'Cormorant Garamond',serif;font-size:1.45rem;font-weight:700;
  letter-spacing:0.32em;cursor:pointer;white-space:nowrap;flex-shrink:0;
  background:linear-gradient(90deg,#8a6020,#e8c060,#f5d888,#c9a030,#e8c060,#8a6020);
  background-size:400% auto;-webkit-background-clip:text;-webkit-text-fill-color:transparent;
  background-clip:text;animation:shimmer 5s linear infinite;
}
.logo-sub{font-size:0.35rem;letter-spacing:0.5em;display:block;text-align:center;-webkit-text-fill-color:var(--gold3);background:none;opacity:0.75;margin-top:-2px}

.nav-links{display:flex;gap:0;flex-shrink:0}
.navbtn{
  background:none;border:none;border-bottom:1px solid transparent;
  color:rgba(245,237,224,0.4);font-size:0.6rem;letter-spacing:0.28em;
  text-transform:uppercase;padding:0.45rem 0.85rem;cursor:pointer;
  transition:all 0.4s;font-weight:500;position:relative;overflow:hidden;
}
.navbtn::before{content:'';position:absolute;bottom:0;left:50%;right:50%;height:1px;background:var(--gold);transition:all 0.4s}
.navbtn:hover::before,.navbtn.active::before{left:0;right:0}
.navbtn:hover,.navbtn.active{color:var(--gold)}

.search-bar{
  flex:1;max-width:300px;margin:0 auto;
  display:flex;align-items:center;
  background:rgba(10,8,18,0.6);border:1px solid var(--border);padding:0.4rem 0.85rem;gap:0.5rem;
  transition:all 0.4s;position:relative;
}
.search-bar:focus-within{border-color:rgba(201,169,110,0.6);box-shadow:0 0 24px rgba(201,169,110,0.08)}
.search-bar input{flex:1;background:none;border:none;color:var(--text);font-size:0.7rem;letter-spacing:0.07em;outline:none;font-family:'Raleway',sans-serif;min-width:0}
.search-bar input::placeholder{color:var(--text3)}
.search-drop{position:absolute;top:calc(100%+6px);left:0;right:0;background:#0a0812;border:1px solid var(--border2);z-index:800;box-shadow:0 30px 80px rgba(0,0,0,0.95)}
.sditem{padding:0.7rem 0.9rem;display:flex;align-items:center;gap:0.75rem;cursor:pointer;border-bottom:1px solid var(--border);transition:background 0.2s;font-size:0.78rem}
.sditem:hover{background:rgba(201,169,110,0.06)}
.sditem img{width:42px;height:42px;object-fit:cover;border:1px solid var(--border);flex-shrink:0;min-width:42px;min-height:42px}

/* desktop actions */
.nav-actions{display:flex;gap:0.5rem;align-items:center;flex-shrink:0;margin-left:auto}
.icobtn{
  position:relative;background:none;border:1px solid var(--border);
  border-radius:50%;width:38px;height:38px;display:flex;align-items:center;
  justify-content:center;cursor:pointer;color:var(--gold);font-size:14px;transition:all 0.35s;
}
.icobtn:hover{background:rgba(201,169,110,0.12);border-color:var(--border2);box-shadow:0 0 18px rgba(201,169,110,0.2);transform:scale(1.05)}
.icobtn.on{color:#e74c3c;border-color:rgba(231,76,60,0.4)}
.badge{position:absolute;top:-5px;right:-5px;background:linear-gradient(135deg,var(--gold),var(--gold2));color:#05040a;border-radius:50%;width:16px;height:16px;font-size:8px;font-weight:800;display:flex;align-items:center;justify-content:center;animation:pulse-badge 2s ease infinite}
.acc-btn{background:none;border:1px solid var(--border);color:rgba(245,237,224,0.55);padding:0 0.9rem;height:36px;font-size:0.56rem;letter-spacing:0.2em;text-transform:uppercase;cursor:pointer;transition:all 0.35s}
.acc-btn:hover{border-color:var(--gold);color:var(--gold);box-shadow:0 0 18px rgba(201,169,110,0.15)}

/* ── MOBILE NAV ICONS (compact, no circle borders) ── */
.mob-icon-btn{
  display:none;
  position:relative;background:none;border:none;
  color:var(--gold);font-size:18px;cursor:pointer;
  padding:6px;line-height:1;transition:opacity 0.25s;flex-shrink:0;
}
.mob-icon-btn:active{opacity:0.6}
.mob-icon-btn .badge{top:-3px;right:-3px;width:14px;height:14px;font-size:7px}

/* hamburger — minimal, no border box */
.ham-btn{
  display:none;background:none;border:none;
  color:var(--gold);padding:6px;cursor:pointer;flex-shrink:0;
  transition:opacity 0.25s;line-height:1;
}
.ham-btn:active{opacity:0.6}
.ham-icon{display:flex;flex-direction:column;gap:4px;width:20px}
.ham-icon span{display:block;height:1.5px;background:var(--gold);transition:all 0.35s;transform-origin:center}
.ham-open .ham-icon span:nth-child(1){transform:translateY(5.5px) rotate(45deg)}
.ham-open .ham-icon span:nth-child(2){opacity:0;transform:scaleX(0)}
.ham-open .ham-icon span:nth-child(3){transform:translateY(-5.5px) rotate(-45deg)}

/* ── MOBILE MENU DRAWER ── */
.mob-menu{
  display:none;position:fixed;inset:0;top:var(--nav-h);z-index:490;
  background:rgba(5,4,10,0.98);backdrop-filter:blur(40px);
  flex-direction:column;gap:0;
  border-top:1px solid var(--border);
  animation:slideDown 0.3s cubic-bezier(0.22,1,0.36,1);
  overflow-y:auto;
}
.mob-menu.open{display:flex}

/* search inside drawer */
.mob-search{
  display:flex;align-items:center;gap:0.7rem;
  margin:1.5rem 1.5rem 0.5rem;
  background:rgba(10,8,18,0.8);border:1px solid var(--border);
  padding:0.75rem 1rem;
}
.mob-search input{
  flex:1;background:none;border:none;color:var(--text);
  font-size:0.88rem;outline:none;font-family:'Raleway',sans-serif;
  letter-spacing:0.04em;
}
.mob-search input::placeholder{color:var(--text3);font-size:0.82rem}

/* nav links in drawer */
.mob-nav-btn{
  background:none;border:none;border-bottom:1px solid var(--border);
  color:rgba(245,237,224,0.55);
  font-size:0.78rem;letter-spacing:0.28em;text-transform:uppercase;
  padding:1.05rem 1.5rem;cursor:pointer;text-align:left;
  transition:all 0.25s;font-family:'Raleway',sans-serif;font-weight:500;
  width:100%;display:flex;align-items:center;justify-content:space-between;
}
.mob-nav-btn::after{content:'›';color:var(--gold3);font-size:1rem;transition:transform 0.25s}
.mob-nav-btn:hover{color:var(--gold);background:rgba(201,169,110,0.04);padding-left:2rem}
.mob-nav-btn:hover::after{transform:translateX(4px);color:var(--gold)}

/* quick actions row at bottom of drawer */
.mob-quick{
  display:flex;gap:0;margin-top:auto;
  border-top:1px solid var(--border);
}
.mob-quick-btn{
  flex:1;background:none;border:none;border-right:1px solid var(--border);
  color:rgba(245,237,224,0.45);padding:1.1rem 0.5rem;
  font-size:0.56rem;letter-spacing:0.18em;text-transform:uppercase;
  cursor:pointer;transition:all 0.25s;font-family:'Raleway',sans-serif;
  display:flex;flex-direction:column;align-items:center;gap:0.35rem;
}
.mob-quick-btn:last-child{border-right:none}
.mob-quick-btn span:first-child{font-size:1.15rem}
.mob-quick-btn:hover{color:var(--gold);background:rgba(201,169,110,0.05)}
.mob-actions{display:none}

/* ── TOAST ── */
#toastArea{position:fixed;bottom:2rem;right:2rem;z-index:9999;display:flex;flex-direction:column;gap:0.5rem;pointer-events:none}
.toast{
  background:rgba(5,4,10,0.97);border:1px solid var(--border2);border-left:2px solid var(--gold);
  color:var(--text);padding:0.85rem 1.2rem;font-size:0.72rem;letter-spacing:0.07em;
  min-width:270px;max-width:320px;display:flex;align-items:center;gap:0.75rem;
  animation:toastIn 0.4s cubic-bezier(0.34,1.56,0.64,1);backdrop-filter:blur(20px);
  box-shadow:0 10px 40px rgba(0,0,0,0.8);
}

/* ── BUTTONS ── */
.btn-gold{
  background:linear-gradient(135deg,#b8882a 0%,#e8c060 40%,#f0d070 60%,#a06020 100%);
  color:#05040a;border:none;padding:0.9rem 2.4rem;
  font-size:0.62rem;letter-spacing:0.3em;text-transform:uppercase;
  cursor:pointer;font-weight:700;transition:all 0.4s;display:inline-block;
  position:relative;overflow:hidden;
}
.btn-gold::before{content:'';position:absolute;inset:0;background:linear-gradient(135deg,transparent 30%,rgba(255,255,255,0.18) 50%,transparent 70%);transform:translateX(-100%);transition:transform 0.5s}
.btn-gold:hover::before{transform:translateX(100%)}
.btn-gold:hover{transform:translateY(-3px);box-shadow:0 12px 40px rgba(201,169,110,0.45)}
.btn-out{
  background:transparent;color:var(--gold);
  border:1px solid rgba(201,169,110,0.4);padding:0.9rem 2.4rem;
  font-size:0.62rem;letter-spacing:0.3em;text-transform:uppercase;
  cursor:pointer;transition:all 0.4s;display:inline-block;position:relative;overflow:hidden;
}
.btn-out::before{content:'';position:absolute;inset:0;background:rgba(201,169,110,0.07);transform:scaleX(0);transform-origin:left;transition:transform 0.4s}
.btn-out:hover::before{transform:scaleX(1)}
.btn-out:hover{border-color:var(--gold);box-shadow:0 0 20px rgba(201,169,110,0.12)}

.gline{width:55px;height:1px;background:linear-gradient(90deg,transparent,var(--gold),transparent);margin:1rem 0 1.6rem}

/* ── LOGIN ── */
.login-wrap{min-height:100vh;display:flex;align-items:center;justify-content:center;position:relative;padding:1.5rem}
.login-bg-img{position:absolute;inset:0;z-index:0}
.login-bg-img img{width:100%;height:100%;object-fit:cover;opacity:0.18;filter:saturate(0.4)}
.login-bg-img::after{content:'';position:absolute;inset:0;background:linear-gradient(135deg,rgba(5,4,10,0.92),rgba(15,10,25,0.85))}
.login-card{
  position:relative;z-index:2;width:100%;max-width:460px;
  background:rgba(10,8,18,0.9);border:1px solid var(--border2);
  padding:2.5rem 3rem;backdrop-filter:blur(30px);
  box-shadow:0 40px 100px rgba(0,0,0,0.7),0 0 0 1px rgba(201,169,110,0.06);
  animation:fadeUp 0.6s cubic-bezier(0.34,1.2,0.64,1);
}
.login-logo{font-family:'Cormorant Garamond',serif;font-size:1.9rem;font-weight:700;letter-spacing:0.35em;background:linear-gradient(90deg,#8a6020,#e8c060,#f5d888,#c9a030,#e8c060);background-size:400% auto;-webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text;animation:shimmer 5s linear infinite;text-align:center;margin-bottom:0.25rem}
.login-sub{font-size:0.58rem;letter-spacing:0.35em;text-transform:uppercase;color:var(--gold3);text-align:center;margin-bottom:1.8rem;opacity:0.8}
.login-tab-row{display:flex;border-bottom:1px solid var(--border);margin-bottom:1.8rem}
.login-tab{flex:1;background:none;border:none;color:rgba(245,237,224,0.4);font-size:0.63rem;letter-spacing:0.18em;text-transform:uppercase;padding:0.65rem;cursor:pointer;transition:all 0.3s;border-bottom:2px solid transparent}
.login-tab.active{color:var(--gold);border-bottom-color:var(--gold)}
.form-field{margin-bottom:1.1rem}
.form-label{font-size:0.56rem;letter-spacing:0.18em;text-transform:uppercase;color:var(--text3);margin-bottom:0.4rem;display:block}
.form-input{width:100%;background:rgba(5,4,10,0.7);border:1px solid var(--border);color:var(--text);padding:0.8rem 1rem;font-size:0.83rem;outline:none;transition:all 0.35s;font-family:'Raleway',sans-serif;}
.form-input:focus{border-color:rgba(201,169,110,0.7);box-shadow:0 0 0 3px rgba(201,169,110,0.06)}
.form-input::placeholder{color:var(--text3)}
.divider{display:flex;align-items:center;gap:1rem;margin:1.3rem 0;color:var(--text3);font-size:0.63rem;letter-spacing:0.12em}
.divider::before,.divider::after{content:'';flex:1;height:1px;background:var(--border)}
.social-login{display:grid;grid-template-columns:1fr 1fr;gap:0.65rem;margin-bottom:1.3rem}
.social-btn{background:rgba(10,8,18,0.5);border:1px solid var(--border);color:var(--text2);padding:0.65rem;font-size:0.68rem;letter-spacing:0.1em;cursor:pointer;transition:all 0.3s;display:flex;align-items:center;justify-content:center;gap:0.5rem}
.social-btn:hover{border-color:var(--border2);color:var(--gold)}
.login-skip{font-size:0.67rem;color:var(--text3);text-align:center;margin-top:1.1rem;cursor:pointer;transition:color 0.3s}
.login-skip:hover{color:var(--gold)}
.login-corner{position:absolute;width:16px;height:16px;border-color:rgba(201,169,110,0.4);border-style:solid}
.lc-tl{top:10px;left:10px;border-width:1px 0 0 1px}.lc-tr{top:10px;right:10px;border-width:1px 1px 0 0}
.lc-bl{bottom:10px;left:10px;border-width:0 0 1px 1px}.lc-br{bottom:10px;right:10px;border-width:0 1px 1px 0}

/* ── HERO ── */
.hero{
  display:grid;grid-template-columns:1fr 1fr;min-height:calc(100vh - var(--nav-h));
  padding:5rem 4rem 4rem;
  background:radial-gradient(ellipse 90% 80% at 65% 50%,rgba(201,169,110,0.05),transparent 65%);
  align-items:center;gap:3rem;
}
.eyebrow{font-size:0.54rem;letter-spacing:0.44em;text-transform:uppercase;color:var(--gold);margin-bottom:1.6rem;display:flex;align-items:center;gap:1rem}
.eyebrow::before{content:'';width:32px;height:1px;background:linear-gradient(90deg,transparent,var(--gold))}
.hero-h1{font-family:'Cormorant Garamond',serif;font-size:clamp(3rem,5vw,5.2rem);font-weight:300;letter-spacing:0.01em;line-height:1.05;margin-bottom:0.5rem}
.hero-h1 .g{background:linear-gradient(90deg,#8a6020,#e8c060,#f5d888,#c9a030,#f0d070,#8a6020);background-size:400% auto;-webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text;animation:shimmer 5s linear infinite}
.hero-sub{font-size:0.83rem;color:var(--text3);line-height:2;max-width:420px;margin-bottom:2.5rem;font-weight:300;letter-spacing:0.04em}
.hero-btns{display:flex;gap:1rem;flex-wrap:wrap}

/* ── HERO IMAGE — controlled height, no overflow ── */
.hero-right{position:relative;align-self:center;display:flex;justify-content:center}
.hero-frame{
  width:100%;max-width:420px;
  aspect-ratio:3/4;position:relative;overflow:hidden;border:1px solid var(--border);
  box-shadow:0 0 0 1px rgba(201,169,110,0.06),0 30px 100px rgba(0,0,0,0.6);
  animation:glowPulse 4s ease infinite;
}
.hero-frame::before{content:'';position:absolute;inset:0;background:linear-gradient(150deg,rgba(201,169,110,0.04) 0%,transparent 50%,rgba(0,0,0,0.3) 100%);z-index:1}
.hero-frame img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;animation:heroZoom 14s ease-in-out infinite alternate}
.fc{position:absolute;width:22px;height:22px;border-color:rgba(201,169,110,0.6);border-style:solid;z-index:2;animation:cornerPulse 3s ease infinite}
.c-tl{top:14px;left:14px;border-width:1px 0 0 1px;animation-delay:0s}
.c-tr{top:14px;right:14px;border-width:1px 1px 0 0;animation-delay:0.75s}
.c-bl{bottom:14px;left:14px;border-width:0 0 1px 1px;animation-delay:1.5s}
.c-br{bottom:14px;right:14px;border-width:0 1px 1px 0;animation-delay:2.25s}
.hero-tag{position:absolute;bottom:20px;left:20px;right:20px;background:rgba(5,4,10,0.88);border:1px solid var(--border2);padding:1rem 1.2rem;backdrop-filter:blur(20px);z-index:2}
.hero-tag-cat{font-size:0.5rem;letter-spacing:0.28em;color:var(--gold);text-transform:uppercase;margin-bottom:0.3rem}
.hero-tag-name{font-family:'Cormorant Garamond',serif;font-size:1rem;font-weight:600;letter-spacing:0.04em}
.hero-tag-price{font-family:'Cormorant Garamond',serif;font-size:0.95rem;color:var(--gold);margin-top:0.2rem}

/* ── ORBS ── */
.orb{position:absolute;border-radius:50%;pointer-events:none;filter:blur(80px);animation:orbFloat linear infinite}
.orb1{width:360px;height:360px;background:radial-gradient(circle,rgba(201,169,110,0.09),transparent 70%);top:-130px;right:-60px;animation-duration:20s}
.orb2{width:250px;height:250px;background:radial-gradient(circle,rgba(150,80,20,0.07),transparent 70%);bottom:60px;left:-80px;animation-duration:26s;animation-direction:reverse}
.orb3{width:180px;height:180px;background:radial-gradient(circle,rgba(201,169,110,0.05),transparent 70%);top:50%;left:50%;animation-duration:18s;animation-delay:-8s}

/* ── STATS ── */
.stats{display:grid;grid-template-columns:repeat(4,1fr)}
.stat{padding:2.2rem 1rem;text-align:center;position:relative;border-right:1px solid var(--border);background:linear-gradient(180deg,var(--bg2),var(--bg));overflow:hidden}
.stat:last-child{border-right:none}
.stat::before{content:'';position:absolute;bottom:0;left:50%;transform:translateX(-50%);width:40%;height:1px;background:linear-gradient(90deg,transparent,var(--gold),transparent)}
.stat-n{font-family:'Cormorant Garamond',serif;font-size:2.2rem;font-weight:700;display:block;background:linear-gradient(90deg,#c9a030,#f0d070,#c9a030);background-size:200% auto;-webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text;animation:shimmer 4s linear infinite}
.stat-l{font-size:0.54rem;letter-spacing:0.2em;color:var(--text3);text-transform:uppercase;margin-top:0.25rem}

/* ── SECTION ── */
.sec{padding:4.5rem 4rem}
.sec-hd{display:flex;align-items:baseline;gap:1.5rem;margin-bottom:0.3rem}
.sec-h{font-family:'Cormorant Garamond',serif;font-size:2.3rem;font-weight:300;letter-spacing:0.04em}
.sec-eye{font-size:0.5rem;letter-spacing:0.35em;color:var(--gold);text-transform:uppercase}

/* ── CATEGORY CARDS ── */
.cat-wrap{display:grid;grid-template-columns:repeat(8,1fr)}
.cat-card{padding:2rem 0.8rem;text-align:center;cursor:pointer;transition:all 0.5s;overflow:hidden;position:relative;border-right:1px solid var(--border);border-top:1px solid var(--border)}
.cat-card:last-child{border-right:none}
.cat-card::before{content:'';position:absolute;inset:0;background:linear-gradient(180deg,rgba(201,169,110,0.09),transparent);opacity:0;transition:opacity 0.4s}
.cat-card:hover::before{opacity:1}
.cat-card:hover{transform:translateY(-5px)}
.cat-img-wrap{width:100%;height:80px;overflow:hidden;margin-bottom:0.75rem;position:relative}
.cat-img{width:100%;height:100%;object-fit:cover;transition:all 0.6s;filter:brightness(0.7) saturate(0.5)}
.cat-card:hover .cat-img{filter:brightness(1.1) saturate(1);transform:scale(1.1)}
.cat-name{font-size:0.73rem;font-weight:600;letter-spacing:0.1em;margin-bottom:0.15rem;transition:color 0.3s}
.cat-card:hover .cat-name{color:var(--gold)}
.cat-sub{font-size:0.55rem;color:var(--text3);letter-spacing:0.08em}

/* ── PRODUCT STRIP ── */
.prod-strip{display:flex;gap:1.4rem;overflow-x:auto;padding-bottom:1rem;scrollbar-width:thin;scrollbar-color:var(--gold3) transparent}

/* ── PRODUCT CARD ── */
.pcard{
  background:var(--bg2);border:1px solid var(--border);
  cursor:pointer;transition:all 0.5s cubic-bezier(0.34,1.2,0.64,1);
  position:relative;overflow:hidden;flex-shrink:0;width:240px;
}
.pcard.grid-card{width:auto;flex-shrink:unset}
.pcard::before{content:'';position:absolute;inset:0;background:linear-gradient(135deg,rgba(201,169,110,0.05),transparent);opacity:0;transition:opacity 0.4s;z-index:1}
.pcard:hover{transform:translateY(-8px) scale(1.01);border-color:rgba(201,169,110,0.5);box-shadow:0 30px 80px rgba(0,0,0,0.6),0 0 30px rgba(201,169,110,0.08)}
.pcard:hover::before{opacity:1}
.pcard:hover .pover{opacity:1}
.pcard:hover .pimg{transform:scale(1.07);filter:brightness(1.06)}
.pimg-wrap{height:210px;overflow:hidden;position:relative;background:var(--bg3)}
.pimg{width:100%;height:100%;object-fit:cover;transition:all 0.7s cubic-bezier(0.25,0.46,0.45,0.94);filter:brightness(0.88);display:block}
.pimg-placeholder{width:100%;height:100%;background:linear-gradient(135deg,var(--bg3),var(--bg4));display:flex;align-items:center;justify-content:center;font-size:2.2rem;opacity:0.3}
.pover{position:absolute;inset:0;background:rgba(0,0,0,0.5);opacity:0;transition:0.4s;display:flex;align-items:center;justify-content:center;z-index:2}
.pview{background:rgba(201,169,110,0.95);color:#05040a;padding:0.5rem 1.3rem;font-size:0.56rem;letter-spacing:0.24em;font-weight:700;cursor:pointer;border:none;transition:all 0.2s;text-transform:uppercase}
.pview:hover{background:var(--gold2);transform:scale(1.05)}
.wish-ic{position:absolute;top:9px;right:9px;z-index:3;background:rgba(5,4,10,0.85);border:1px solid rgba(201,169,110,0.25);border-radius:50%;width:32px;height:32px;display:flex;align-items:center;justify-content:center;cursor:pointer;font-size:13px;color:var(--gold);transition:all 0.3s}
.wish-ic:hover{transform:scale(1.15);border-color:rgba(201,169,110,0.6)}
.wish-ic.on{color:#e74c3c;border-color:rgba(231,76,60,0.4);animation:heartPop 0.3s ease}
.dtag{position:absolute;bottom:9px;left:9px;background:linear-gradient(135deg,#c9a030,#f0d070);color:#05040a;font-size:0.54rem;font-weight:800;padding:0.2rem 0.55rem;letter-spacing:0.14em;z-index:3}
.pinfo{padding:1rem 1.1rem 1.2rem;position:relative;z-index:2}
.pcat{font-size:0.54rem;letter-spacing:0.26em;color:rgba(201,169,110,0.6);text-transform:uppercase;margin-bottom:0.3rem}
.pname{font-family:'Cormorant Garamond',serif;font-size:1.02rem;font-weight:600;letter-spacing:0.02em;margin-bottom:0.3rem;line-height:1.25}
.pstars{color:var(--gold);font-size:0.73rem;margin-bottom:0.6rem;letter-spacing:0.05em}
.pprice{font-family:'Cormorant Garamond',serif;font-size:1.1rem;font-weight:700;color:var(--gold);margin-bottom:0.8rem}
.ppold{font-size:0.68rem;color:var(--text3);text-decoration:line-through;margin-left:0.4rem;font-family:'Raleway',sans-serif;font-weight:300}
.padd{width:100%;background:transparent;border:1px solid rgba(201,169,110,0.25);color:var(--gold);padding:0.58rem;font-size:0.56rem;letter-spacing:0.22em;text-transform:uppercase;cursor:pointer;transition:all 0.4s;position:relative;overflow:hidden}
.padd::before{content:'';position:absolute;inset:0;background:rgba(201,169,110,0.08);transform:scaleX(0);transform-origin:left;transition:transform 0.4s}
.padd:hover::before{transform:scaleX(1)}
.padd:hover{border-color:var(--gold)}

/* ── DEALS ── */
.deal-grid{display:grid;grid-template-columns:repeat(3,1fr);border:1px solid var(--border)}
.deal{padding:2rem 1.8rem;cursor:pointer;transition:all 0.4s;display:flex;align-items:center;gap:1.3rem;border-right:1px solid var(--border);position:relative;overflow:hidden}
.deal::before{content:'';position:absolute;inset:0;background:radial-gradient(ellipse at 30% 50%,rgba(201,169,110,0.06),transparent 70%);opacity:0;transition:opacity 0.4s}
.deal:last-child{border-right:none}
.deal:hover::before{opacity:1}
.deal:hover{background:rgba(201,169,110,0.03)}
.deal-b{font-family:'Cormorant Garamond',serif;font-size:1.3rem;font-weight:700;background:rgba(201,169,110,0.12);border:1px solid rgba(201,169,110,0.3);color:var(--gold);padding:0.75rem 1rem;text-align:center;min-width:76px;line-height:1.2;white-space:pre-line}
.deal-name{font-family:'Cormorant Garamond',serif;font-size:0.95rem;font-weight:600;margin-bottom:0.2rem}
.deal-sub{font-size:0.68rem;color:var(--text3)}

/* ── MARQUEE ── */
.marquee{overflow:hidden;border-top:1px solid var(--border);padding:0.9rem 0;background:rgba(201,169,110,0.025)}
.marquee-inner{display:flex;gap:3rem;white-space:nowrap;animation:marq 40s linear infinite}
.mt{font-size:0.56rem;letter-spacing:0.36em;text-transform:uppercase;color:rgba(201,169,110,0.45)}

/* ── SHOP ── */
.shop-layout{display:grid;grid-template-columns:230px 1fr;min-height:calc(100vh - var(--nav-h))}
.sidebar{border-right:1px solid var(--border);padding:2rem 1.6rem;position:sticky;top:var(--nav-h);height:calc(100vh - var(--nav-h));overflow-y:auto;background:linear-gradient(180deg,var(--bg2),var(--bg))}
.sb-title{font-size:0.58rem;letter-spacing:0.3em;text-transform:uppercase;color:var(--gold);margin-bottom:1.6rem;border-bottom:1px solid var(--border);padding-bottom:0.85rem}
.sb-sec{margin-bottom:1.7rem}
.sb-sec-t{font-size:0.56rem;letter-spacing:0.18em;text-transform:uppercase;color:var(--text3);margin-bottom:0.8rem}
.filter-link{font-size:0.78rem;color:rgba(245,237,224,0.5);padding:0.35rem 0;cursor:pointer;border-bottom:1px solid rgba(201,169,110,0.05);display:flex;align-items:center;gap:0.5rem;transition:all 0.3s}
.filter-link:hover,.filter-link.sel{color:var(--gold);padding-left:0.3rem}
.filter-link.sel .filter-dot{background:var(--gold)}
.filter-dot{width:4px;height:4px;border-radius:50%;background:rgba(201,169,110,0.35);flex-shrink:0;transition:background 0.3s}
.shop-main{padding:2.2rem 2.5rem}
.shop-top{display:flex;justify-content:space-between;align-items:center;margin-bottom:1.8rem}
.shop-cnt{font-size:0.7rem;color:var(--text3);letter-spacing:0.12em}
.sort-sel{background:rgba(10,8,18,0.8);border:1px solid var(--border);color:var(--text);padding:0.5rem 1rem;font-size:0.68rem;letter-spacing:0.1em;outline:none;cursor:pointer;font-family:'Raleway',sans-serif;transition:border 0.3s}
.sort-sel:focus{border-color:var(--border2)}
.prod-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(220px,1fr));gap:1.6rem}

/* ── PDP ── */
.pdp{display:grid;grid-template-columns:1fr 1fr;gap:4rem;padding:3rem 4rem}
.gallery{display:flex;flex-direction:column;gap:0.8rem}
.main-img{height:500px;overflow:hidden;position:relative;border:1px solid var(--border);background:var(--bg2)}
.main-img img{width:100%;height:100%;object-fit:cover;transition:transform 0.5s}
.main-img:hover img{transform:scale(1.03)}
.thumbs{display:flex;gap:0.65rem}
.thumb{width:70px;height:70px;border:1px solid var(--border);overflow:hidden;cursor:pointer;transition:border 0.3s;flex-shrink:0}
.thumb:hover,.thumb.act{border-color:var(--gold)}
.thumb img{width:100%;height:100%;object-fit:cover}
.pdp-cat{font-size:0.53rem;letter-spacing:0.3em;color:var(--gold);text-transform:uppercase;margin-bottom:0.5rem}
.pdp-name{font-family:'Cormorant Garamond',serif;font-size:2.4rem;font-weight:600;letter-spacing:0.02em;line-height:1.08;margin-bottom:0.65rem}
.pdp-stars{color:var(--gold);font-size:0.88rem;margin-bottom:1.3rem;letter-spacing:0.05em}
.pdp-price{font-family:'Cormorant Garamond',serif;font-size:2.3rem;font-weight:700;background:linear-gradient(90deg,#c9a030,#f0d070,#c9a030);background-size:200% auto;-webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text;animation:shimmer 4s linear infinite}
.save-pill{font-size:0.56rem;background:rgba(201,169,110,0.12);color:var(--gold);border:1px solid rgba(201,169,110,0.3);padding:0.22rem 0.6rem;letter-spacing:0.1em;vertical-align:middle;margin-left:0.8rem}
.varlabel{font-size:0.56rem;letter-spacing:0.2em;color:var(--text3);text-transform:uppercase;margin-bottom:0.65rem}
.var-row{display:flex;gap:0.5rem;flex-wrap:wrap;margin-bottom:1.3rem}
.varb{background:transparent;border:1px solid rgba(201,169,110,0.22);color:rgba(245,237,224,0.5);padding:0.45rem 0.9rem;font-size:0.7rem;letter-spacing:0.1em;cursor:pointer;transition:all 0.25s;font-family:'Raleway',sans-serif}
.varb:hover,.varb.sel{border-color:var(--gold);color:var(--gold)}
.cswatch{width:28px;height:28px;border-radius:50%;border:2px solid transparent;cursor:pointer;transition:all 0.25s}
.cswatch:hover,.cswatch.sel{border-color:var(--gold);outline:1px solid rgba(201,169,110,0.4);outline-offset:2px}
.qty-row{display:flex;align-items:center;gap:1.3rem;margin-bottom:1.5rem}
.qty-c{display:flex;align-items:center;border:1px solid rgba(201,169,110,0.25)}
.qbtn{background:none;border:none;color:var(--gold);width:36px;height:36px;font-size:1.1rem;cursor:pointer;transition:background 0.2s}
.qbtn:hover{background:rgba(201,169,110,0.1)}
.qval{width:2.2rem;text-align:center;font-size:0.88rem}
.btn-row{display:flex;gap:0.75rem;margin-bottom:1.5rem;flex-wrap:wrap}
.deliv-row{display:flex;gap:1.8rem;padding-top:1.3rem;border-top:1px solid var(--border);flex-wrap:wrap}
.di{text-align:center}
.di-ic{font-size:1.25rem;margin-bottom:0.3rem}
.di-t{font-size:0.56rem;letter-spacing:0.1em;color:var(--text3);text-transform:uppercase}
.reviews-wrap{padding:0 4rem 4rem}
.rev-card{background:var(--bg2);border:1px solid var(--border);padding:1.5rem;margin-bottom:0.9rem;transition:border-color 0.3s}
.rev-card:hover{border-color:var(--border2)}
.rev-head{display:flex;justify-content:space-between;margin-bottom:0.65rem}

/* ── CART ── */
.cart-layout{display:grid;grid-template-columns:1fr 360px;gap:2.2rem;padding:2.2rem 4rem}
.cart-item{display:flex;gap:1.5rem;align-items:center;padding:1.5rem 0;border-bottom:1px solid var(--border)}
.cart-img{flex-shrink:0;border:1px solid var(--border)}
.cart-info{flex:1;min-width:0}
.cart-cat{font-size:0.56rem;letter-spacing:0.2em;color:var(--gold);text-transform:uppercase;margin-bottom:0.2rem}
.cart-name{font-family:'Cormorant Garamond',serif;font-size:1.02rem;font-weight:600;margin-bottom:0.25rem}
.cart-price{font-family:'Cormorant Garamond',serif;font-size:1.02rem;color:var(--gold)}
.rmv{background:rgba(200,40,40,0.06);border:1px solid rgba(200,40,40,0.18);color:rgba(255,90,90,0.55);width:34px;height:34px;display:flex;align-items:center;justify-content:center;cursor:pointer;font-size:12px;transition:all 0.2s;flex-shrink:0}
.rmv:hover{background:rgba(200,40,40,0.18);color:#ff6b6b}
.sum-box{background:rgba(10,8,18,0.92);border:1px solid var(--border);padding:2rem;position:sticky;top:calc(var(--nav-h) + 1rem);height:fit-content}
.sum-t{font-size:0.58rem;letter-spacing:0.3em;text-transform:uppercase;color:var(--gold);margin-bottom:1.5rem;padding-bottom:0.8rem;border-bottom:1px solid var(--border)}
.sum-row{display:flex;justify-content:space-between;font-size:0.8rem;margin-bottom:0.65rem}
.sum-key{color:var(--text3)}
.sum-free{color:var(--gold)}
.sum-total{display:flex;justify-content:space-between;margin-top:0.8rem;padding-top:0.8rem;border-top:1px solid var(--border)}
.sum-tk{font-size:0.68rem;letter-spacing:0.16em;text-transform:uppercase;font-weight:600}
.sum-tv{font-family:'Cormorant Garamond',serif;font-size:1.4rem;font-weight:700;background:linear-gradient(90deg,#c9a030,#f0d070,#c9a030);background-size:200% auto;-webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text;animation:shimmer 4s linear infinite}
.promo-row{display:flex;gap:0.5rem;margin:1.1rem 0}
.pcode{flex:1;background:rgba(5,4,10,0.7);border:1px solid var(--border);color:var(--text);padding:0.6rem 0.8rem;font-size:0.76rem;outline:none;font-family:'Raleway',sans-serif;transition:border 0.3s;min-width:0}
.pcode:focus{border-color:rgba(201,169,110,0.6)}
.papply{background:rgba(201,169,110,0.12);border:1px solid rgba(201,169,110,0.3);color:var(--gold);padding:0.6rem 0.8rem;font-size:0.6rem;letter-spacing:0.12em;cursor:pointer;transition:all 0.3s;white-space:nowrap}
.papply:hover{background:rgba(201,169,110,0.2)}

/* ── CHECKOUT ── */
.co-wrap{max-width:920px;margin:0 auto;padding:3rem 2rem}
.steps{display:flex;align-items:center;margin-bottom:2.8rem}
.step{display:flex;flex-direction:column;align-items:center;gap:0.4rem}
.sdot{width:36px;height:36px;border-radius:50%;border:1px solid rgba(201,169,110,0.22);display:flex;align-items:center;justify-content:center;font-size:0.78rem;font-weight:600;transition:all 0.5s;color:rgba(245,237,224,0.3)}
.sdot.cur{background:rgba(201,169,110,0.15);border-color:var(--gold);color:var(--gold);animation:pulseg 2s infinite}
.sdot.dn{background:var(--gold);border-color:var(--gold);color:#05040a}
.sname{font-size:0.53rem;letter-spacing:0.18em;text-transform:uppercase;color:var(--text3)}
.sline{flex:1;height:1px;background:var(--border);margin:0 1rem 1.6rem;transition:background 0.5s}
.sline.dn{background:var(--gold)}
.fbox{background:rgba(10,8,18,0.88);border:1px solid var(--border);padding:2rem;margin-bottom:1.5rem}
.ftitle{font-size:0.58rem;letter-spacing:0.3em;text-transform:uppercase;color:var(--gold);margin-bottom:1.5rem;padding-bottom:0.8rem;border-bottom:1px solid var(--border)}
.fgrid{display:grid;grid-template-columns:1fr 1fr;gap:1.1rem}
.fg{display:flex;flex-direction:column;gap:0.42rem}
.fg.full{grid-column:1/-1}
.flabel{font-size:0.56rem;letter-spacing:0.18em;text-transform:uppercase;color:var(--text3)}
.finput{background:rgba(5,4,10,0.7);border:1px solid var(--border);color:var(--text);padding:0.75rem 0.95rem;font-size:0.83rem;outline:none;transition:all 0.35s;font-family:'Raleway',sans-serif;width:100%}
.finput:focus{border-color:rgba(201,169,110,0.7);box-shadow:0 0 0 3px rgba(201,169,110,0.05)}
.finput option{background:#0a0812}
.popt{border:1px solid rgba(201,169,110,0.15);padding:1rem 1.2rem;cursor:pointer;display:flex;align-items:center;gap:1rem;transition:all 0.3s;margin-bottom:0.5rem}
.popt.sel,.popt:hover{border-color:var(--gold);background:rgba(201,169,110,0.05)}
.popt-ic{width:40px;height:40px;background:rgba(201,169,110,0.09);display:flex;align-items:center;justify-content:center;font-size:1.2rem;flex-shrink:0}
.radio{width:18px;height:18px;border-radius:50%;border:2px solid rgba(201,169,110,0.3);display:flex;align-items:center;justify-content:center;flex-shrink:0;transition:border 0.3s}
.radio.sel{border-color:var(--gold)}
.rdot{width:8px;height:8px;border-radius:50%;background:var(--gold)}
.co-footer{display:flex;justify-content:space-between;margin-top:1.5rem;gap:1rem;flex-wrap:wrap}
.secure-note{background:rgba(201,169,110,0.03);border:1px solid rgba(201,169,110,0.1);padding:0.9rem 1.2rem;margin-bottom:1.5rem;font-size:0.73rem;color:var(--text3);display:flex;align-items:center;gap:0.8rem}
.order-ok{text-align:center;padding:2rem;max-width:500px;margin:0 auto}
.ok-ic{font-size:4rem;animation:popIn 0.8s ease;display:inline-block;margin-bottom:1.3rem;color:var(--gold)}

/* ── ACCOUNT ── */
.acc-grid{display:grid;grid-template-columns:250px 1fr;min-height:calc(100vh - var(--nav-h))}
.acc-sidebar{border-right:1px solid var(--border);padding:2.2rem 1.6rem;background:linear-gradient(180deg,var(--bg2),var(--bg))}
.acc-avatar{width:78px;height:78px;border-radius:50%;border:2px solid rgba(201,169,110,0.4);margin-bottom:1.1rem;overflow:hidden}
.acc-avatar img{width:100%;height:100%;object-fit:cover}
.acc-name{font-family:'Cormorant Garamond',serif;font-size:1.15rem;font-weight:600;margin-bottom:0.25rem}
.acc-email{font-size:0.7rem;color:var(--text3);margin-bottom:2rem}
.acc-nav{display:flex;flex-direction:column;gap:0;border-top:1px solid var(--border)}
.acc-lnk{font-size:0.73rem;letter-spacing:0.1em;color:rgba(245,237,224,0.5);padding:0.85rem 0;border-bottom:1px solid var(--border);cursor:pointer;transition:all 0.3s;display:flex;align-items:center;gap:0.7rem}
.acc-lnk:hover,.acc-lnk.act{color:var(--gold);padding-left:0.35rem}
.acc-content{padding:2.5rem}
.acc-orders{display:flex;flex-direction:column;gap:1.1rem}
.ord-card{background:var(--bg2);border:1px solid var(--border);padding:1.5rem;display:flex;justify-content:space-between;align-items:center;transition:border-color 0.3s;gap:1rem;flex-wrap:wrap}
.ord-card:hover{border-color:var(--border2)}
.ord-id{font-size:0.6rem;letter-spacing:0.18em;color:var(--gold);margin-bottom:0.35rem;text-transform:uppercase}
.ord-name{font-family:'Cormorant Garamond',serif;font-size:1.02rem;font-weight:600;margin-bottom:0.25rem}
.ord-date{font-size:0.68rem;color:var(--text3)}
.ord-status{font-size:0.58rem;letter-spacing:0.16em;text-transform:uppercase;padding:0.28rem 0.8rem;border:1px solid;display:inline-block;white-space:nowrap}
.ord-status.delivered{color:#4caf50;border-color:rgba(76,175,80,0.3)}
.ord-status.processing{color:var(--gold);border-color:rgba(201,169,110,0.35)}

/* ── CONTACT ── */
.contact-grid{display:grid;grid-template-columns:1fr 1fr;gap:2.8rem;padding:2.8rem 4rem}
.cbox{background:var(--bg2);border:1px solid var(--border);padding:2rem;margin-bottom:1.1rem}
.cinfo{display:grid;grid-template-columns:1fr 1fr;gap:0.75rem;margin-top:1.1rem}
.cci{background:rgba(10,8,18,0.8);border:1px solid var(--border);padding:1.2rem;transition:border-color 0.3s}
.cci:hover{border-color:var(--border2)}
.faq-i{border-bottom:1px solid var(--border);overflow:hidden}
.faq-q{display:flex;justify-content:space-between;align-items:center;padding:1.05rem 1.2rem;cursor:pointer;font-size:0.88rem;letter-spacing:0.04em;transition:all 0.35s;position:relative}
.faq-q::before{content:'';position:absolute;inset:0;background:rgba(201,169,110,0.05);transform:scaleX(0);transform-origin:left;transition:transform 0.4s}
.faq-i:hover .faq-q::before{transform:scaleX(1)}
.faq-i:hover .faq-q{color:var(--gold)}
.faq-arrow{transition:transform 0.35s;color:var(--gold);font-size:0.73rem;flex-shrink:0}
.faq-arrow.open{transform:rotate(180deg)}
.faq-a{padding:0 1.2rem;max-height:0;overflow:hidden;transition:all 0.4s;font-size:0.8rem;color:var(--text3);line-height:1.85;font-weight:300}
.faq-a.open{max-height:200px;padding:0 1.2rem 1.2rem}

/* ── STORY PAGES ── */
.story-hero{position:relative;height:50vh;overflow:hidden;display:flex;align-items:center;justify-content:center}
.story-hero img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;opacity:0.3}
.story-hero::after{content:'';position:absolute;inset:0;background:linear-gradient(0deg,var(--bg) 0%,transparent 60%)}
.story-hero-content{position:relative;text-align:center;padding:2rem;z-index:2}
.story-h{font-family:'Cormorant Garamond',serif;font-size:3.2rem;font-weight:300;letter-spacing:0.1em}
.story-sub{font-size:0.88rem;color:var(--text2);max-width:520px;line-height:2;font-weight:300;margin:0 auto}
.brand-section{max-width:1040px;margin:0 auto;padding:4rem 2rem}
.brand-grid{display:grid;grid-template-columns:1fr 1fr;gap:3rem;align-items:center;margin-bottom:4rem}
.brand-grid.rev{direction:rtl}.brand-grid.rev>*{direction:ltr}
.brand-img{aspect-ratio:4/3;overflow:hidden;border:1px solid var(--border)}
.brand-img img{width:100%;height:100%;object-fit:cover;opacity:0.82;transition:transform 0.8s,opacity 0.5s}
.brand-img:hover img{transform:scale(1.05);opacity:0.95}
.brand-h{font-family:'Cormorant Garamond',serif;font-size:1.85rem;font-weight:400;letter-spacing:0.04em;margin-bottom:0.3rem}
.brand-p{font-size:0.85rem;color:var(--text2);line-height:2.1;font-weight:300;letter-spacing:0.03em;margin-bottom:1.5rem}
.artisan-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(200px,1fr));gap:1.6rem;padding:3rem;background:rgba(10,8,18,0.5);border-top:1px solid var(--border);border-bottom:1px solid var(--border)}
.art-card{background:var(--bg2);border:1px solid var(--border);overflow:hidden;transition:all 0.5s}
.art-card:hover{transform:translateY(-6px);border-color:var(--border2);box-shadow:0 20px 60px rgba(0,0,0,0.5)}
.art-img{height:180px;overflow:hidden}
.art-img img{width:100%;height:100%;object-fit:cover;opacity:0.78;transition:all 0.6s}
.art-card:hover .art-img img{transform:scale(1.08);opacity:0.95}
.art-info{padding:1rem}
.art-name{font-family:'Cormorant Garamond',serif;font-size:1.02rem;font-weight:600;margin-bottom:0.25rem}
.art-spec{font-size:0.66rem;color:var(--gold);letter-spacing:0.1em}
.press-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:1.6rem;padding:0 3rem 3rem}
.press-card{background:var(--bg2);border:1px solid var(--border);padding:1.8rem;transition:all 0.4s;position:relative;overflow:hidden}
.press-card::before{content:'';position:absolute;top:0;left:0;right:0;height:1px;background:linear-gradient(90deg,transparent,var(--gold),transparent);opacity:0;transition:opacity 0.4s}
.press-card:hover::before{opacity:1}
.press-card:hover{border-color:var(--border2);transform:translateY(-4px)}
.press-outlet{font-size:0.6rem;letter-spacing:0.24em;color:var(--gold);text-transform:uppercase;margin-bottom:0.8rem}
.press-q{font-family:'Cormorant Garamond',serif;font-size:0.97rem;font-weight:400;line-height:1.65;color:var(--text);margin-bottom:0.8rem;font-style:italic}
.press-d{font-size:0.66rem;color:var(--text3)}
.careers-grid{display:grid;grid-template-columns:1fr;gap:1px;background:var(--border);margin:0 3rem 3rem}
.job-card{background:var(--bg2);padding:1.8rem 2rem;display:flex;justify-content:space-between;align-items:center;cursor:pointer;transition:all 0.35s;gap:1rem;flex-wrap:wrap}
.job-card:hover{background:rgba(201,169,110,0.04);padding-left:2.6rem}
.job-title{font-family:'Cormorant Garamond',serif;font-size:1.12rem;font-weight:600;margin-bottom:0.25rem}
.job-dept{font-size:0.66rem;color:var(--gold);letter-spacing:0.14em;text-transform:uppercase;margin-bottom:0.18rem}
.job-loc{font-size:0.7rem;color:var(--text3)}
.job-type{font-size:0.58rem;letter-spacing:0.14em;color:rgba(245,237,224,0.45);border:1px solid rgba(201,169,110,0.18);padding:0.3rem 0.75rem;white-space:nowrap}

/* ── WISH WRAP ── */
.wish-wrap{padding:2.2rem 4rem}

/* ── FOOTER ── */
.footer{background:rgba(3,2,7,0.98);border-top:1px solid var(--border);padding:4.5rem 4rem 0;position:relative}
.footer::before{content:'';position:absolute;top:0;left:8%;right:8%;height:1px;background:linear-gradient(90deg,transparent,var(--gold),transparent);opacity:0.35}
.footer-g{display:grid;grid-template-columns:2fr 1fr 1fr 1fr;gap:3rem;margin-bottom:3rem}
.fcol-t{font-size:0.54rem;letter-spacing:0.3em;color:var(--gold);margin-bottom:1.3rem;text-transform:uppercase}
.flink{font-size:0.76rem;color:var(--text3);display:block;margin-bottom:0.55rem;cursor:pointer;transition:all 0.3s;letter-spacing:0.02em}
.flink:hover{color:var(--gold);padding-left:0.4rem}
.soc-row{display:flex;gap:0.6rem;margin-top:1.6rem}
.soc{width:34px;height:34px;border:1px solid var(--border);display:flex;align-items:center;justify-content:center;cursor:pointer;font-size:11px;color:var(--gold);transition:all 0.35s}
.soc:hover{background:rgba(201,169,110,0.12);border-color:var(--gold);transform:translateY(-2px)}
.footer-bot{border-top:1px solid var(--border);padding:1.5rem 0 2rem;display:flex;justify-content:space-between;font-size:0.6rem;color:var(--text3);letter-spacing:0.08em;flex-wrap:wrap;gap:0.5rem}

/* ── FOOTER MAP STRIP ── */
.footer-map-strip{
  border-top:1px solid var(--border);
  display:grid;grid-template-columns:1fr 1fr;
  margin:0 -4rem;
  overflow:hidden;
}
.footer-map-info{
  padding:2.5rem 4rem;
  display:flex;flex-direction:column;justify-content:center;gap:1.6rem;
  background:linear-gradient(135deg,rgba(10,8,18,0.95),rgba(5,4,10,0.98));
  position:relative;overflow:hidden;
}
.footer-map-info::before{content:'';position:absolute;top:0;left:0;bottom:0;width:2px;background:linear-gradient(180deg,transparent,var(--gold),transparent);opacity:0.5}
.fmi-row{display:flex;align-items:flex-start;gap:1rem;cursor:pointer;transition:all 0.4s;padding:0.9rem 1rem;border:1px solid transparent;position:relative;overflow:hidden}
.fmi-row::before{content:'';position:absolute;inset:0;background:rgba(201,169,110,0.04);transform:scaleX(0);transform-origin:left;transition:transform 0.4s}
.fmi-row:hover::before{transform:scaleX(1)}
.fmi-row:hover{border-color:var(--border);transform:translateX(4px)}
.fmi-icon{
  width:38px;height:38px;flex-shrink:0;
  background:rgba(201,169,110,0.1);border:1px solid rgba(201,169,110,0.25);
  display:flex;align-items:center;justify-content:center;
  font-size:1rem;transition:all 0.4s;
}
.fmi-row:hover .fmi-icon{background:rgba(201,169,110,0.2);border-color:var(--gold);box-shadow:0 0 16px rgba(201,169,110,0.2)}
.fmi-label{font-size:0.5rem;letter-spacing:0.28em;color:var(--gold);text-transform:uppercase;margin-bottom:0.3rem}
.fmi-val{font-size:0.82rem;color:var(--text2);line-height:1.65;font-weight:300;letter-spacing:0.02em}
.fmi-val a{color:var(--text2);transition:color 0.3s}
.fmi-row:hover .fmi-val,.fmi-row:hover .fmi-val a{color:var(--text)}

.footer-map-embed{
  position:relative;min-height:260px;overflow:hidden;
  background:var(--bg2);
}
.footer-map-embed iframe{
  width:100%;height:100%;border:none;
  filter:brightness(0.75) saturate(0.5) sepia(0.3);
  transition:filter 0.5s;display:block;
}
.footer-map-embed:hover iframe{filter:brightness(0.9) saturate(0.7) sepia(0.15)}
.footer-map-embed::after{
  content:'';position:absolute;inset:0;
  background:linear-gradient(90deg,rgba(5,4,10,0.35),transparent 40%,transparent 60%,rgba(5,4,10,0.2));
  pointer-events:none;transition:opacity 0.4s;
}
.footer-map-embed:hover::after{opacity:0.4}
.map-pin-overlay{
  position:absolute;bottom:16px;right:16px;z-index:2;
  background:rgba(5,4,10,0.92);border:1px solid var(--border2);
  padding:0.55rem 0.9rem;backdrop-filter:blur(12px);
  font-size:0.58rem;letter-spacing:0.18em;color:var(--gold);
  text-transform:uppercase;display:flex;align-items:center;gap:0.5rem;
  transition:all 0.4s;cursor:pointer;
  animation:pulse-badge 3s ease infinite;
}
.map-pin-overlay:hover{background:rgba(201,169,110,0.15);border-color:var(--gold)}

@media(max-width:1024px){
  .footer-map-strip{grid-template-columns:1fr;margin:0 -2rem}
  .footer-map-info{padding:2rem}
  .footer-map-embed{min-height:220px}
}

/* ── PAGE TRANSITIONS ── */
.page-enter{animation:fadeUp 0.55s cubic-bezier(0.34,1.2,0.64,1)}

/* ── ANIMATIONS ── */
@keyframes shimmer{from{background-position:400% center}to{background-position:-400% center}}
@keyframes fadeUp{from{opacity:0;transform:translateY(20px)}to{opacity:1;transform:translateY(0)}}
@keyframes slideDown{from{opacity:0;transform:translateY(-12px)}to{opacity:1;transform:translateY(0)}}
@keyframes toastIn{from{transform:translateX(115%);opacity:0}to{transform:translateX(0);opacity:1}}
@keyframes marq{from{transform:translateX(0)}to{transform:translateX(-50%)}}
@keyframes popIn{0%{transform:scale(0) rotate(-180deg);opacity:0}70%{transform:scale(1.15) rotate(5deg)}100%{transform:scale(1) rotate(0);opacity:1}}
@keyframes heroZoom{from{transform:scale(1)}to{transform:scale(1.07)}}
@keyframes cornerPulse{0%,100%{opacity:0.5}50%{opacity:1}}
@keyframes orbFloat{0%{transform:translateY(0) translateX(0) scale(1) rotate(0deg)}25%{transform:translateY(-40px) translateX(25px) scale(1.06) rotate(3deg)}50%{transform:translateY(-15px) translateX(-20px) scale(0.96) rotate(-2deg)}75%{transform:translateY(-55px) translateX(10px) scale(1.04) rotate(2deg)}100%{transform:translateY(0) translateX(0) scale(1) rotate(0deg)}}
@keyframes heartPop{0%{transform:scale(1)}50%{transform:scale(1.5)}100%{transform:scale(1)}}
@keyframes pulse-badge{0%,100%{box-shadow:0 0 0 0 rgba(201,169,110,0.5)}50%{box-shadow:0 0 0 5px rgba(201,169,110,0)}}
@keyframes glowPulse{0%,100%{box-shadow:0 0 20px rgba(201,169,110,0.1)}50%{box-shadow:0 0 60px rgba(201,169,110,0.28),0 0 100px rgba(201,169,110,0.1)}}
@keyframes pulseg{0%,100%{box-shadow:0 0 0 0 rgba(201,169,110,0.4)}50%{box-shadow:0 0 0 8px rgba(201,169,110,0)}}
@keyframes float1{0%,100%{transform:translateY(0)}50%{transform:translateY(-18px)}}
@keyframes float2{0%,100%{transform:translateY(0)}50%{transform:translateY(-10px)}}
@keyframes revealLine{from{scaleX:0}to{scaleX:1}}
@keyframes shimmerBg{0%{background-position:0% 50%}50%{background-position:100% 50%}100%{background-position:0% 50%}}
@keyframes rotateRing{from{transform:rotate(0deg)}to{transform:rotate(360deg)}}
@keyframes blink{0%,100%{opacity:1}50%{opacity:0.3}}

/* TABLET <= 1024px */
@media(max-width:1024px){
  :root{--nav-h:58px}
  nav{padding:0 1.2rem;gap:0.6rem}
  .nav-links{display:none}
  .search-bar{display:none}
  .acc-btn{display:none!important}
  .nav-actions .icobtn{display:none!important}
  .mob-icon-btn{display:flex;align-items:center;justify-content:center}
  .ham-btn{display:flex}
  .nav-actions{gap:0.15rem}
  
  .hero{grid-template-columns:1fr;padding:3.5rem 2rem 3rem;gap:2.5rem;min-height:auto;text-align:center}
  .hero-h1{font-size:clamp(2.5rem,7vw,4rem)}
  .eyebrow{justify-content:center}
  .hero-sub{margin-left:auto;margin-right:auto;max-width:100%}
  .hero-btns{justify-content:center}
  .hero-right{max-width:380px;margin:0 auto;width:100%}
  .hero-frame{max-width:100%}
  
  .stats{grid-template-columns:repeat(2,1fr)}
  .stat:nth-child(2){border-right:none}
  .stat:nth-child(1),.stat:nth-child(2){border-bottom:1px solid var(--border)}
  
  .sec{padding:3.5rem 2rem}
  
  .cat-wrap{grid-template-columns:repeat(4,1fr)}
  .cat-card:nth-child(4){border-right:none}
  .cat-card:nth-child(n+5){border-right:1px solid var(--border)}
  .cat-card:last-child{border-right:none}
  
  .deal-grid{grid-template-columns:1fr}
  .deal{border-right:none;border-bottom:1px solid var(--border)}
  .deal:last-child{border-bottom:none}
  
  .shop-layout{grid-template-columns:1fr}
  .sidebar{display:none}
  .shop-main{padding:1.8rem}
  .prod-grid{grid-template-columns:repeat(auto-fill,minmax(180px,1fr));gap:1.2rem}
  
  .pdp{grid-template-columns:1fr;gap:2.5rem;padding:2rem}
  .main-img{height:340px}
  
  .cart-layout{grid-template-columns:1fr;padding:1.5rem 2rem}
  .sum-box{position:static}
  
  .co-wrap{padding:2rem 1.5rem}
  .fgrid{grid-template-columns:1fr}
  .fg.full{grid-column:1}
  
  .acc-grid{grid-template-columns:1fr}
  .acc-sidebar{padding:1.8rem;display:flex;flex-wrap:wrap;gap:1.5rem;align-items:center;border-right:none;border-bottom:1px solid var(--border)}
  .acc-email{margin-bottom:0}
  .acc-nav{flex-direction:row;flex-wrap:wrap;border-top:none;gap:0}
  .acc-lnk{border-bottom:none;border-right:1px solid var(--border);padding:0.5rem 0.9rem}
  .acc-content{padding:1.8rem}
  
  .contact-grid{grid-template-columns:1fr;padding:2rem}
  
  .footer-g{grid-template-columns:1fr 1fr;gap:2rem}
  .footer{padding:3.5rem 2rem 1.8rem}
  
  .press-grid{grid-template-columns:1fr 1fr;padding:0 2rem 2rem;gap:1.2rem}
  .careers-grid{margin:0 2rem 2rem}
  .artisan-grid{padding:2rem}
  .brand-section{padding:3rem 1.5rem}
  .brand-grid{gap:2rem;margin-bottom:3rem}
  .story-h{font-size:2.5rem}
  .wish-wrap{padding:1.8rem 2rem}
  .reviews-wrap{padding:0 2rem 3rem}
  
  .sec-hd{padding-left:2rem!important;padding-right:2rem!important}
  .gline{margin-left:2rem!important}
}

@media(max-width:640px){
  :root{--nav-h:56px}
  nav{padding:0 0.9rem;gap:0.35rem}
  .logo{font-size:1.1rem;letter-spacing:0.22em}
  .mob-icon-btn{font-size:16px;padding:5px}
  .ham-btn{padding:5px}
  .ham-icon{width:18px;gap:3.5px}
  .footer-map-strip{margin:0 -1.2rem;grid-template-columns:1fr}
  .footer-map-info{padding:1.5rem 1.2rem}
  .footer-map-embed{min-height:200px}
  .footer-bot{padding-left:0;padding-right:0}
  
  .hero{padding:2.5rem 1.2rem 2rem;gap:2rem}
  .hero-h1{font-size:clamp(2.2rem,10vw,3rem)}
  .hero-btns{flex-direction:column;align-items:center;gap:0.75rem}
  .btn-gold,.btn-out{width:100%;max-width:280px;text-align:center;padding:0.85rem 1.5rem}
  
  .stats{grid-template-columns:repeat(2,1fr)}
  .cat-wrap{grid-template-columns:repeat(2,1fr)}
  .cat-card:nth-child(2n){border-right:none}
  .cat-card:nth-child(n+3){border-top:1px solid var(--border)}
  
  .pcard{width:200px}
  .prod-grid{grid-template-columns:repeat(auto-fill,minmax(160px,1fr));gap:1rem}
  .pimg-wrap{height:175px}
  
  .pdp{padding:1.5rem 1rem}
  .pdp-name{font-size:1.9rem}
  .pdp-price{font-size:1.8rem}
  .btn-row{flex-direction:column}
  .btn-row .btn-gold,.btn-row .btn-out{text-align:center}
  
  .cart-layout{padding:1.2rem}
  .cart-item{flex-wrap:wrap;gap:0.8rem}
  .cart-img{width:65px;height:65px}
  
  .login-card{padding:2rem 1.5rem}
  .social-login{grid-template-columns:1fr}
  
  .footer-g{grid-template-columns:1fr}
  .footer-bot{flex-direction:column;gap:0.35rem}
  
  .press-grid{grid-template-columns:1fr;padding:0 1.2rem 1.8rem}
  .careers-grid{margin:0 1.2rem 1.8rem}
  .artisan-grid{padding:1.2rem;grid-template-columns:repeat(auto-fill,minmax(160px,1fr))}
  .brand-grid{grid-template-columns:1fr}
  .brand-grid.rev{direction:ltr}
  .story-h{font-size:2rem}
  .contact-grid{padding:1.5rem 1.2rem}
  .cinfo{grid-template-columns:1fr 1fr}
  .co-footer{flex-direction:column}
  .acc-sidebar{flex-direction:column;align-items:flex-start}
  .acc-nav{flex-direction:column}
  .acc-lnk{border-right:none;border-bottom:1px solid var(--border)}
  
  #toastArea{bottom:1rem;right:1rem;left:1rem}
  .toast{min-width:unset;max-width:100%}
  
  .sec{padding:2.8rem 1.2rem}
  .sec-hd{padding-left:1.2rem!important;padding-right:1.2rem!important}
  .gline{margin-left:1.2rem!important}
  .wish-wrap{padding:1.5rem 1.2rem}
  .reviews-wrap{padding:0 1.2rem 2.5rem}
  .shop-main{padding:1.2rem}
}
`;


// ── Products Data (unchanged) ──────────────────────────────────────────────
const PRODUCTS = [
  {id:1,name:"Rolex Submariner",brand:"Rolex",cat:"Watches",price:895000,old:1050000,rating:5.0,reviews:1247,img:"https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600&q=80",imgs:["https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600&q=80","https://images.unsplash.com/photo-1587836374828-4dbafa94cf0e?w=600&q=80","https://images.unsplash.com/photo-1548169874-53e85f753f1e?w=600&q=80"],desc:"The quintessential Rolex. Waterproof to 300m, Perpetual movement, Oyster bracelet. A horological legend reborn.",colors:["#1a1a1a","#c9a96e","#2c5f2e"],sizes:[]},
  {id:2,name:"Casio G-Shock",brand:"Casio",cat:"Watches",price:8999,old:12000,rating:4.6,reviews:8934,img:"https://images.unsplash.com/photo-1508685096489-7aacd43bd3b1?w=600&q=80",imgs:["https://images.unsplash.com/photo-1508685096489-7aacd43bd3b1?w=600&q=80","https://images.unsplash.com/photo-1547996160-81dfa63595aa?w=600&q=80"],desc:"Shock-resistant, 200m water-resistant, solar-powered. The watch built for anything life throws at you.",colors:["#1a1a1a","#2c3e50","#e74c3c"],sizes:[]},
  {id:3,name:"Titan Smartwatch",brand:"Titan",cat:"Watches",price:4499,old:5999,rating:4.4,reviews:12340,img:"https://images.unsplash.com/photo-1579586337278-3befd40fd17a?w=600&q=80",imgs:["https://images.unsplash.com/photo-1579586337278-3befd40fd17a?w=600&q=80"],desc:"Indian-made smartwatch with health monitoring, GPS, 7-day battery. Stylish and smart.",colors:["#1a1a1a","#c9a96e","#2980b9"],sizes:[]},
  {id:4,name:"Levi's 511 Slim Jeans",brand:"Levi's",cat:"Fashion",price:2999,old:3999,rating:4.5,reviews:45230,img:"https://images.unsplash.com/photo-1542272604-787c3835535d?w=600&q=80",imgs:["https://images.unsplash.com/photo-1542272604-787c3835535d?w=600&q=80","https://images.unsplash.com/photo-1511213966740-24d719a0a814?w=600&q=80"],desc:"Iconic slim fit denim. Stretch fabric for all-day comfort. The everyday essential.",colors:["#1e3a5f","#3d3d3d","#8b6914"],sizes:["28","30","32","34","36","38"]},
  {id:5,name:"Zara Linen Blazer",brand:"Zara",cat:"Fashion",price:5999,old:7999,rating:4.3,reviews:8920,img:"https://images.unsplash.com/photo-1539109136881-3be0616acf4b?w=600&q=80",imgs:["https://images.unsplash.com/photo-1539109136881-3be0616acf4b?w=600&q=80"],desc:"Relaxed linen blazer for work or weekend. Breathable, lightweight, effortlessly stylish.",colors:["#e8d5b7","#1a1a1a","#2c3e50"],sizes:["XS","S","M","L","XL"]},
  {id:6,name:"H&M Cotton T-Shirt",brand:"H&M",cat:"Fashion",price:499,old:799,rating:4.2,reviews:89340,img:"https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?w=600&q=80",imgs:["https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?w=600&q=80"],desc:"100% organic cotton crew-neck t-shirt. Soft, breathable, and sustainably made.",colors:["#ffffff","#1a1a1a","#c8102e","#2980b9","#27ae60"],sizes:["XS","S","M","L","XL","XXL"]},
  {id:7,name:"Tom Ford Velvet Suit",brand:"Tom Ford",cat:"Fashion",price:285000,old:340000,rating:4.8,reviews:523,img:"https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&q=80",imgs:["https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&q=80","https://images.unsplash.com/photo-1539109136881-3be0616acf4b?w=600&q=80"],desc:"Hand-tailored midnight velvet suit. Peak lapels, silk lining, mother-of-pearl buttons.",colors:["#1a1a1a","#1e2b4a","#4a1942"],sizes:["46","48","50","52","54"]},
  {id:8,name:"Uniqlo Fleece Jacket",brand:"Uniqlo",cat:"Fashion",price:1999,old:2999,rating:4.6,reviews:34560,img:"https://images.unsplash.com/photo-1556905055-8f358a7a47b2?w=600&q=80",imgs:["https://images.unsplash.com/photo-1556905055-8f358a7a47b2?w=600&q=80"],desc:"Classic fleece jacket in soft micro-fleece. Lightweight warmth, zip pockets, relaxed fit.",colors:["#1a1a1a","#e74c3c","#2980b9","#27ae60"],sizes:["XS","S","M","L","XL"]},
  {id:9,name:"Nike Air Force 1",brand:"Nike",cat:"Shoes",price:7995,old:9999,rating:4.8,reviews:125000,img:"https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?w=600&q=80",imgs:["https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?w=600&q=80","https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&q=80"],desc:"The classic white sneaker. Full-grain leather upper, Air-Sole cushioning, pivot point.",colors:["#ffffff","#1a1a1a","#c8102e"],sizes:["6","7","8","9","10","11","12"]},
  {id:10,name:"Adidas Ultraboost 22",brand:"Adidas",cat:"Shoes",price:12999,old:17999,rating:4.7,reviews:67890,img:"https://images.unsplash.com/photo-1608231387042-66d1773070a5?w=600&q=80",imgs:["https://images.unsplash.com/photo-1608231387042-66d1773070a5?w=600&q=80"],desc:"Responsive Boost midsole, Primeknit upper, Continental rubber outsole.",colors:["#1a1a1a","#ffffff","#2980b9"],sizes:["6","7","8","9","10","11","12"]},
  {id:11,name:"Louboutin So Kate Heels",brand:"Louboutin",cat:"Shoes",price:68000,old:85000,rating:4.7,reviews:634,img:"https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=600&q=80",imgs:["https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=600&q=80"],desc:"The iconic red sole. 100mm heel, patent leather upper, almond toe.",colors:["#8b0000","#1a1a1a","#c9a96e"],sizes:["35","36","37","38","39","40"]},
  {id:12,name:"Bata Oxford Shoes",brand:"Bata",cat:"Shoes",price:2499,old:3499,rating:4.3,reviews:23450,img:"https://images.unsplash.com/photo-1449505278894-297fdb3edbc1?w=600&q=80",imgs:["https://images.unsplash.com/photo-1449505278894-297fdb3edbc1?w=600&q=80"],desc:"Classic leather oxford shoes for work or formal occasions.",colors:["#1a1a1a","#8b4513","#3d2b1f"],sizes:["6","7","8","9","10","11"]},
  {id:13,name:"Crocs Classic Clog",brand:"Crocs",cat:"Shoes",price:2999,old:3999,rating:4.5,reviews:87650,img:"https://images.unsplash.com/photo-1593081891731-fda0877988da?w=600&q=80",imgs:["https://images.unsplash.com/photo-1593081891731-fda0877988da?w=600&q=80"],desc:"Iconic Croslite foam construction. Lightweight, non-marking, odour-resistant.",colors:["#ffffff","#1a1a1a","#e74c3c","#f39c12","#27ae60"],sizes:["5","6","7","8","9","10","11","12"]},
  {id:14,name:"Hermès Birkin 30",brand:"Hermès",cat:"Bags",price:1850000,old:2100000,rating:5.0,reviews:312,img:"https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=600&q=80",imgs:["https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=600&q=80","https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=600&q=80"],desc:"The most coveted bag in the world. Togo leather, gold hardware, handstitched by a single artisan.",colors:["#c9a96e","#8b0000","#1a1a1a"],sizes:[]},
  {id:15,name:"Wildcraft Backpack",brand:"Wildcraft",cat:"Bags",price:1299,old:1999,rating:4.4,reviews:45670,img:"https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600&q=80",imgs:["https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600&q=80"],desc:"30L backpack with laptop compartment, rain cover, padded straps.",colors:["#1a1a1a","#2980b9","#e74c3c","#27ae60"],sizes:[]},
  {id:16,name:"Gucci Dionysus Bag",brand:"Gucci",cat:"Bags",price:285000,old:330000,rating:4.7,reviews:623,img:"https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=600&q=80",imgs:["https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=600&q=80"],desc:"GG Supreme canvas, suede trim, Dionysus spur closure. An instant Gucci classic.",colors:["#8B4513","#1a1a1a","#c9a96e"],sizes:[]},
  {id:17,name:"Baggit Tote Bag",brand:"Baggit",cat:"Bags",price:999,old:1499,rating:4.2,reviews:12340,img:"https://images.unsplash.com/photo-1590874103328-eac38a683ce7?w=600&q=80",imgs:["https://images.unsplash.com/photo-1590874103328-eac38a683ce7?w=600&q=80"],desc:"Spacious vegan leather tote. Internal zip pocket, magnetic closure, padded handle.",colors:["#1a1a1a","#c9a96e","#8b0000","#2980b9"],sizes:[]},
  {id:18,name:"La Mer Crème",brand:"La Mer",cat:"Beauty",price:18500,old:22000,rating:4.8,reviews:2103,img:"https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=600&q=80",imgs:["https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=600&q=80","https://images.unsplash.com/photo-1586495777744-4e6232bf5278?w=600&q=80"],desc:"The world's most legendary moisturiser. Miraculous Broth® formula.",colors:["#c9a96e","#f5f0e8"],sizes:["30ml","60ml","100ml"]},
  {id:19,name:"Lakme Eyeconic Kajal",brand:"Lakme",cat:"Beauty",price:299,old:399,rating:4.5,reviews:234000,img:"https://images.unsplash.com/photo-1631214524020-3c69b7a24165?w=600&q=80",imgs:["https://images.unsplash.com/photo-1631214524020-3c69b7a24165?w=600&q=80"],desc:"Smudge-proof, waterproof, long-lasting 12hr kajal.",colors:["#1a1a1a","#2c1a4a","#8b0000"],sizes:[]},
  {id:20,name:"Maybelline Fit Me",brand:"Maybelline",cat:"Beauty",price:499,old:699,rating:4.4,reviews:178900,img:"https://images.unsplash.com/photo-1586495777744-4e6232bf5278?w=600&q=80",imgs:["https://images.unsplash.com/photo-1586495777744-4e6232bf5278?w=600&q=80"],desc:"Lightweight, natural finish. Blurs pores, controls shine, 30 shades.",colors:["#e8c9a0","#d4a574","#a07040"],sizes:["Matte","Dewy","Poreless"]},
  {id:21,name:"SK-II Facial Essence",brand:"SK-II",cat:"Beauty",price:14500,old:17000,rating:4.7,reviews:1678,img:"https://images.unsplash.com/photo-1612817288484-6f916006741a?w=600&q=80",imgs:["https://images.unsplash.com/photo-1612817288484-6f916006741a?w=600&q=80"],desc:"90%+ PITERA™ bioferment. Transforms skin in 4 weeks.",colors:["#c9a96e","#f5f5f5"],sizes:["75ml","160ml","230ml"]},
  {id:22,name:"Biotique Almond Cream",brand:"Biotique",cat:"Beauty",price:199,old:299,rating:4.3,reviews:56780,img:"https://images.unsplash.com/photo-1535585209827-a15fcdbc4c2d?w=600&q=80",imgs:["https://images.unsplash.com/photo-1535585209827-a15fcdbc4c2d?w=600&q=80"],desc:"Ayurvedic all-weather moisturiser with pure almond oil, SPF 30.",colors:["#f5f0e8"],sizes:["50g","100g","175g"]},
  {id:23,name:"Tom Ford Noir de Noir",brand:"Tom Ford",cat:"Fragrance",price:32000,old:38000,rating:4.9,reviews:1856,img:"https://images.unsplash.com/photo-1541643600914-78b084683702?w=600&q=80",imgs:["https://images.unsplash.com/photo-1541643600914-78b084683702?w=600&q=80","https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?w=600&q=80"],desc:"Black rose, black truffle, oud wood, patchouli. The most seductive scent.",colors:["#1a1a1a","#8b0000"],sizes:["50ml","250ml"]},
  {id:24,name:"Chanel No. 5",brand:"Chanel",cat:"Fragrance",price:18000,old:22000,rating:4.9,reviews:4521,img:"https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?w=600&q=80",imgs:["https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?w=600&q=80"],desc:"The world's most famous perfume since 1921. Timeless elegance.",colors:["#f5f0e8","#1a1a1a"],sizes:["35ml","100ml","200ml"]},
  {id:25,name:"Forest Essentials Rose Mist",brand:"Forest Essentials",cat:"Fragrance",price:1295,old:1695,rating:4.4,reviews:23450,img:"https://images.unsplash.com/photo-1615634260167-c8cdede054de?w=600&q=80",imgs:["https://images.unsplash.com/photo-1615634260167-c8cdede054de?w=600&q=80"],desc:"Pure Bulgarian rose water facial mist. Cooling, hydrating, brightening.",colors:["#e8c0c0"],sizes:["100ml","200ml"]},
  {id:26,name:"Davidoff Cool Water",brand:"Davidoff",cat:"Fragrance",price:1899,old:2499,rating:4.3,reviews:34560,img:"https://images.unsplash.com/photo-1473177104440-ffee2f376098?w=600&q=80",imgs:["https://images.unsplash.com/photo-1473177104440-ffee2f376098?w=600&q=80"],desc:"Fresh aquatic fragrance with water mint, sandalwood. An everyday classic.",colors:["#2980b9","#1a1a1a"],sizes:["40ml","75ml","125ml"]},
  {id:27,name:"Cartier Love Bracelet",brand:"Cartier",cat:"Jewellery",price:485000,old:545000,rating:5.0,reviews:445,img:"https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=600&q=80",imgs:["https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=600&q=80","https://images.unsplash.com/photo-1611085583191-a3b181a88401?w=600&q=80"],desc:"18k yellow gold, screw-motif, iconic Cartier design.",colors:["#c9a96e","#c0c0c0"],sizes:["15","16","17","18","19","20"]},
  {id:28,name:"Tanishq Diamond Pendant",brand:"Tanishq",cat:"Jewellery",price:25000,old:32000,rating:4.7,reviews:12340,img:"https://images.unsplash.com/photo-1630350894704-01e90a9f80f6?w=600&q=80",imgs:["https://images.unsplash.com/photo-1630350894704-01e90a9f80f6?w=600&q=80"],desc:"0.25ct natural diamond set in 18k yellow gold. Hallmarked, certified.",colors:["#c9a96e","#c0c0c0"],sizes:[]},
  {id:29,name:"Mia Gold Earrings",brand:"Mia by Tanishq",cat:"Jewellery",price:8500,old:11000,rating:4.5,reviews:23450,img:"https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=600&q=80",imgs:["https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=600&q=80"],desc:"14k gold stud earrings with BIS hallmark. Lightweight, hypoallergenic.",colors:["#c9a96e","#c0c0c0"],sizes:[]},
  {id:30,name:"iPhone 15 Pro",brand:"Apple",cat:"Electronics",price:134900,old:149900,rating:4.8,reviews:234560,img:"https://images.unsplash.com/photo-1695048133142-1a20484d2569?w=600&q=80",imgs:["https://images.unsplash.com/photo-1695048133142-1a20484d2569?w=600&q=80"],desc:"A17 Pro chip, titanium design, 48MP main camera. The most powerful iPhone ever.",colors:["#c9a96e","#1a1a1a","#2c3e50","#c0c0c0"],sizes:["128GB","256GB","512GB","1TB"]},
  {id:31,name:"Samsung Galaxy S24",brand:"Samsung",cat:"Electronics",price:79999,old:99999,rating:4.6,reviews:187650,img:"https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?w=600&q=80",imgs:["https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?w=600&q=80"],desc:"Galaxy AI, Snapdragon 8 Gen 3, 50MP camera, 7-year updates.",colors:["#1a1a1a","#c0c0c0","#2980b9","#f39c12"],sizes:["128GB","256GB","512GB"]},
  {id:32,name:"OnePlus Nord CE 3 Lite",brand:"OnePlus",cat:"Electronics",price:19999,old:25999,rating:4.4,reviews:89340,img:"https://images.unsplash.com/photo-1512499617640-c74ae3a79d37?w=600&q=80",imgs:["https://images.unsplash.com/photo-1512499617640-c74ae3a79d37?w=600&q=80"],desc:"Snapdragon 695, 108MP camera, 67W SUPERVOOC charging.",colors:["#1a1a1a","#2980b9"],sizes:["128GB","256GB"]},
  {id:33,name:"Apple AirPods Pro 2",brand:"Apple",cat:"Electronics",price:26900,old:29900,rating:4.9,reviews:345670,img:"https://images.unsplash.com/photo-1600294037681-c80b4cb5b434?w=600&q=80",imgs:["https://images.unsplash.com/photo-1600294037681-c80b4cb5b434?w=600&q=80"],desc:"H2 chip, Adaptive Transparency, personalised Spatial Audio.",colors:["#ffffff"],sizes:[]},
  {id:34,name:"boAt Airdopes 141",brand:"boAt",cat:"Electronics",price:999,old:1999,rating:4.3,reviews:567800,img:"https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600&q=80",imgs:["https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600&q=80"],desc:"42hr total playback, Bluetooth 5.3, immersive bass.",colors:["#1a1a1a","#2980b9","#e74c3c","#27ae60"],sizes:[]},
  {id:35,name:"Sony WH-1000XM5",brand:"Sony",cat:"Electronics",price:29990,old:34990,rating:4.8,reviews:123450,img:"https://images.unsplash.com/photo-1583394838336-acd977736f90?w=600&q=80",imgs:["https://images.unsplash.com/photo-1583394838336-acd977736f90?w=600&q=80"],desc:"Industry-leading ANC, 30hr battery, multipoint connect.",colors:["#1a1a1a","#c0c0c0"],sizes:[]},
  {id:36,name:"MacBook Air M3",brand:"Apple",cat:"Electronics",price:114900,old:129900,rating:4.9,reviews:78900,img:"https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=600&q=80",imgs:["https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=600&q=80"],desc:"M3 chip, 18hr battery, fanless design, 15.3\" Liquid Retina display.",colors:["#c0c0c0","#1a1a1a","#c9a96e","#27ae60"],sizes:["256GB","512GB","1TB"]},
  {id:37,name:"Bombay Halwa Gift Box",brand:"Haldiram's",cat:"Gourmet",price:699,old:899,rating:4.5,reviews:34560,img:"https://images.unsplash.com/photo-1481391319762-47dff72954d9?w=600&q=80",imgs:["https://images.unsplash.com/photo-1481391319762-47dff72954d9?w=600&q=80"],desc:"Premium assorted halwa in decorative tin. Made with pure ghee and saffron.",colors:["#c9a96e"],sizes:["500g","1kg"]},
  {id:38,name:"Darjeeling First Flush Tea",brand:"Makaibari",cat:"Gourmet",price:1299,old:1699,rating:4.7,reviews:8920,img:"https://images.unsplash.com/photo-1564890369478-c89ca6d9cde9?w=600&q=80",imgs:["https://images.unsplash.com/photo-1564890369478-c89ca6d9cde9?w=600&q=80"],desc:"Organic First Flush 2026. Muscatel notes, golden tips.",colors:["#c9a96e"],sizes:["50g","100g","250g"]},
  {id:39,name:"Valrhona Dark Chocolate",brand:"Valrhona",cat:"Gourmet",price:1850,old:2400,rating:4.8,reviews:5670,img:"https://images.unsplash.com/photo-1548907040-4baa42d10919?w=600&q=80",imgs:["https://images.unsplash.com/photo-1548907040-4baa42d10919?w=600&q=80"],desc:"Guanaja 70% dark chocolate. Intense bitter with roasted coffee notes.",colors:["#3d2b1f"],sizes:["70g","200g"]},
  {id:40,name:"Cold Brew Coffee Set",brand:"Blue Tokai",cat:"Gourmet",price:899,old:1199,rating:4.4,reviews:12340,img:"https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=600&q=80",imgs:["https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=600&q=80"],desc:"Single-origin Coorg cold brew kit. 100% Arabica, specialty grade.",colors:["#3d2b1f"],sizes:["120g","250g"]},
  {id:41,name:"Dyson V15 Detect",brand:"Dyson",cat:"Home",price:62900,old:75000,rating:4.8,reviews:45670,img:"https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&q=80",imgs:["https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&q=80"],desc:"Laser dust detection, 60-min battery, LCD screen. The most powerful cordless vacuum.",colors:["#f39c12","#1a1a1a"],sizes:[]},
  {id:42,name:"IKEA Kallax Shelf",brand:"IKEA",cat:"Home",price:8499,old:11999,rating:4.5,reviews:89340,img:"https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=600&q=80",imgs:["https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=600&q=80"],desc:"Versatile 4x4 shelf unit. 16 cubbies with optional doors.",colors:["#ffffff","#1a1a1a","#8b4513"],sizes:["2x2","4x2","4x4"]},
  {id:43,name:"Philips Air Purifier",brand:"Philips",cat:"Home",price:12999,old:18999,rating:4.6,reviews:34560,img:"https://images.unsplash.com/photo-1527515545081-5db817172677?w=600&q=80",imgs:["https://images.unsplash.com/photo-1527515545081-5db817172677?w=600&q=80"],desc:"HEPA NanoProtect filter, covers 49m², removes 99.97% pollutants.",colors:["#ffffff","#2980b9"],sizes:["Small","Medium","Large"]},
  {id:44,name:"Yoga Mat Premium",brand:"Decathlon",cat:"Sports",price:1299,old:1899,rating:4.5,reviews:67890,img:"https://images.unsplash.com/photo-1571019613914-85f342c6a11e?w=600&q=80",imgs:["https://images.unsplash.com/photo-1571019613914-85f342c6a11e?w=600&q=80"],desc:"6mm thick TPE mat, non-slip surface, alignment lines, carrying strap.",colors:["#1a1a1a","#2980b9","#e74c3c","#27ae60","#8e44ad"],sizes:[]},
  {id:45,name:"Fitbit Charge 6",brand:"Fitbit",cat:"Sports",price:14999,old:19999,rating:4.5,reviews:45670,img:"https://images.unsplash.com/photo-1551698618-1dfe5d97d256?w=600&q=80",imgs:["https://images.unsplash.com/photo-1551698618-1dfe5d97d256?w=600&q=80"],desc:"24/7 heart rate, SpO2, stress, sleep tracking. 7-day battery.",colors:["#1a1a1a","#2980b9"],sizes:["S","L"]},
  {id:46,name:"Nivia Football",brand:"Nivia",cat:"Sports",price:699,old:999,rating:4.3,reviews:23450,img:"https://images.unsplash.com/photo-1575361204480-aadea25e6e68?w=600&q=80",imgs:["https://images.unsplash.com/photo-1575361204480-aadea25e6e68?w=600&q=80"],desc:"32-panel PVC football, hand-stitched. Perfect for recreational use.",colors:["#ffffff","#1a1a1a"],sizes:["Size 3","Size 4","Size 5"]},
  {id:47,name:"Atomic Habits",brand:"Penguin",cat:"Books",price:399,old:599,rating:4.9,reviews:567890,img:"https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=600&q=80",imgs:["https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=600&q=80"],desc:"By James Clear. #1 bestseller, 15M+ copies. The ultimate guide to building good habits.",colors:["#f39c12"],sizes:["Paperback","Hardcover","Kindle"]},
  {id:48,name:"The Psychology of Money",brand:"Penguin",cat:"Books",price:349,old:499,rating:4.8,reviews:234560,img:"https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&q=80",imgs:["https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&q=80"],desc:"By Morgan Housel. Timeless lessons on wealth, greed, and happiness.",colors:["#2980b9"],sizes:["Paperback","Hardcover","Kindle"]},
  {id:49,name:"LEGO Classic Box",brand:"LEGO",cat:"Kids",price:2999,old:3999,rating:4.8,reviews:89340,img:"https://images.unsplash.com/photo-1587654780291-39c9404d746b?w=600&q=80",imgs:["https://images.unsplash.com/photo-1587654780291-39c9404d746b?w=600&q=80"],desc:"484 pieces, 16 colour bricks. Inspires creativity, ages 4+.",colors:["#e74c3c","#f39c12","#2980b9"],sizes:[]},
  {id:50,name:"Barbie Dreamhouse",brand:"Mattel",cat:"Kids",price:5999,old:7999,rating:4.7,reviews:45670,img:"https://images.unsplash.com/photo-1543790456-4cbe6b9b8a8b?w=600&q=80",imgs:["https://images.unsplash.com/photo-1543790456-4cbe6b9b8a8b?w=600&q=80"],desc:"3-storey, 8-room dollhouse with elevator, pool, and lights.",colors:["#e84393","#f39c12"],sizes:[]},
  {id:51,name:"Tata Gold Tea 500g",brand:"Tata",cat:"Grocery",price:249,old:299,rating:4.6,reviews:345670,img:"https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=600&q=80",imgs:["https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=600&q=80"],desc:"Strong Assam blend, golden colour, robust flavour. India's most trusted tea.",colors:["#c9a030"],sizes:["250g","500g","1kg"]},
  {id:52,name:"Amul Gold Milk 1L",brand:"Amul",cat:"Grocery",price:68,old:72,rating:4.7,reviews:890450,img:"https://images.unsplash.com/photo-1550583724-b2692b85b150?w=600&q=80",imgs:["https://images.unsplash.com/photo-1550583724-b2692b85b150?w=600&q=80"],desc:"Full cream homogenised milk. 6% fat, pasteurised, rich in calcium.",colors:["#f5f0e8"],sizes:["500ml","1L","2L"]},
];

const FAQS = [
  {q:"Is my payment information secure?",a:"We use military-grade 256-bit SSL encryption. Card details are never stored on our servers. All transactions are PCI-DSS Level 1 compliant."},
  {q:"How do I track my luxury order?",a:"You receive a personal concierge email with a dedicated tracking link. Premium orders include white-glove delivery with a 2-hour arrival window."},
  {q:"What is your returns policy?",a:"We offer 30-day returns on all unworn items in original packaging. Your personal shopper arranges a complimentary return pickup."},
  {q:"Do you offer bespoke personalisation?",a:"Yes. Many pieces can be monogrammed, engraved, or made to measure. Contact our atelier team for bespoke consultations."},
  {q:"Are all products authentic?",a:"Absolutely. Every product is 100% authentic, sourced directly from brands or authorised distributors. Certificates of authenticity are included."},
];

const CATEGORIES = [
  {name:"Watches",img:"https://images.unsplash.com/photo-1587836374828-4dbafa94cf0e?w=300&q=80",sub:"Swiss precision"},
  {name:"Fashion",img:"https://images.unsplash.com/photo-1539109136881-3be0616acf4b?w=300&q=80",sub:"Couture crafts"},
  {name:"Shoes",img:"https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=300&q=80",sub:"Italian leather"},
  {name:"Bags",img:"https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=300&q=80",sub:"Artisan leather"},
  {name:"Beauty",img:"https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=300&q=80",sub:"Rare ingredients"},
  {name:"Fragrance",img:"https://images.unsplash.com/photo-1541643600914-78b084683702?w=300&q=80",sub:"Olfactory art"},
  {name:"Jewellery",img:"https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=300&q=80",sub:"Precious gems"},
  {name:"Electronics",img:"https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=300&q=80",sub:"Smart living"},
];

const fmt = n => '₹' + n.toLocaleString('en-IN');
const disc = p => Math.round((1 - p.price / p.old) * 100);
const stars = r => '★'.repeat(Math.floor(r));


// ── BgCanvas (unchanged) ──────────────────────────────────────────────────
function BgCanvas() {
  const ref = useRef();
  useEffect(() => {
    const c = ref.current;
    const ctx = c.getContext('2d');
    let W, H, raf;
    const resize = () => { W = c.width = window.innerWidth; H = c.height = window.innerHeight; };
    resize();
    window.addEventListener('resize', resize);
    const pts = Array.from({length: 160}, () => ({
      x: Math.random() * 100, y: Math.random() * 100,
      vx: (Math.random() - 0.5) * 0.025, vy: (Math.random() - 0.5) * 0.025,
      r: Math.random() * 1.8 + 0.3, o: Math.random() * 0.45 + 0.06,
      twinkle: Math.random() * Math.PI * 2, twinkleSpeed: Math.random() * 0.025 + 0.005,
      size: Math.random() * 1.2 + 0.4
    }));
    const orbs = [
      {x:15,y:10,vx:0.12,vy:0.08,r:0.42,hue:35},{x:85,y:75,vx:-0.1,vy:-0.12,r:0.32,hue:25},
      {x:50,y:45,vx:0.07,vy:-0.09,r:0.25,hue:48},{x:25,y:70,vx:0.14,vy:0.06,r:0.2,hue:30},
      {x:75,y:25,vx:-0.08,vy:0.11,r:0.18,hue:42},
    ];
    let shootingStars = [];
    let shootTimer = 0;
    const spawnShoot = () => { shootingStars.push({x:Math.random()*70+5,y:Math.random()*40,vx:0.9+Math.random()*0.6,vy:0.3+Math.random()*0.25,life:1.0,maxLen:80+Math.random()*60}); };
    const nebulae = Array.from({length:4},()=>({x:Math.random()*100,y:Math.random()*100,r:0.15+Math.random()*0.12,hue:30+Math.random()*20,phase:Math.random()*Math.PI*2}));
    let t = 0;
    function draw() {
      t += 0.008; ctx.clearRect(0,0,W,H);
      const bg = ctx.createRadialGradient(W*0.5,H*0.35,0,W*0.5,H*0.55,Math.max(W,H)*0.85);
      bg.addColorStop(0,'rgba(18,12,35,0.45)'); bg.addColorStop(0.5,'rgba(8,5,18,0.3)'); bg.addColorStop(1,'rgba(0,0,0,0)');
      ctx.fillStyle=bg; ctx.fillRect(0,0,W,H);
      nebulae.forEach(n=>{
        const wave=Math.sin(t*0.3+n.phase),px=(n.x+Math.sin(t*0.15+n.phase)*5)/100*W,py=(n.y+Math.cos(t*0.12+n.phase)*4)/100*H,r=n.r*Math.min(W,H)*(1+wave*0.12);
        const g=ctx.createRadialGradient(px,py,0,px,py,r); g.addColorStop(0,`hsla(${n.hue},55%,55%,0.055)`); g.addColorStop(0.5,`hsla(${n.hue},45%,45%,0.025)`); g.addColorStop(1,'transparent');
        ctx.fillStyle=g; ctx.beginPath(); ctx.arc(px,py,r,0,Math.PI*2); ctx.fill();
      });
      orbs.forEach(o=>{
        o.x+=o.vx*0.25; o.y+=o.vy*0.25;
        if(o.x<-8||o.x>108)o.vx*=-1; if(o.y<-8||o.y>108)o.vy*=-1;
        const cx=o.x/100*W,cy=o.y/100*H,gr=ctx.createRadialGradient(cx,cy,0,cx,cy,o.r*Math.min(W,H));
        gr.addColorStop(0,`hsla(${o.hue},65%,62%,0.09)`); gr.addColorStop(0.4,`hsla(${o.hue},55%,52%,0.04)`); gr.addColorStop(1,'transparent');
        ctx.fillStyle=gr; ctx.beginPath(); ctx.arc(cx,cy,o.r*Math.min(W,H),0,Math.PI*2); ctx.fill();
      });
      pts.forEach(p=>{
        p.x+=p.vx; p.y+=p.vy;
        if(p.x<0||p.x>100)p.vx*=-1; if(p.y<0||p.y>100)p.vy*=-1;
        p.twinkle+=p.twinkleSpeed;
        const tf=0.6+0.4*Math.sin(p.twinkle),px=p.x/100*W,py=p.y/100*H,fo=p.o*tf;
        ctx.beginPath(); ctx.arc(px,py,p.size*tf,0,Math.PI*2); ctx.fillStyle=`rgba(201,169,110,${fo})`; ctx.fill();
        if(p.r>1.2){const gr=ctx.createRadialGradient(px,py,0,px,py,p.r*6);gr.addColorStop(0,`rgba(201,169,110,${fo*0.28})`);gr.addColorStop(1,'transparent');ctx.fillStyle=gr;ctx.beginPath();ctx.arc(px,py,p.r*6,0,Math.PI*2);ctx.fill();}
      });
      shootTimer++;
      if(shootTimer>180){spawnShoot();shootTimer=Math.random()*60;}
      shootingStars=shootingStars.filter(s=>s.life>0);
      shootingStars.forEach(s=>{
        s.x+=s.vx; s.y+=s.vy; s.life-=0.018;
        const px=s.x/100*W,py=s.y/100*H,len=s.maxLen*(1-s.life*0.3);
        const grad=ctx.createLinearGradient(px-len,py-len*s.vy/s.vx,px,py);
        grad.addColorStop(0,'transparent'); grad.addColorStop(1,`rgba(240,208,120,${s.life*0.85})`);
        ctx.strokeStyle=grad; ctx.lineWidth=1.5*s.life; ctx.beginPath();
        const dx=s.vx/Math.sqrt(s.vx**2+s.vy**2),dy=s.vy/Math.sqrt(s.vx**2+s.vy**2);
        ctx.moveTo(px-dx*len,py-dy*len); ctx.lineTo(px,py); ctx.stroke();
      });
      if(Math.sin(t*0.05)>0.7){
        const streakY=0.2+Math.random()*0.3,grad=ctx.createLinearGradient(0,streakY*H,W,streakY*H);
        grad.addColorStop(0,'transparent'); grad.addColorStop(0.3,'rgba(201,169,110,0.018)'); grad.addColorStop(0.7,'rgba(201,169,110,0.025)'); grad.addColorStop(1,'transparent');
        ctx.fillStyle=grad; ctx.fillRect(0,streakY*H-30,W,60);
      }
      raf=requestAnimationFrame(draw);
    }
    raf=requestAnimationFrame(draw);
    return ()=>{cancelAnimationFrame(raf);window.removeEventListener('resize',resize);};
  },[]);
  return <canvas id="bgCanvas" ref={ref}/>;
}

function useCSS() {
  const injected = useRef(false);
  if (!injected.current) {
    if (typeof document !== 'undefined') {
      const el = document.createElement('style');
      el.textContent = CSS;
      document.head.appendChild(el);
      document.documentElement.style.background = '#05040a';
      document.body.style.background = '#05040a';
    }
    injected.current = true;
  }
}

function ToastArea({ toasts }) {
  return (
    <div id="toastArea">
      {toasts.map(t => (
        <div key={t.id} className="toast">
          <span style={{color:'var(--gold)',fontSize:'1rem'}}>✦</span> {t.msg}
        </div>
      ))}
    </div>
  );
}

// ── Navbar (with hamburger menu) ───────────────────────────────────────────
function Navbar({ page, go, cart, wishlist, toast }) {
  const [search, setSearch] = useState('');
  const [showDrop, setShowDrop] = useState(false);
  const [mobOpen, setMobOpen] = useState(false);
  const cartCount = cart.reduce((s, c) => s + c.qty, 0);
  const results = search ? PRODUCTS.filter(p => p.name.toLowerCase().includes(search.toLowerCase()) || p.brand.toLowerCase().includes(search.toLowerCase())).slice(0, 6) : [];

  const navGo = (pg) => { go(pg); setMobOpen(false); };

  return (
    <>
      <nav>
        <div className="logo" onClick={() => go('home')}>
          AURA
          <span className="logo-sub">MAISON DE LUXE</span>
        </div>
        <div className="nav-links">
          <button className={`navbtn${page==='home'?' active':''}`} onClick={() => go('home')}>Atelier</button>
          <button className={`navbtn${page==='shop'?' active':''}`} onClick={() => go('shop')}>Collection</button>
          <button className={`navbtn${page==='wishlist'?' active':''}`} onClick={() => go('wishlist')}>Wishlist</button>
          <button className={`navbtn${page==='contact'?' active':''}`} onClick={() => go('contact')}>Concierge</button>
        </div>
        <div className="search-bar">
          <span style={{color:'var(--gold)',fontSize:'11px'}}>✦</span>
          <input value={search} onChange={e=>{setSearch(e.target.value);setShowDrop(true);}} onBlur={()=>setTimeout(()=>setShowDrop(false),200)} placeholder="Search the collection…" autoComplete="off"/>
          {showDrop && results.length > 0 && (
            <div className="search-drop">
              {results.map(p => (
                <div key={p.id} className="sditem" onMouseDown={()=>{go('product',p.id);setSearch('');setShowDrop(false);}}>
                  <img src={p.img} alt={p.name} onError={e=>{e.target.style.display='none';}}/>
                  <span style={{flex:1,minWidth:0,overflow:'hidden',textOverflow:'ellipsis',whiteSpace:'nowrap'}}>{p.name}</span>
                  <span style={{color:'var(--gold)',fontSize:'0.76rem',flex:'0 0 auto'}}>{fmt(p.price)}</span>
                </div>
              ))}
            </div>
          )}
        </div>
        <div className="nav-actions">
          <button className="icobtn" onClick={()=>go('wishlist')} title="Wishlist">
            ♡{wishlist.length>0&&<span className="badge">{wishlist.length}</span>}
          </button>
          <button className="icobtn" onClick={()=>go('cart')} title="Cart">
            ◈{cartCount>0&&<span className="badge">{cartCount}</span>}
          </button>
          <button className="acc-btn" onClick={()=>go('account')}>Account</button>
          <button className="mob-icon-btn" onClick={()=>go('wishlist')} aria-label="Wishlist">
            ♡{wishlist.length>0&&<span className="badge">{wishlist.length}</span>}
          </button>
          <button className="mob-icon-btn" onClick={()=>go('cart')} aria-label="Cart">
            ◈{cartCount>0&&<span className="badge">{cartCount}</span>}
          </button>
          <button className={`ham-btn${mobOpen?' ham-open':''}`} onClick={()=>setMobOpen(o=>!o)} aria-label="Menu">
            <div className="ham-icon"><span/><span/><span/></div>
          </button>
        </div>
      </nav>
      {mobOpen && (
        <div className="mob-menu open">
          <div className="mob-search">
            <span style={{color:'var(--gold)',fontSize:'11px'}}>❆</span>
            <input placeholder="Search…" style={{flex:1,background:'none',border:'none',color:'var(--text)',fontSize:'0.85rem',outline:'none',fontFamily:'Raleway,sans-serif'}}/>
          </div>
          {[['Atelier','home'],['Collection','shop'],['Wishlist','wishlist'],['Concierge','contact'],['Account','account']].map(([l,p])=>(
            <button key={l} className="mob-nav-btn" onClick={()=>navGo(p)}>{l}</button>
          ))}
          <div className="mob-quick">
            <button className="mob-quick-btn" onClick={()=>navGo('cart')}><span>◈</span><span>Cart{cartCount>0?` (${cartCount})`:''}</span></button>
            <button className="mob-quick-btn" onClick={()=>navGo('wishlist')}><span>♡</span><span>Saved{wishlist.length>0?` (${wishlist.length})`:''}</span></button>
            <button className="mob-quick-btn" onClick={()=>navGo('account')}><span>◎</span><span>Account</span></button>
          </div>
        </div>
      )}
    </>
  );
}

// ── Product Card ───────────────────────────────────────────────────────────
function ProductCard({ p, mini=false, onOpen, onAddCart, wishlist, onToggleWish }) {
  const [imgOk, setImgOk] = useState(true);
  const d = disc(p);
  const wished = wishlist.includes(p.id);
  const emojis={Watches:'⌚',Fashion:'👗',Shoes:'👟',Bags:'👜',Beauty:'💄',Fragrance:'🌹',Jewellery:'💎',Electronics:'📱',Gourmet:'🍫',Home:'🏠',Sports:'⚽',Books:'📚',Kids:'🧸',Grocery:'🛒'};
  return (
    <div className={`pcard${mini?'':' grid-card'}`} style={mini?{minWidth:240,flexShrink:0}:{}}>
      <div className="pimg-wrap" onClick={()=>onOpen(p.id)} style={{cursor:'pointer'}}>
        {imgOk?<img className="pimg" src={p.img} alt={p.name} loading="lazy" onError={()=>setImgOk(false)}/>:<div className="pimg-placeholder">{emojis[p.cat]||'🛍️'}</div>}
        <div className="pover"><button className="pview" onClick={e=>{e.stopPropagation();onOpen(p.id);}}>VIEW</button></div>
        <button className={`wish-ic${wished?' on':''}`} onClick={e=>{e.stopPropagation();onToggleWish(p.id);}}>{wished?'♥':'♡'}</button>
        {d>0&&<div className="dtag">{d}% OFF</div>}
      </div>
      <div className="pinfo" onClick={()=>onOpen(p.id)} style={{cursor:'pointer'}}>
        <div className="pcat">{p.brand} · {p.cat}</div>
        <div className="pname">{p.name}</div>
        <div className="pstars">{stars(p.rating)} <span style={{color:'var(--text3)',fontSize:'0.63rem',fontFamily:'Raleway'}}>({p.reviews.toLocaleString()})</span></div>
        <div className="pprice">{fmt(p.price)}<span className="ppold">{fmt(p.old)}</span></div>
      </div>
      <button className="padd" onClick={()=>onAddCart(p.id)}>Add to Collection</button>
    </div>
  );
}

// ── Footer ─────────────────────────────────────────────────────────────────
function Footer({ go, toast }) {
  const mapUrl = "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15384.8!2d74.8378!3d14.3891!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bbcba1b7f3d4f8d%3A0x9e8b4a2c1d5e6f7a!2sSirsi%2C+Karnataka+581402!5e0!3m2!1sen!2sin!4v1713600000000!5m2!1sen!2sin";
  const openMap = () => window.open('https://maps.google.com/?q=TSS+Road+Minti+Oni+Sirsi+581402+Karnataka+India', '_blank');
  return (
    <div className="footer">
      <div className="footer-g">
        <div>
          <div className="logo" style={{cursor:'default',fontSize:'1.25rem',marginBottom:'1.1rem',display:'inline-block'}}>AURA</div>
          <p style={{fontSize:'0.76rem',color:'var(--text3)',lineHeight:2,maxWidth:210,fontWeight:300}}>Where luxury meets artistry. Curating the world's finest pieces for the most discerning clientele since 2020.</p>
          <div className="soc-row">{['𝕏','f','in','▶'].map(s=><div key={s} className="soc">{s}</div>)}</div>
        </div>
        <div>
          <div className="fcol-t">Aura</div>
          {[['Our Story','ourstory'],['Artisans','artisans'],['Press','press'],['Careers','careers']].map(([l,p])=><span key={p} className="flink" onClick={()=>go(p)}>{l}</span>)}
        </div>
        <div>
          <div className="fcol-t">Client</div>
          {[['My Account','account'],['My Orders','account'],['Cart','cart'],['Wishlist','wishlist']].map(([l,p])=><span key={l} className="flink" onClick={()=>go(p)}>{l}</span>)}
        </div>
        <div>
          <div className="fcol-t">Help</div>
          <span className="flink" onClick={()=>go('contact')}>Concierge</span>
          <span className="flink" onClick={()=>go('contact')}>FAQ</span>
          <span className="flink" onClick={()=>toast('Sizing guide: concierge@aura.in \u2746')}>Sizing Guide</span>
          <span className="flink" onClick={()=>toast('Bespoke: concierge@aura.in \u2746')}>Bespoke</span>
        </div>
      </div>

      {/* ADDRESS + MAP */}
      <div className="footer-map-strip">
        <div className="footer-map-info">
          <div style={{fontSize:'0.52rem',letterSpacing:'0.36em',color:'rgba(201,169,110,0.5)',textTransform:'uppercase',marginBottom:'0.4rem'}}>\u2746 Visit Our Atelier</div>
          <div className="fmi-row" onClick={openMap}>
            <div className="fmi-icon">&#128205;</div>
            <div>
              <div className="fmi-label">Address</div>
              <div className="fmi-val">TSS Road, Minti Oni<br/>Sirsi &mdash; 581 402<br/>Karnataka, India</div>
            </div>
          </div>
          <div className="fmi-row" onClick={()=>window.open('tel:+917795227061')}>
            <div className="fmi-icon">&#128222;</div>
            <div>
              <div className="fmi-label">Phone</div>
              <div className="fmi-val"><a href="tel:+917795227061">+91 77952 27061</a></div>
            </div>
          </div>
          <div className="fmi-row" onClick={()=>window.open('mailto:concierge@aura.in')}>
            <div className="fmi-icon">&#9993;</div>
            <div>
              <div className="fmi-label">Email</div>
              <div className="fmi-val"><a href="mailto:concierge@aura.in">concierge@aura.in</a></div>
            </div>
          </div>
          <div className="fmi-row" style={{cursor:'default'}}>
            <div className="fmi-icon">&#9200;</div>
            <div>
              <div className="fmi-label">Atelier Hours</div>
              <div className="fmi-val">Mon &ndash; Sat &nbsp;&middot;&nbsp; 10 am &ndash; 8 pm<br/>Sunday &nbsp;&middot;&nbsp; 11 am &ndash; 6 pm</div>
            </div>
          </div>
        </div>
        <div className="footer-map-embed">
          <iframe src={mapUrl} title="AURA Atelier - Sirsi" allowFullScreen="" loading="lazy" referrerPolicy="no-referrer-when-downgrade"/>
          <div className="map-pin-overlay" onClick={openMap}>
            <span>&#128205;</span> Get Directions
          </div>
        </div>
      </div>

      <div className="footer-bot">
        <span>&copy; 2026 AURA MAISON DE LUXE. All rights reserved.</span>
        <span>Privacy &middot; Terms &middot; Cookies</span>
      </div>
    </div>
  );
}

// ── Login ──────────────────────────────────────────────────────────────────
function LoginPage({ go, toast }) {
  const [tab, setTab] = useState('login');
  const [email, setEmail] = useState('');
  const [pass, setPass] = useState('');
  const [name, setName] = useState('');
  const handleLogin = () => { if(!email||!pass){toast('Please fill in all fields ✦');return;} toast(`Welcome back! Signed in as ${email} ✦`); go('home'); };
  const handleRegister = () => { if(!name||!email||!pass){toast('Please fill in all fields ✦');return;} toast(`Account created! Welcome to AURA, ${name} ✦`); go('home'); };
  return (
    <div className="login-wrap page-enter">
      <div className="login-bg-img"><img src="https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=1400&q=85" alt="bg"/></div>
      <div className="login-card">
        <div className="login-corner lc-tl"/><div className="login-corner lc-tr"/>
        <div className="login-corner lc-bl"/><div className="login-corner lc-br"/>
        <div className="login-logo">AURA</div>
        <div className="login-sub">Maison de Luxe</div>
        <div className="login-tab-row">
          <button className={`login-tab${tab==='login'?' active':''}`} onClick={()=>setTab('login')}>Sign In</button>
          <button className={`login-tab${tab==='register'?' active':''}`} onClick={()=>setTab('register')}>Create Account</button>
        </div>
        <div className="social-login">
          <button className="social-btn" onClick={()=>toast('Google sign-in — coming soon ✦')}><span>G</span> Google</button>
          <button className="social-btn" onClick={()=>toast('Apple sign-in — coming soon ✦')}><span>🍎</span> Apple</button>
        </div>
        <div className="divider">or continue with email</div>
        {tab==='register'&&<div className="form-field"><label className="form-label">Full Name</label><input className="form-input" placeholder="Arjun Sharma" value={name} onChange={e=>setName(e.target.value)}/></div>}
        <div className="form-field"><label className="form-label">Email Address</label><input className="form-input" type="email" placeholder="your@email.com" value={email} onChange={e=>setEmail(e.target.value)}/></div>
        <div className="form-field"><label className="form-label">Password</label><input className="form-input" type="password" placeholder="••••••••" value={pass} onChange={e=>setPass(e.target.value)} onKeyDown={e=>e.key==='Enter'&&(tab==='login'?handleLogin():handleRegister())}/></div>
        {tab==='login'&&<div style={{fontSize:'0.66rem',color:'var(--text3)',textAlign:'right',marginBottom:'1.4rem',cursor:'pointer',transition:'color 0.3s'}} onMouseEnter={e=>e.target.style.color='var(--gold)'} onMouseLeave={e=>e.target.style.color='var(--text3)'}>Forgot password?</div>}
        {tab==='register'&&<div style={{fontSize:'0.63rem',color:'var(--text3)',marginBottom:'1.4rem',lineHeight:1.7}}>By creating an account, you agree to our <span style={{color:'var(--gold)',cursor:'pointer'}}>Terms of Service</span> and <span style={{color:'var(--gold)',cursor:'pointer'}}>Privacy Policy</span>.</div>}
        <button className="btn-gold" style={{width:'100%',padding:'0.95rem',fontSize:'0.6rem',letterSpacing:'0.24em'}} onClick={tab==='login'?handleLogin:handleRegister}>
          {tab==='login'?'SIGN IN':'CREATE ACCOUNT'}
        </button>
        <div className="login-skip" onClick={()=>go('home')}>Continue as guest →</div>
      </div>
    </div>
  );
}

// ── Home Page ──────────────────────────────────────────────────────────────
function HomePage({ go, wishlist, onAddCart, onToggleWish, onOpen, toast }) {
  return (
    <div className="page-enter">
      {/* HERO */}
      <div className="hero" style={{position:'relative',overflow:'hidden'}}>
        <div className="orb orb1"/><div className="orb orb2"/><div className="orb orb3"/>
        {/* Left text */}
        <div style={{alignSelf:'center',position:'relative',zIndex:2}}>
          <p className="eyebrow">New Collection 2026</p>
          <h1 className="hero-h1">
            <span className="g">Luxury</span><br/>
            <em style={{fontStyle:'italic',fontWeight:400,color:'var(--text2)'}}>Redefined</em><br/>
            <span style={{fontWeight:700}}>For You</span>
          </h1>
          <div className="gline"/>
          <p className="hero-sub">Curated from the world's finest artisans. Each piece tells a story of extraordinary craftsmanship and timeless elegance.</p>
          <div className="hero-btns">
            <button className="btn-gold" onClick={()=>go('shop')}>Explore Collection</button>
            <button className="btn-out" onClick={()=>go('shop')}>View Lookbook</button>
          </div>
        </div>
        {/* Right image — fixed size, no overflow */}
        <div className="hero-right" style={{position:'relative',zIndex:2}}>
          <div className="hero-frame">
            <img src="https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=700&q=85" alt="Rolex Submariner" onError={e=>{e.target.src='https://images.unsplash.com/photo-1587836374828-4dbafa94cf0e?w=700&q=85'}}/>
            <div style={{position:'absolute',inset:0,zIndex:2}}>
              <div className="fc c-tl"/><div className="fc c-tr"/><div className="fc c-bl"/><div className="fc c-br"/>
            </div>
            <div className="hero-tag">
              <div className="hero-tag-cat">Featured Piece</div>
              <div className="hero-tag-name">Rolex Submariner</div>
              <div className="hero-tag-price">₹8,95,000</div>
            </div>
          </div>
        </div>
      </div>

      {/* STATS */}
      <div className="stats" style={{borderTop:'1px solid var(--border)',borderBottom:'1px solid var(--border)'}}>
        {[['52+','Product Categories'],['4.8★','Average Rating'],['50K+','Happy Customers'],['24/7','Support']].map(([n,l])=>(
          <div key={l} className="stat"><span className="stat-n">{n}</span><div className="stat-l">{l}</div></div>
        ))}
      </div>

      {/* CATEGORIES */}
      <div className="sec">
        <div className="sec-hd"><h2 className="sec-h">The Aura</h2><span className="sec-eye">Collections</span></div>
        <div className="gline"/>
        <div className="cat-wrap">
          {CATEGORIES.map(c=>(
            <div key={c.name} className="cat-card" onClick={()=>go('shop',null,c.name)}>
              <div className="cat-img-wrap">
                <img className="cat-img" src={c.img} alt={c.name} loading="lazy" onError={e=>{e.target.parentNode.innerHTML=`<div style="width:100%;height:100%;display:flex;align-items:center;justify-content:center;font-size:2rem;opacity:0.5">${{Watches:'⌚',Fashion:'👗',Shoes:'👟',Bags:'👜',Beauty:'💄',Fragrance:'🌹',Jewellery:'💎',Electronics:'📱'}[c.name]||'🛍️'}</div>`}}/>
              </div>
              <div className="cat-name">{c.name}</div>
              <div className="cat-sub">{c.sub}</div>
            </div>
          ))}
        </div>
      </div>

      {/* TRENDING */}
      <div className="sec" style={{background:'linear-gradient(180deg,var(--bg2),var(--bg))',borderTop:'1px solid var(--border)',borderBottom:'1px solid var(--border)'}}>
        <div className="sec-hd"><h2 className="sec-h">Trending Now</h2><span className="sec-eye">Most Coveted</span></div>
        <div className="gline"/>
        <div className="prod-strip">
          {PRODUCTS.slice(0,10).map(p=>(
            <ProductCard key={p.id} p={p} mini onOpen={onOpen} onAddCart={onAddCart} wishlist={wishlist} onToggleWish={onToggleWish}/>
          ))}
        </div>
      </div>

      {/* OFFERS */}
      <div className="sec">
        <div className="sec-hd"><h2 className="sec-h">Aura Offers</h2><span className="sec-eye">Limited Time</span></div>
        <div className="gline"/>
        <div className="deal-grid">
          {[['50%\nOFF','Grand Sale','On all watches & accessories'],['BUY 2\nGET 1','Fashion Week','All clothing, shoes & bags'],['FREE\nSHIP','Complimentary Delivery','On all orders above ₹999']].map(([b,n,s])=>(
            <div key={n} className="deal" onClick={()=>go('shop')}>
              <div className="deal-b" style={{whiteSpace:'pre-line'}}>{b}</div>
              <div><div className="deal-name">{n}</div><div className="deal-sub">{s}</div></div>
            </div>
          ))}
        </div>
      </div>

      {/* MARQUEE */}
      <div className="marquee">
        <div className="marquee-inner">
          {[...Array(2)].map((_,ri)=>['FREE DELIVERY ABOVE ₹999','EASY 30-DAY RETURNS','100% AUTHENTIC PRODUCTS','SECURE PAYMENT','24/7 CUSTOMER SUPPORT','BESPOKE SERVICES'].map((t,i)=>(
            <span key={`${ri}-${i}`} className="mt">✦ {t}</span>
          )))}
        </div>
      </div>

      <Footer go={go} toast={toast}/>
    </div>
  );
}

// ── Shop Page ──────────────────────────────────────────────────────────────
function ShopPage({ go, wishlist, onAddCart, onToggleWish, onOpen, initCat='All' }) {
  const [catSel, setCatSel] = useState(initCat);
  const [brandSel, setBrandSel] = useState('All');
  const [priceMax, setPriceMax] = useState(2000000);
  const [minRating, setMinRating] = useState(0);
  const [sort, setSort] = useState('featured');

  const allCats = ['All',...new Set(PRODUCTS.map(p=>p.cat))];
  const allBrands = ['All',...new Set(PRODUCTS.map(p=>p.brand))];

  let items = PRODUCTS.filter(p=>{
    if(catSel!=='All'&&p.cat!==catSel)return false;
    if(brandSel!=='All'&&p.brand!==brandSel)return false;
    if(p.price>priceMax)return false;
    if(p.rating<minRating)return false;
    return true;
  });
  if(sort==='lowhi')items.sort((a,b)=>a.price-b.price);
  else if(sort==='hilow')items.sort((a,b)=>b.price-a.price);
  else if(sort==='rating')items.sort((a,b)=>b.rating-a.rating);

  return (
    <div className="page-enter">
      <div style={{padding:'2.2rem 4rem 1.3rem',borderBottom:'1px solid var(--border)',background:'linear-gradient(180deg,var(--bg2),var(--bg))'}}>
        <div style={{fontSize:'0.53rem',letterSpacing:'0.26em',color:'rgba(201,169,110,0.55)',marginBottom:'0.5rem',textTransform:'uppercase',display:'flex',gap:'0.5rem',flexWrap:'wrap'}}>
          <span style={{cursor:'pointer',color:'var(--gold)'}} onClick={()=>go('home')}>HOME</span>
          <span>/</span><span>COLLECTION</span>
        </div>
        <h2 style={{fontFamily:"'Cormorant Garamond',serif",fontSize:'2.1rem',fontWeight:400,letterSpacing:'0.04em'}}>The Collection</h2>
        <div className="gline" style={{margin:'0.7rem 0 0'}}/>
      </div>
      <div className="shop-layout">
        <div className="sidebar">
          <div className="sb-title">Refine</div>
          <div className="sb-sec">
            <div className="sb-sec-t">Price Range</div>
            <input type="range" min="68" max="2000000" step="100" value={priceMax} onChange={e=>setPriceMax(+e.target.value)} style={{width:'100%',accentColor:'var(--gold)',marginBottom:'0.55rem'}}/>
            <div style={{display:'flex',justifyContent:'space-between',fontSize:'0.66rem',color:'var(--text3)'}}><span>₹68</span><span style={{color:'var(--gold)'}}>{fmt(priceMax)}</span></div>
          </div>
          <div className="sb-sec">
            <div className="sb-sec-t">Category</div>
            {allCats.map(c=><div key={c} className={`filter-link${catSel===c?' sel':''}`} onClick={()=>setCatSel(c)}><span className="filter-dot"/>{c}</div>)}
          </div>
          <div className="sb-sec">
            <div className="sb-sec-t">Brand</div>
            {allBrands.slice(0,12).map(b=><div key={b} className={`filter-link${brandSel===b?' sel':''}`} onClick={()=>setBrandSel(b)}><span className="filter-dot"/>{b}</div>)}
          </div>
          <div className="sb-sec">
            <div className="sb-sec-t">Min Rating</div>
            {[[0,'All'],[4,'4.0+ ★'],[4.5,'4.5+ ★'],[4.8,'4.8+ ★']].map(([r,l])=><div key={r} className={`filter-link${minRating===r?' sel':''}`} onClick={()=>setMinRating(r)}><span className="filter-dot"/>{l}</div>)}
          </div>
        </div>
        <div className="shop-main">
          <div className="shop-top">
            <div className="shop-cnt">{items.length} piece{items.length!==1?'s':''} found</div>
            <select className="sort-sel" value={sort} onChange={e=>setSort(e.target.value)}>
              <option value="featured">Featured</option>
              <option value="lowhi">Price: Low → High</option>
              <option value="hilow">Price: High → Low</option>
              <option value="rating">Top Rated</option>
            </select>
          </div>
          <div className="prod-grid">
            {items.length?items.map(p=>(
              <ProductCard key={p.id} p={p} onOpen={onOpen} onAddCart={onAddCart} wishlist={wishlist} onToggleWish={onToggleWish}/>
            )):(
              <div style={{textAlign:'center',padding:'5rem',color:'var(--text3)',gridColumn:'1/-1',fontFamily:"'Cormorant Garamond',serif",fontSize:'1.15rem',fontWeight:300}}>No pieces found for your selection.</div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

// ── Product Detail ─────────────────────────────────────────────────────────
function ProductPage({ productId, go, onAddCart, wishlist, onToggleWish, onOpen, toast }) {
  const p = PRODUCTS.find(pr=>pr.id===productId);
  const [mainImg, setMainImg] = useState(p?.imgs[0]||p?.img);
  const [qty, setQty] = useState(1);
  const [selColor, setSelColor] = useState(0);
  const [selSize, setSelSize] = useState(p?.sizes[0]||'');

  useEffect(()=>{if(p){setMainImg(p.imgs[0]||p.img);setQty(1);setSelColor(0);setSelSize(p.sizes[0]||'');}},[productId]);

  if(!p)return null;
  const d=disc(p), wished=wishlist.includes(p.id);
  const related=PRODUCTS.filter(pr=>pr.id!==p.id&&pr.cat===p.cat).slice(0,5);

  return (
    <div className="page-enter">
      <div style={{padding:'1.3rem 4rem 0',fontSize:'0.53rem',letterSpacing:'0.26em',color:'rgba(201,169,110,0.55)',textTransform:'uppercase',display:'flex',gap:'0.5rem',flexWrap:'wrap'}}>
        <span style={{cursor:'pointer',color:'var(--gold)'}} onClick={()=>go('home')}>HOME</span>
        <span>/</span><span style={{cursor:'pointer',color:'var(--gold)'}} onClick={()=>go('shop')}>SHOP</span>
        <span>/</span><span>{p.name.toUpperCase()}</span>
      </div>
      <div className="pdp">
        <div className="gallery">
          <div className="main-img"><img src={mainImg} alt={p.name} onError={e=>{e.target.src=p.img;}}/></div>
          <div className="thumbs">
            {p.imgs.map((img,i)=>(
              <div key={i} className={`thumb${mainImg===img?' act':''}`} onClick={()=>setMainImg(img)}>
                <img src={img} alt={p.name} onError={e=>{e.target.src=p.img;}}/>
              </div>
            ))}
          </div>
        </div>
        <div>
          <div className="pdp-cat">{p.brand} · {p.cat}</div>
          <h1 className="pdp-name">{p.name}</h1>
          <div className="pdp-stars">{stars(p.rating)}<span style={{color:'var(--text3)',fontSize:'0.83rem',fontFamily:'Raleway',fontWeight:300}}> {p.rating} · {p.reviews.toLocaleString()} reviews</span></div>
          <div style={{marginBottom:'0.8rem'}}>
            <span className="pdp-price">{fmt(p.price)}</span>
            <span style={{fontSize:'0.95rem',color:'var(--text3)',textDecoration:'line-through',marginLeft:'0.85rem',fontFamily:'Raleway',fontWeight:300}}>{fmt(p.old)}</span>
            {d>0&&<span className="save-pill">SAVE {d}%</span>}
          </div>
          <div className="gline"/>
          <p style={{fontSize:'0.86rem',color:'var(--text2)',lineHeight:2,marginBottom:'1.8rem',fontWeight:300,letterSpacing:'0.03em'}}>{p.desc}</p>
          {p.colors.length>0&&<div style={{marginBottom:'1.3rem'}}><div className="varlabel">Colour</div><div className="var-row">{p.colors.map((c,i)=><div key={i} className={`cswatch${selColor===i?' sel':''}`} style={{background:c}} onClick={()=>setSelColor(i)} title={c}/>)}</div></div>}
          {p.sizes.length>0&&<div style={{marginBottom:'1.3rem'}}><div className="varlabel">Size</div><div className="var-row">{p.sizes.map(s=><button key={s} className={`varb${selSize===s?' sel':''}`} onClick={()=>setSelSize(s)}>{s}</button>)}</div></div>}
          <div className="qty-row">
            <div className="varlabel">Qty</div>
            <div className="qty-c">
              <button className="qbtn" onClick={()=>setQty(q=>Math.max(1,q-1))}>−</button>
              <span className="qval">{qty}</span>
              <button className="qbtn" onClick={()=>setQty(q=>q+1)}>+</button>
            </div>
            <span style={{fontSize:'0.66rem',color:'#4caf50',letterSpacing:'0.1em',display:'flex',alignItems:'center',gap:'0.4rem'}}>
              <span style={{width:5,height:5,borderRadius:'50%',background:'#4caf50',display:'inline-block',boxShadow:'0 0 8px #4caf50'}}/>
              IN STOCK
            </span>
          </div>
          <div className="btn-row">
            <button className="btn-gold" style={{flex:1,fontSize:'0.58rem',letterSpacing:'0.2em',padding:'0.9rem'}} onClick={()=>onAddCart(p.id,qty)}>ADD TO COLLECTION</button>
            <button className="btn-out" style={{flex:1,fontSize:'0.58rem',letterSpacing:'0.16em',padding:'0.9rem'}} onClick={()=>{onAddCart(p.id,qty);go('checkout');}}>BUY NOW</button>
            <button className={`icobtn${wished?' on':''}`} style={{width:44,height:44,flexShrink:0,borderRadius:0}} onClick={()=>onToggleWish(p.id)}>{wished?'♥':'♡'}</button>
          </div>
          <div className="deliv-row">
            {[['🚚','Free Delivery'],['🔄','30-Day Returns'],['🛡️','Warranty'],['📦','Gift Packaging']].map(([ic,t])=>(
              <div key={t} className="di"><div className="di-ic">{ic}</div><div className="di-t">{t}</div></div>
            ))}
          </div>
        </div>
      </div>
      <div className="reviews-wrap">
        <h2 style={{fontFamily:"'Cormorant Garamond',serif",fontSize:'1.65rem',fontWeight:400,letterSpacing:'0.04em',marginBottom:'0.3rem'}}>Client Reviews</h2>
        <div className="gline"/>
        <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fill,minmax(260px,1fr))',gap:'1.1rem'}}>
          {[{n:"Ishaan R.",s:5,t:"Absolutely impeccable. Worth every rupee. The authenticity certificate arrived beautifully packaged."},{n:"Priya V.",s:5,t:"The packaging was breathtaking. Product exceeded every single expectation."},{n:"Aryan M.",s:4,t:"Exceptional quality, fast delivery. Definitely a repeat customer."}].map(r=>(
            <div key={r.n} className="rev-card">
              <div className="rev-head"><span style={{fontFamily:"'Cormorant Garamond',serif",fontWeight:600}}>{r.n}</span><span style={{color:'var(--gold)',fontSize:'0.83rem'}}>{stars(r.s)}</span></div>
              <p style={{fontSize:'0.78rem',color:'var(--text3)',lineHeight:1.85,fontWeight:300}}>{r.t}</p>
            </div>
          ))}
        </div>
      </div>
      {related.length>0&&(
        <div style={{padding:'0 4rem 4rem',borderTop:'1px solid var(--border)',paddingTop:'2.2rem'}}>
          <div style={{fontFamily:"'Cormorant Garamond',serif",fontSize:'1.65rem',fontWeight:400,letterSpacing:'0.04em',marginBottom:'0.3rem'}}>You May Also Love</div>
          <div className="gline"/>
          <div className="prod-strip">
            {related.map(pr=><ProductCard key={pr.id} p={pr} mini onOpen={onOpen} onAddCart={onAddCart} wishlist={wishlist} onToggleWish={onToggleWish}/>)}
          </div>
        </div>
      )}
    </div>
  );
}

// ── Cart ───────────────────────────────────────────────────────────────────
function CartPage({ cart, go, onRemove, onUpdQty, toast }) {
  const total=cart.reduce((s,c)=>s+c.price*c.qty,0);
  const ship=total>=999?0:99,tax=Math.round(total*0.05),grand=total+tax+ship;
  const Header=()=>(
    <div style={{padding:'2.2rem 4rem 1.3rem',borderBottom:'1px solid var(--border)',background:'linear-gradient(180deg,var(--bg2),var(--bg))'}}>
      <h2 style={{fontFamily:"'Cormorant Garamond',serif",fontSize:'2.1rem',fontWeight:400,letterSpacing:'0.04em'}}>Your Collection</h2>
      <div className="gline" style={{margin:'0.55rem 0 0'}}/>
    </div>
  );
  if(!cart.length)return(
    <div className="page-enter"><Header/>
      <div style={{textAlign:'center',padding:'6rem 2rem'}}>
        <div style={{fontSize:'4.5rem',opacity:0.15,marginBottom:'1.3rem',color:'var(--gold)'}}>◈</div>
        <h3 style={{fontFamily:"'Cormorant Garamond',serif",fontSize:'1.5rem',fontWeight:300,marginBottom:'0.5rem'}}>Your cart is empty</h3>
        <p style={{fontSize:'0.78rem',color:'var(--text3)',marginBottom:'2.2rem'}}>Discover our exclusive collection</p>
        <button className="btn-gold" onClick={()=>go('shop')}>Explore Collection</button>
      </div>
    </div>
  );
  return(
    <div className="page-enter"><Header/>
      <div className="cart-layout">
        <div>
          {cart.map(item=>(
            <div key={item.id} className="cart-item">
              <img className="cart-img" src={item.img} alt={item.name} style={{width:82,height:82}} onError={e=>{e.target.style.background='var(--bg3)'}}/>
              <div className="cart-info">
                <div className="cart-cat">{item.brand} · {item.cat}</div>
                <div className="cart-name">{item.name}</div>
                <div className="cart-price">{fmt(item.price*item.qty)}</div>
              </div>
              <div className="qty-c" style={{marginRight:'0.8rem'}}>
                <button className="qbtn" onClick={()=>onUpdQty(item.id,-1)}>−</button>
                <span className="qval">{item.qty}</span>
                <button className="qbtn" onClick={()=>onUpdQty(item.id,1)}>+</button>
              </div>
              <button className="rmv" onClick={()=>onRemove(item.id)}>✕</button>
            </div>
          ))}
        </div>
        <div className="sum-box">
          <div className="sum-t">Order Summary</div>
          <div className="sum-row"><span className="sum-key">Subtotal</span><span>{fmt(total)}</span></div>
          <div className="sum-row"><span className="sum-key">Shipping</span><span className={ship===0?'sum-free':''}>{ship===0?'Free (above ₹999)':fmt(ship)}</span></div>
          <div className="sum-row"><span className="sum-key">Est. Tax (5%)</span><span>{fmt(tax)}</span></div>
          <div className="sum-total"><span className="sum-tk">Total</span><span className="sum-tv">{fmt(grand)}</span></div>
          <div className="promo-row">
            <input className="pcode" placeholder="Promo code"/>
            <button className="papply" onClick={()=>toast('Promo applied: 10% off ✦')}>APPLY</button>
          </div>
          <button className="btn-gold" style={{width:'100%',padding:'1rem',fontSize:'0.61rem',letterSpacing:'0.22em'}} onClick={()=>go('checkout')}>PROCEED TO CHECKOUT</button>
        </div>
      </div>
    </div>
  );
}


// ── Checkout ───────────────────────────────────────────────────────────────
function CheckoutPage({ cart, go, onClearCart, toast }) {
  const [step, setStep] = useState(1);
  const [payMeth, setPayMeth] = useState('card');
  const [ordered, setOrdered] = useState(false);
  const total=cart.reduce((s,c)=>s+c.price*c.qty,0);
  const grand=total+Math.round(total*0.05)+(total>=999?0:99);

  if(ordered)return(
    <div className="page-enter" style={{minHeight:'70vh',display:'flex',alignItems:'center',justifyContent:'center'}}>
      <div className="order-ok">
        <div className="ok-ic">✦</div>
        <h2 style={{fontFamily:"'Cormorant Garamond',serif",fontSize:'2.6rem',fontWeight:400,marginBottom:'0.55rem'}}>Order Confirmed!</h2>
        <div className="gline" style={{margin:'1rem auto'}}/>
        <p style={{fontSize:'0.88rem',color:'var(--text3)',lineHeight:2,fontWeight:300}}>Your order is confirmed.<br/>Estimated delivery within 3–7 business days.<br/>You will receive an email confirmation shortly.</p>
        <button className="btn-gold" onClick={()=>go('home')} style={{marginTop:'2rem'}}>Continue Shopping</button>
      </div>
    </div>
  );

  return(
    <div className="page-enter">
      <div className="co-wrap">
        <h2 style={{fontFamily:"'Cormorant Garamond',serif",fontSize:'2.1rem',fontWeight:400,letterSpacing:'0.04em',marginBottom:'0.3rem'}}>Checkout</h2>
        <div className="gline" style={{margin:'0.55rem 0 2.2rem'}}/>
        <div className="steps">
          {['Address','Payment','Review'].map((l,i)=>(
            <React.Fragment key={l}>
              <div className="step">
                <div className={`sdot${step>i+1?' dn':step===i+1?' cur':''}`}>{step>i+1?'✓':i+1}</div>
                <div className="sname">{l}</div>
              </div>
              {i<2&&<div className={`sline${step>i+1?' dn':''}`}/>}
            </React.Fragment>
          ))}
        </div>

        {step===1&&<>
          <div className="fbox">
            <div className="ftitle">Delivery Address</div>
            <div className="fgrid">
              {[['First Name','John'],['Last Name','Doe'],['Phone','+91 98765 43210'],['Email','john@email.com']].map(([l,ph])=>(
                <div key={l} className="fg"><div className="flabel">{l}</div><input className="finput" placeholder={ph}/></div>
              ))}
              <div className="fg full"><div className="flabel">Address Line 1</div><input className="finput" placeholder="House No / Street Name"/></div>
              <div className="fg full"><div className="flabel">Address Line 2</div><input className="finput" placeholder="Landmark / Area (optional)"/></div>
              {[['City','Mumbai'],['PIN Code','400001']].map(([l,ph])=>(
                <div key={l} className="fg"><div className="flabel">{l}</div><input className="finput" placeholder={ph}/></div>
              ))}
              <div className="fg"><div className="flabel">State</div><select className="finput"><option>Maharashtra</option><option>Karnataka</option><option>Delhi</option><option>Tamil Nadu</option><option>Gujarat</option></select></div>
              <div className="fg"><div className="flabel">Country</div><input className="finput" value="India" readOnly style={{opacity:0.6}}/></div>
            </div>
          </div>
          <div className="co-footer">
            <button className="btn-out" onClick={()=>go('cart')}>← BACK TO CART</button>
            <button className="btn-gold" onClick={()=>setStep(2)}>CONTINUE →</button>
          </div>
        </>}

        {step===2&&<>
          <div className="fbox">
            <div className="ftitle">Payment Method</div>
            {[['card','💳','Credit / Debit Card','Visa · Mastercard · RuPay · Amex'],['upi','📱','UPI Payment','GPay · PhonePe · Paytm · BHIM'],['netbank','🏦','Net Banking','All major Indian banks'],['cod','🤌','Cash on Delivery','Pay when your order arrives']].map(([v,ic,t,s])=>(
              <div key={v} className={`popt${payMeth===v?' sel':''}`} onClick={()=>setPayMeth(v)}>
                <div className="popt-ic">{ic}</div>
                <div style={{flex:1}}><div style={{fontSize:'0.88rem',fontWeight:500,marginBottom:'0.18rem'}}>{t}</div><div style={{fontSize:'0.68rem',color:'var(--text3)'}}>{s}</div></div>
                <div className={`radio${payMeth===v?' sel':''}`}>{payMeth===v&&<div className="rdot"/>}</div>
              </div>
            ))}
            {payMeth==='card'&&<div style={{marginTop:'1.15rem'}}><div className="fgrid"><div className="fg full"><div className="flabel">Card Number</div><input className="finput" placeholder="1234  5678  9012  3456"/></div><div className="fg"><div className="flabel">Expiry</div><input className="finput" placeholder="MM / YY"/></div><div className="fg"><div className="flabel">CVV</div><input className="finput" type="password" placeholder="•••"/></div><div className="fg full"><div className="flabel">Name on Card</div><input className="finput" placeholder="John Doe"/></div></div></div>}
            {payMeth==='upi'&&<div style={{marginTop:'1rem'}}><div className="flabel">UPI ID</div><input className="finput" style={{marginTop:'0.4rem',width:'100%'}} placeholder="yourname@upi"/></div>}
          </div>
          <div className="co-footer">
            <button className="btn-out" onClick={()=>setStep(1)}>← BACK</button>
            <button className="btn-gold" onClick={()=>setStep(3)}>REVIEW ORDER →</button>
          </div>
        </>}

        {step===3&&<>
          <div className="fbox">
            <div className="ftitle">Order Review</div>
            {cart.map(item=>(
              <div key={item.id} style={{display:'flex',alignItems:'center',gap:'1.1rem',padding:'0.8rem 0',borderBottom:'1px solid var(--border)'}}>
                <img src={item.img} style={{width:58,height:58,objectFit:'cover',border:'1px solid var(--border)',flexShrink:0}} alt={item.name} onError={e=>{e.target.style.background='var(--bg3)'}}/>
                <div style={{flex:1}}><div style={{fontFamily:"'Cormorant Garamond',serif",fontWeight:600}}>{item.name}</div><div style={{fontSize:'0.68rem',color:'var(--text3)',marginTop:'0.18rem'}}>Qty: {item.qty}</div></div>
                <div style={{color:'var(--gold)',fontFamily:"'Cormorant Garamond',serif",fontWeight:600}}>{fmt(item.price*item.qty)}</div>
              </div>
            ))}
            <div style={{marginTop:'1.3rem',paddingTop:'0.9rem',borderTop:'1px solid var(--border)'}}>
              <div className="sum-row"><span className="sum-key">Subtotal</span><span>{fmt(total)}</span></div>
              <div className="sum-row"><span className="sum-key">Shipping</span><span className="sum-free">{total>=999?'Free':'₹99'}</span></div>
              <div className="sum-row"><span className="sum-key">Tax (5%)</span><span>{fmt(Math.round(total*.05))}</span></div>
              <div className="sum-total"><span className="sum-tk">Grand Total</span><span className="sum-tv">{fmt(grand)}</span></div>
            </div>
          </div>
          <div className="secure-note"><span style={{color:'var(--gold)',fontSize:'1.05rem'}}>🔒</span>Your payment is secured with 256-bit SSL encryption. We never store card details.</div>
          <div className="co-footer">
            <button className="btn-out" onClick={()=>setStep(2)}>← BACK</button>
            <button className="btn-gold" onClick={()=>{setOrdered(true);onClearCart();toast('Order placed! Thank you for shopping with AURA ✦');}}>✦ CONFIRM & PAY</button>
          </div>
        </>}
      </div>
    </div>
  );
}

// ── Wishlist ───────────────────────────────────────────────────────────────
function WishlistPage({ wishlist, go, onAddCart, onToggleWish, onOpen }) {
  const items=PRODUCTS.filter(p=>wishlist.includes(p.id));
  return(
    <div className="page-enter">
      <div style={{padding:'2.2rem 4rem 1.3rem',borderBottom:'1px solid var(--border)',background:'linear-gradient(180deg,var(--bg2),var(--bg))'}}>
        <h2 style={{fontFamily:"'Cormorant Garamond',serif",fontSize:'2.1rem',fontWeight:400,letterSpacing:'0.04em'}}>Saved Pieces</h2>
        <div className="gline" style={{margin:'0.55rem 0 0'}}/>
      </div>
      {!items.length?(
        <div style={{textAlign:'center',padding:'6rem 2rem'}}>
          <div style={{fontSize:'4.5rem',opacity:0.12,marginBottom:'1.3rem'}}>♥</div>
          <h3 style={{fontFamily:"'Cormorant Garamond',serif",fontSize:'1.5rem',fontWeight:300,marginBottom:'0.5rem'}}>Nothing saved yet</h3>
          <p style={{fontSize:'0.78rem',color:'var(--text3)',marginBottom:'2.2rem'}}>Curate your personal collection</p>
          <button className="btn-gold" onClick={()=>go('shop')}>Discover Collection</button>
        </div>
      ):(
        <div className="wish-wrap"><div className="prod-grid">{items.map(p=><ProductCard key={p.id} p={p} onOpen={onOpen} onAddCart={onAddCart} wishlist={wishlist} onToggleWish={onToggleWish}/>)}</div></div>
      )}
    </div>
  );
}

// ── Account ────────────────────────────────────────────────────────────────
function AccountPage({ go, toast }) {
  const [tab, setTab] = useState('orders');
  const orders=[
    {id:'ORD-2026-0412',name:'Rolex Submariner',date:'12 Apr 2026',status:'delivered',price:'₹8,95,000',img:PRODUCTS[0].img},
    {id:'ORD-2026-0318',name:'Tom Ford Velvet Suit',date:'18 Mar 2026',status:'delivered',price:'₹2,85,000',img:PRODUCTS[6].img},
    {id:'ORD-2026-0205',name:'Cartier Love Bracelet',date:'5 Feb 2026',status:'processing',price:'₹4,85,000',img:PRODUCTS[26].img},
  ];
  return(
    <div className="page-enter">
      <div style={{padding:'2.2rem 4rem 1.3rem',borderBottom:'1px solid var(--border)',background:'linear-gradient(180deg,var(--bg2),var(--bg))'}}>
        <h2 style={{fontFamily:"'Cormorant Garamond',serif",fontSize:'2.1rem',fontWeight:400}}>My Account</h2>
        <div className="gline" style={{margin:'0.55rem 0 0'}}/>
      </div>
      <div className="acc-grid">
        <div className="acc-sidebar">
          <div className="acc-avatar"><img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&q=80" alt="User" onError={e=>{e.target.style.display='none'}}/></div>
          <div>
            <div className="acc-name">Arjun Sharma</div>
            <div className="acc-email">arjun@email.com</div>
          </div>
          <div className="acc-nav">
            {[['orders','◈ My Orders'],['profile','◈ Profile'],['address','◈ Addresses']].map(([t,l])=>(
              <div key={t} className={`acc-lnk${tab===t?' act':''}`} onClick={()=>setTab(t)}>{l}</div>
            ))}
            <div className="acc-lnk" onClick={()=>go('wishlist')}>◈ Wishlist</div>
            <div className="acc-lnk" onClick={()=>toast('You have been signed out ✦')}>◈ Sign Out</div>
          </div>
        </div>
        <div className="acc-content">
          {tab==='orders'&&<>
            <div style={{fontFamily:"'Cormorant Garamond',serif",fontSize:'1.55rem',fontWeight:400,marginBottom:'0.3rem'}}>My Orders</div>
            <div className="gline"/>
            <div className="acc-orders">
              {orders.map(o=>(
                <div key={o.id} className="ord-card">
                  <div style={{display:'flex',alignItems:'center',gap:'1.2rem',flex:1,minWidth:0}}>
                    <img src={o.img} style={{width:68,height:68,objectFit:'cover',border:'1px solid var(--border)',flexShrink:0}} alt={o.name} onError={e=>{e.target.style.background='var(--bg3)'}}/>
                    <div style={{minWidth:0}}>
                      <div className="ord-id">{o.id}</div>
                      <div className="ord-name">{o.name}</div>
                      <div className="ord-date">{o.date} · {o.price}</div>
                    </div>
                  </div>
                  <div className={`ord-status ${o.status}`}>{o.status.toUpperCase()}</div>
                </div>
              ))}
            </div>
          </>}
          {tab==='profile'&&<>
            <div style={{fontFamily:"'Cormorant Garamond',serif",fontSize:'1.55rem',fontWeight:400,marginBottom:'0.3rem'}}>My Profile</div>
            <div className="gline"/>
            <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:'1rem',maxWidth:580}}>
              {[['First Name','Arjun'],['Last Name','Sharma'],['Email','arjun@email.com'],['Phone','+91 98765 43210']].map(([l,v])=>(
                <div key={l} className={`fg${l==='Email'?' full':''}`}><div className="flabel">{l}</div><input className="finput" defaultValue={v}/></div>
              ))}
            </div>
            <button className="btn-gold" style={{marginTop:'1.8rem',padding:'0.82rem 2rem',fontSize:'0.58rem',letterSpacing:'0.2em'}} onClick={()=>toast('Profile updated ✦')}>Save Changes</button>
          </>}
          {tab==='address'&&<>
            <div style={{fontFamily:"'Cormorant Garamond',serif",fontSize:'1.55rem',fontWeight:400,marginBottom:'0.3rem'}}>My Addresses</div>
            <div className="gline"/>
            <div style={{background:'var(--bg2)',border:'1px solid var(--border)',padding:'1.4rem',maxWidth:460}}>
              <div style={{fontSize:'0.58rem',letterSpacing:'0.18em',color:'var(--gold)',marginBottom:'0.7rem',textTransform:'uppercase'}}>Default Address</div>
              <div style={{fontSize:'0.88rem',lineHeight:1.85,color:'var(--text2)'}}>Arjun Sharma<br/>Level 25, Express Towers<br/>Nariman Point, Mumbai 400021<br/>Maharashtra, India</div>
              <button className="btn-out" style={{marginTop:'1.2rem',padding:'0.58rem 1.4rem',fontSize:'0.58rem',letterSpacing:'0.16em'}} onClick={()=>toast('Edit address ✦')}>Edit Address</button>
            </div>
          </>}
        </div>
      </div>
    </div>
  );
}

// ── Contact ────────────────────────────────────────────────────────────────
function ContactPage({ toast }) {
  const [hovered, setHovered] = useState(null);
  return(
    <div className="page-enter">
      <div style={{padding:'2.2rem 4rem 1.3rem',borderBottom:'1px solid var(--border)',background:'linear-gradient(180deg,var(--bg2),var(--bg))'}}>
        <h2 style={{fontFamily:"'Cormorant Garamond',serif",fontSize:'2.1rem',fontWeight:400}}>Concierge</h2>
        <div className="gline" style={{margin:'0.55rem 0 0'}}/>
        <p style={{fontSize:'0.8rem',color:'var(--text3)',fontWeight:300}}>Our dedicated team is at your service, 24 hours a day.</p>
      </div>
      <div className="contact-grid">
        <div>
          <div className="cbox">
            <div style={{fontFamily:"'Cormorant Garamond',serif",fontSize:'1.35rem',fontWeight:400,marginBottom:'1.4rem',letterSpacing:'0.04em'}}>Send a Message</div>
            {[['Name','text','Your full name'],['Email','email','your@email.com']].map(([l,t,ph])=>(
              <div key={l} style={{marginBottom:'0.9rem'}}><div className="flabel" style={{marginBottom:'0.4rem'}}>{l}</div><input className="finput" type={t} placeholder={ph} style={{width:'100%'}}/></div>
            ))}
            <div style={{marginBottom:'0.9rem'}}><div className="flabel" style={{marginBottom:'0.4rem'}}>Enquiry</div><select className="finput" style={{width:'100%'}}><option>Product Enquiry</option><option>Order Status</option><option>Bespoke Request</option><option>Returns</option><option>Technical Support</option></select></div>
            <div style={{marginBottom:'1.4rem'}}><div className="flabel" style={{marginBottom:'0.4rem'}}>Message</div><textarea className="finput" rows={4} placeholder="How may we assist you?" style={{resize:'vertical',width:'100%'}}/></div>
            <button className="btn-gold" style={{width:'100%',padding:'0.95rem',fontSize:'0.6rem',letterSpacing:'0.24em'}} onClick={()=>toast("Message received. We'll respond within 1 hour ✦")}>SEND MESSAGE</button>
          </div>
          <div className="cinfo">
            {[['📧','Email','concierge@aura.in'],['📞','Phone','1800-AURA-01'],['💬','WhatsApp','+91 98765 43210'],['⏰','Hours','Mon–Sun, 9am–10pm']].map(([ic,l,v])=>(
              <div key={l} className="cci">
                <div style={{fontSize:'1.4rem',marginBottom:'0.5rem'}}>{ic}</div>
                <div className="flabel" style={{marginBottom:'0.22rem'}}>{l}</div>
                <div style={{fontSize:'0.78rem',color:'var(--gold)'}}>{v}</div>
              </div>
            ))}
          </div>
        </div>
        <div>
          <div style={{fontSize:'0.58rem',letterSpacing:'0.26em',color:'var(--gold)',marginBottom:'0.9rem',textTransform:'uppercase'}}>Frequently Asked</div>
          <div style={{border:'1px solid var(--border)'}}>
            {FAQS.map((f,i)=>(
              <div key={i} className="faq-i" onMouseEnter={()=>setHovered(i)} onMouseLeave={()=>setHovered(null)}>
                <div className="faq-q"><span>{f.q}</span><span className={`faq-arrow${hovered===i?' open':''}`}>▼</span></div>
                <div className={`faq-a${hovered===i?' open':''}`}>{f.a}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

// ── Story Hero + Pages ─────────────────────────────────────────────────────
function StoryHero({ img, title, sub }) {
  return(
    <div className="story-hero">
      <img src={img} alt={title} onError={e=>{e.target.style.display='none'}}/>
      <div className="story-hero-content">
        <h1 className="story-h">{title}</h1>
        <div className="gline" style={{margin:'1rem auto'}}/>
        <p className="story-sub">{sub}</p>
      </div>
    </div>
  );
}

function OurStoryPage({ go }) {
  return(
    <div className="page-enter">
      <StoryHero img="https://images.unsplash.com/photo-1441984904996-e0b6ba687e04?w=1400&q=85" title="Our Story" sub="Founded in 2020, AURA was born from a singular obsession — the pursuit of the extraordinary."/>
      <div className="brand-section">
        <div className="brand-grid">
          <div className="brand-img"><img src="https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=700&q=85" alt="Our Story" onError={e=>{e.target.style.background='var(--bg3)'}}/></div>
          <div><h2 className="brand-h">The Beginning</h2><div className="gline"/><p className="brand-p">AURA was founded by Aanya Kapoor in 2020 with a radical idea: that luxury should not merely be expensive — it should be extraordinary. Starting from a small atelier in Mumbai, we set out to connect India's most discerning clientele with the world's finest artisans.</p><button className="btn-out" onClick={()=>go('artisans')}>Meet Our Artisans</button></div>
        </div>
        <div className="brand-grid rev">
          <div className="brand-img"><img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=700&q=85" alt="Vision" onError={e=>{e.target.style.background='var(--bg3)'}}/></div>
          <div><h2 className="brand-h">Our Philosophy</h2><div className="gline"/><p className="brand-p">Every piece in The Collection has been personally selected. We believe that true luxury lies in the details — in the weight of a watch in your hand, the drape of silk across your shoulder, the scent that lingers long after you've left the room.</p><button className="btn-out" onClick={()=>go('shop')}>Explore Collection</button></div>
        </div>
      </div>
    </div>
  );
}

function ArtisansPage() {
  const artisans=[
    ["https://images.unsplash.com/photo-1566753323558-f4e0952af115?w=400&q=80","Jean-Pierre Moreau","Swiss Watchmaker"],
    ["https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=400&q=80","Priya Krishnamurthy","Indian Jeweller"],
    ["https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=400&q=80","Marco Fontana","Italian Leathersmith"],
    ["https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400&q=80","Yuki Tanaka","Japanese Ceramicist"],
    ["https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&q=80","Arjun Mehta","Indian Textile Master"],
    ["https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=400&q=80","Isabelle Dubois","French Parfumeur"],
  ];
  return(
    <div className="page-enter">
      <StoryHero img="https://images.unsplash.com/photo-1452860606245-08befc0ff44b?w=1400&q=85" title="Our Artisans" sub="50+ master craftspeople from across the globe, united by uncompromising pursuit of perfection."/>
      <div className="sec-hd" style={{padding:'3rem 4rem 1rem'}}><h2 className="sec-h">Master Craftspeople</h2></div>
      <div className="gline" style={{margin:'0 4rem 0'}}/>
      <div className="artisan-grid">
        {artisans.map(([img,name,spec])=>(
          <div key={name} className="art-card">
            <div className="art-img"><img src={img} alt={name} onError={e=>{e.target.style.background='var(--bg3)'}}/></div>
            <div className="art-info"><div className="art-name">{name}</div><div className="art-spec">{spec}</div></div>
          </div>
        ))}
      </div>
    </div>
  );
}

function PressPage() {
  const press=[
    ["Vogue India","AURA has redefined what it means to shop for luxury in India. Every piece is a testament to extraordinary curation.","March 2026"],
    ["Forbes","The definitive destination for India's ultra-wealthy. AURA curates with a precision that rivals the finest Parisian houses.","January 2026"],
    ["Harper's Bazaar","We've seen nothing quite like AURA — a luxury e-commerce that genuinely competes with the world's best boutiques.","December 2025"],
    ["The Hindu Business Line","Founder Aanya Kapoor has built something remarkable: a luxury platform that feels personal, not transactional.","November 2025"],
    ["Business Today","AURA's growth trajectory is extraordinary. From zero to ₹500Cr GMV in just 4 years.","October 2025"],
    ["GQ India","The styling, the curation, the experience — AURA gets every detail right. This is luxury done properly.","September 2025"],
  ];
  return(
    <div className="page-enter">
      <StoryHero img="https://images.unsplash.com/photo-1504711434969-e33886168f5c?w=1400&q=85" title="Press & Media" sub="What the world's most respected voices say about AURA."/>
      <div className="sec-hd" style={{padding:'3rem 4rem 1rem'}}><h2 className="sec-h">In The Press</h2></div>
      <div className="gline" style={{margin:'0 4rem 2.2rem'}}/>
      <div className="press-grid">
        {press.map(([o,q,d])=>(
          <div key={o} className="press-card">
            <div className="press-outlet">{o}</div>
            <div className="press-q">"{q}"</div>
            <div className="press-d">{d}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

function CareersPage({ toast }) {
  const jobs=[
    ["Head of Curation","Creative","Mumbai","Full-time"],
    ["Luxury Brand Manager","Marketing","Delhi","Full-time"],
    ["Concierge Specialist","Client Services","Mumbai","Full-time"],
    ["Frontend Engineer","Technology","Remote","Full-time"],
    ["Visual Merchandiser","Creative","Mumbai","Full-time"],
    ["Data Analyst","Analytics","Bangalore","Full-time"],
  ];
  return(
    <div className="page-enter">
      <StoryHero img="https://images.unsplash.com/photo-1497366216548-37526070297c?w=1400&q=85" title="Join Aura" sub="Be part of India's most exciting luxury story. We're looking for the extraordinary."/>
      <div className="sec-hd" style={{padding:'3rem 4rem 1rem'}}><h2 className="sec-h">Open Positions</h2></div>
      <div className="gline" style={{margin:'0 4rem 2.2rem'}}/>
      <div className="careers-grid">
        {jobs.map(([t,d,l,ty])=>(
          <div key={t} className="job-card" onClick={()=>toast(`Thank you for interest in ${t}. Email careers@aura.in ✦`)}>
            <div><div className="job-dept">{d}</div><div className="job-title">{t}</div><div className="job-loc">📍 {l}</div></div>
            <div className="job-type">{ty}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ── App Root ───────────────────────────────────────────────────────────────
export default function App() {
  useCSS();
  const [page, setPage] = useState('login');
  const [productId, setProductId] = useState(null);
  const [shopCat, setShopCat] = useState('All');
  const [cart, setCart] = useState([]);
  const [wishlist, setWishlist] = useState([]);
  const [toasts, setToasts] = useState([]);

  const showToast = useCallback(msg => {
    const id=Date.now()+Math.random();
    setToasts(ts=>[...ts,{id,msg}]);
    setTimeout(()=>setToasts(ts=>ts.filter(t=>t.id!==id)),3800);
  },[]);

  const go = useCallback((pg, prodId=null, cat=null) => {
    if(prodId)setProductId(prodId);
    if(cat)setShopCat(cat);
    setPage(pg);
    window.scrollTo({top:0,behavior:'smooth'});
  },[]);

  const addCart = useCallback((id,qty=1)=>{
    const p=PRODUCTS.find(pr=>pr.id===id);
    if(!p)return;
    setCart(c=>{const ex=c.find(ci=>ci.id===id);if(ex)return c.map(ci=>ci.id===id?{...ci,qty:ci.qty+qty}:ci);return[...c,{...p,qty}];});
    showToast(`${p.name} added to your collection ✦`);
  },[showToast]);

  const removeCart = useCallback(id=>setCart(c=>c.filter(ci=>ci.id!==id)),[]);
  const updQty = useCallback((id,d)=>{
    setCart(c=>{const item=c.find(ci=>ci.id===id);if(!item)return c;if(item.qty+d<=0)return c.filter(ci=>ci.id!==id);return c.map(ci=>ci.id===id?{...ci,qty:ci.qty+d}:ci);});
  },[]);
  const toggleWish = useCallback(id=>{
    const p=PRODUCTS.find(pr=>pr.id===id);
    if(!p)return;
    setWishlist(w=>{if(w.includes(id)){showToast('Removed from wishlist');return w.filter(wi=>wi!==id);}showToast(`${p.name} saved to wishlist ♥`);return[...w,id];});
  },[showToast]);

  const openProd = useCallback(id=>go('product',id),[go]);
  const common={go,wishlist,onAddCart:addCart,onToggleWish:toggleWish,onOpen:openProd,toast:showToast};

  return(
    <>
      <BgCanvas/>
      <ToastArea toasts={toasts}/>
      {page!=='login'&&<Navbar page={page} go={go} cart={cart} wishlist={wishlist} toast={showToast}/>}
      <main>
        {page==='login'    &&<LoginPage go={go} toast={showToast}/>}
        {page==='home'     &&<HomePage {...common} cart={cart}/>}
        {page==='shop'     &&<ShopPage {...common} initCat={shopCat} key={`shop-${shopCat}`}/>}
        {page==='product'  &&<ProductPage {...common} productId={productId} key={`prod-${productId}`}/>}
        {page==='cart'     &&<CartPage cart={cart} go={go} onRemove={removeCart} onUpdQty={updQty} toast={showToast}/>}
        {page==='checkout' &&<CheckoutPage cart={cart} go={go} onClearCart={()=>setCart([])} toast={showToast}/>}
        {page==='wishlist' &&<WishlistPage {...common}/>}
        {page==='account'  &&<AccountPage go={go} toast={showToast}/>}
        {page==='contact'  &&<ContactPage toast={showToast}/>}
        {page==='ourstory' &&<OurStoryPage go={go}/>}
        {page==='artisans' &&<ArtisansPage/>}
        {page==='press'    &&<PressPage/>}
        {page==='careers'  &&<CareersPage toast={showToast}/>}
      </main>
    </>
  );
}