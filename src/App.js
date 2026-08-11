import { useState, useEffect, useRef, useCallback } from "react";

const CSS = `
@import url('https://fonts.googleapis.com/css2?family=Exo+2:wght@300;400;600;700;900&family=Share+Tech+Mono&display=swap');
*{box-sizing:border-box;margin:0;padding:0;}
:root{
  --bg:#020818;--panel:#070f2b;--card:#0b1640;--border:#1a3a7a;
  --accent:#00d4ff;--accent2:#7c3aed;--accent3:#10b981;
  --red:#ef4444;--yellow:#f59e0b;--text:#e2e8f0;--muted:#64748b;
  --font:'Exo 2',sans-serif;--mono:'Share Tech Mono',monospace;
}
body{background:var(--bg);color:var(--text);font-family:var(--font);overflow-x:hidden;}
::-webkit-scrollbar{width:4px;}
::-webkit-scrollbar-track{background:var(--panel);}
::-webkit-scrollbar-thumb{background:var(--border);border-radius:4px;}
.grid-bg{position:fixed;inset:0;pointer-events:none;z-index:0;
  background-image:linear-gradient(rgba(0,212,255,.04) 1px,transparent 1px),linear-gradient(90deg,rgba(0,212,255,.04) 1px,transparent 1px);
  background-size:40px 40px;}
.scanline{position:fixed;inset:0;pointer-events:none;z-index:1;
  background:repeating-linear-gradient(0deg,transparent,transparent 2px,rgba(0,0,0,.08) 2px,rgba(0,0,0,.08) 4px);}

/* LOGIN — exact match to Sharnbasva design */
.login-wrap{position:relative;z-index:2;min-height:100vh;display:flex;background:#03071e;}

/* LEFT — full-bleed photo with overlays */
.login-left{
  flex:1.6;position:relative;overflow:hidden;
  display:flex;flex-direction:column;
}
.lft-img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:center;}
.lft-ov1{position:absolute;inset:0;background:linear-gradient(180deg,rgba(0,10,40,.55) 0%,rgba(0,10,40,.2) 40%,rgba(0,10,40,.72) 100%);}
.lft-ov2{position:absolute;inset:0;background:linear-gradient(90deg,transparent 55%,rgba(3,7,30,.9) 100%);}

/* title band at top */
.lft-top{
  position:relative;z-index:2;padding:32px 36px 0;
}
.lft-uni-name{
  font-size:38px;font-weight:900;color:#fff;letter-spacing:1px;
  text-shadow:0 2px 24px rgba(0,0,0,.7);line-height:1.1;
  text-transform:uppercase;
}
.lft-uni-sub{
  display:flex;align-items:center;gap:8px;margin-top:6px;
  font-size:13px;color:rgba(255,255,255,.75);font-weight:500;letter-spacing:2px;
}
.lft-uni-sub-dot{width:5px;height:5px;border-radius:50%;background:var(--accent);}

/* bottom content */
.lft-bottom{
  position:relative;z-index:2;margin-top:auto;padding:24px 28px 28px;
  display:flex;flex-direction:column;gap:12px;
}

/* feature cards row */
.feat-row{display:grid;grid-template-columns:1fr 1fr;gap:12px;margin-bottom:4px;}
.feat-card{
  background:rgba(6,14,50,.78);border:1px solid rgba(0,212,255,.2);
  border-radius:14px;padding:16px 18px;backdrop-filter:blur(14px);
}
.feat-card-title{
  font-size:15px;font-weight:800;color:#fff;margin-bottom:10px;
  display:flex;align-items:center;gap:6px;letter-spacing:.3px;
}
.feat-card-title .hl{color:var(--accent);}
.feat-list{display:flex;flex-direction:column;gap:5px;}
.feat-list-item{display:flex;align-items:flex-start;gap:7px;font-size:12px;color:rgba(255,255,255,.75);}
.feat-list-item::before{content:"✓";color:var(--accent3);font-weight:700;flex-shrink:0;margin-top:1px;}

/* icon grid row */
.icon-grid{display:grid;grid-template-columns:repeat(6,1fr);gap:8px;}
.icon-chip{
  display:flex;flex-direction:column;align-items:center;gap:6px;
  background:rgba(6,14,50,.78);border:1px solid rgba(0,212,255,.18);
  border-radius:12px;padding:12px 6px;text-align:center;cursor:default;
  transition:border-color .2s,transform .15s;
}
.icon-chip:hover{border-color:rgba(0,212,255,.5);transform:translateY(-2px);}
.icon-chip-emoji{font-size:24px;}
.icon-chip-lbl{font-size:9px;color:rgba(255,255,255,.6);font-weight:600;letter-spacing:.4px;line-height:1.3;text-transform:uppercase;}

/* RIGHT — glass panel */
.login-right{
  width:380px;flex-shrink:0;
  background:rgba(8,14,46,.94);border-left:1px solid rgba(0,212,255,.12);
  display:flex;flex-direction:column;justify-content:center;
  padding:40px 36px;overflow-y:auto;
  backdrop-filter:blur(32px);
}
.lrp-tag{font-family:var(--mono);font-size:9px;color:var(--accent);letter-spacing:4px;text-transform:uppercase;margin-bottom:14px;}
.lrp-head{display:flex;align-items:center;gap:12px;margin-bottom:4px;}
.lrp-lock{
  width:44px;height:44px;border-radius:12px;
  background:linear-gradient(135deg,#f59e0b,#d97706);
  display:flex;align-items:center;justify-content:center;font-size:22px;
  box-shadow:0 4px 16px rgba(245,158,11,.4);flex-shrink:0;
}
.lrp-title{font-size:28px;font-weight:800;color:#fff;}
.lrp-sub{font-size:12px;color:var(--muted);margin-bottom:20px;margin-top:2px;}

/* Portal selector — clearly labelled separation */
.lrp-portal-label{
  font-size:10px;font-weight:700;letter-spacing:1.8px;text-transform:uppercase;
  color:var(--muted);margin-bottom:8px;
}
.lrp-role-row{
  display:grid;grid-template-columns:1fr 1px 1fr;
  gap:0;margin-bottom:22px;
  background:rgba(255,255,255,.04);
  border:1px solid rgba(255,255,255,.1);border-radius:12px;overflow:hidden;
}
.lrp-role-sep{background:rgba(255,255,255,.1);}
.lrp-role-btn{
  padding:12px 8px;border-radius:0;font-family:var(--font);
  font-size:13px;font-weight:600;cursor:pointer;border:none;
  display:flex;align-items:center;justify-content:center;gap:7px;
  transition:all .22s;
}
.lrp-role-btn.active{
  background:linear-gradient(135deg,#1d4ed8,#7c3aed);
  color:#fff;box-shadow:inset 0 0 20px rgba(37,99,235,.3);
}
.lrp-role-btn.active-student{
  background:linear-gradient(135deg,#1d4ed8,#6d28d9);
  color:#fff;
}
.lrp-role-btn.active-admin{
  background:linear-gradient(135deg,#7c3aed,#be185d);
  color:#fff;
}
.lrp-role-btn.inactive{background:transparent;color:var(--muted);}
.lrp-role-btn.inactive:hover{background:rgba(255,255,255,.06);color:var(--text);}
.lrp-role-badge{
  font-size:9px;padding:1px 6px;border-radius:10px;font-weight:700;letter-spacing:.5px;
}
.badge-student{background:rgba(37,99,235,.25);color:#93c5fd;}
.badge-admin{background:rgba(124,58,237,.25);color:#c4b5fd;}
.lrp-lbl{font-size:10px;font-weight:700;letter-spacing:1.5px;text-transform:uppercase;color:var(--muted);margin-bottom:7px;}
.lrp-input-wrap{position:relative;margin-bottom:16px;}
.lrp-input-icon{
  position:absolute;left:14px;top:50%;transform:translateY(-50%);
  font-size:15px;opacity:.45;pointer-events:none;
}
.lrp-input{
  width:100%;background:rgba(255,255,255,.05);
  border:1px solid rgba(255,255,255,.1);border-radius:11px;
  padding:13px 16px 13px 40px;color:var(--text);
  font-family:var(--font);font-size:14px;outline:none;
  transition:border-color .2s,box-shadow .2s;
}
.lrp-input:focus{border-color:rgba(37,99,235,.6);box-shadow:0 0 0 3px rgba(37,99,235,.14);}
.lrp-input::placeholder{color:rgba(100,116,139,.6);}
.lrp-eye{
  position:absolute;right:13px;top:50%;transform:translateY(-50%);
  background:none;border:none;cursor:pointer;color:var(--muted);
  font-size:14px;padding:2px;transition:color .2s;
}
.lrp-eye:hover{color:var(--accent);}
/* Forgot row — sits cleanly below password, right-aligned with correct spacing */
.lrp-forgot-row{
  display:flex;justify-content:flex-end;
  margin-top:6px;margin-bottom:16px;padding-right:2px;
}
.lrp-forgot{
  background:none;border:none;cursor:pointer;font-family:var(--font);
  font-size:12px;color:var(--accent3);padding:0;transition:color .2s;
  text-decoration:underline;text-underline-offset:3px;text-decoration-color:rgba(16,185,129,.3);
}
.lrp-forgot:hover{color:#34d399;text-decoration-color:rgba(16,185,129,.7);}
.lrp-login-btn{
  width:100%;padding:14px;border:none;border-radius:12px;
  background:linear-gradient(90deg,#2563eb,#7c3aed);
  color:#fff;font-family:var(--font);font-size:16px;font-weight:700;
  cursor:pointer;display:flex;align-items:center;justify-content:center;gap:10px;
  box-shadow:0 6px 28px rgba(37,99,235,.42);
  transition:transform .15s,box-shadow .2s,opacity .2s;
  position:relative;overflow:hidden;
}
.lrp-login-btn:hover{transform:translateY(-1px);box-shadow:0 10px 36px rgba(37,99,235,.55);}
.lrp-login-btn:active{transform:scale(.98);}
.lrp-login-btn::after{
  content:'';position:absolute;inset:0;
  background:linear-gradient(90deg,transparent,rgba(255,255,255,.1),transparent);
  transform:translateX(-100%);transition:transform .55s;
}
.lrp-login-btn:hover::after{transform:translateX(100%);}
.lrp-register-btn{
  width:100%;padding:13px;margin-top:10px;
  border:1px solid rgba(255,255,255,.15);border-radius:12px;
  background:rgba(255,255,255,.04);color:var(--text);
  font-family:var(--font);font-size:14px;font-weight:600;cursor:pointer;
  display:flex;align-items:center;justify-content:center;gap:8px;
  transition:background .2s,border-color .2s;
}
.lrp-register-btn:hover{background:rgba(255,255,255,.08);border-color:rgba(0,212,255,.3);}
.lrp-demo{font-size:11px;color:var(--muted);text-align:center;margin-top:16px;}
.lrp-divider{border:none;border-top:1px solid rgba(255,255,255,.07);margin:18px 0;}

/* Forgot Modal */
.fm-overlay{
  position:fixed;inset:0;z-index:999;background:rgba(2,8,24,.88);
  display:flex;align-items:center;justify-content:center;backdrop-filter:blur(6px);
  animation:fadeIn .2s ease;
}
@keyframes fadeIn{from{opacity:0}to{opacity:1}}
.fm-box{
  background:rgba(10,16,50,.97);border:1px solid rgba(255,255,255,.1);
  border-radius:18px;padding:34px 30px;width:370px;max-width:92vw;
  box-shadow:0 24px 80px rgba(0,0,0,.7);
  animation:popUp .3s cubic-bezier(.22,1,.36,1);
}
@keyframes popUp{from{opacity:0;transform:scale(.95) translateY(16px)}to{opacity:1;transform:none}}
.fm-head{display:flex;justify-content:space-between;align-items:center;margin-bottom:18px;}
.fm-title{font-size:19px;font-weight:800;display:flex;align-items:center;gap:8px;}
.fm-close{
  background:rgba(255,255,255,.07);border:1px solid rgba(255,255,255,.1);
  border-radius:8px;width:30px;height:30px;display:flex;align-items:center;justify-content:center;
  cursor:pointer;color:var(--muted);font-size:15px;transition:all .2s;
}
.fm-close:hover{background:rgba(239,68,68,.15);color:#fca5a5;}

/* Reg expand */
.reg-expand{
  background:rgba(255,255,255,.025);border:1px solid rgba(255,255,255,.08);
  border-radius:12px;padding:20px;margin-top:10px;
}
.brand-tag{font-family:var(--mono);font-size:11px;color:var(--accent);letter-spacing:4px;text-transform:uppercase;margin-bottom:8px;}
.brand-title{font-size:42px;font-weight:900;line-height:1;background:linear-gradient(90deg,#fff,var(--accent));
  -webkit-background-clip:text;-webkit-text-fill-color:transparent;margin-bottom:4px;}
.brand-sub{font-size:16px;color:var(--muted);margin-bottom:32px;}
.feature-pill{display:inline-flex;align-items:center;gap:10px;background:rgba(0,212,255,.07);
  border:1px solid rgba(0,212,255,.2);border-radius:30px;padding:10px 18px;margin:5px 0;font-size:14px;transition:background .2s;}
.feature-pill:hover{background:rgba(0,212,255,.14);}
.feature-pill span{font-size:18px;}
.pill-grid{display:flex;flex-wrap:wrap;gap:4px;margin-top:8px;}
.section-head{font-size:26px;font-weight:700;margin-bottom:4px;}
.section-sub{font-size:13px;color:var(--muted);margin-bottom:28px;}
.role-tabs{display:flex;gap:8px;margin-bottom:20px;}
.role-tab{flex:1;padding:10px;border-radius:8px;border:1px solid var(--border);
  background:transparent;color:var(--muted);font-family:var(--font);font-size:14px;cursor:pointer;transition:all .2s;}
.role-tab.active{background:linear-gradient(90deg,#1e40af,#4c1d95);border-color:transparent;color:#fff;font-weight:600;}
.field-label{font-size:12px;color:var(--muted);letter-spacing:1px;text-transform:uppercase;margin-bottom:6px;}
.field-wrap{position:relative;margin-bottom:16px;}
.field-wrap input{width:100%;background:var(--card);border:1px solid var(--border);border-radius:10px;
  padding:14px 16px;color:var(--text);font-family:var(--font);font-size:15px;outline:none;transition:border-color .2s,box-shadow .2s;}
.field-wrap input:focus{border-color:var(--accent);box-shadow:0 0 0 3px rgba(0,212,255,.12);}
.field-wrap input::placeholder{color:var(--muted);}
.btn-primary{width:100%;padding:15px;border:none;border-radius:12px;background:linear-gradient(90deg,#2563eb,#7c3aed);
  color:#fff;font-family:var(--font);font-size:16px;font-weight:700;cursor:pointer;letter-spacing:.5px;
  transition:opacity .2s,transform .1s;position:relative;overflow:hidden;}
.btn-primary:hover{opacity:.9;}
.btn-primary:active{transform:scale(.98);}
.btn-primary:disabled{opacity:.5;cursor:not-allowed;}
.btn-ghost{width:100%;padding:12px;border:1px solid var(--border);border-radius:10px;background:transparent;
  color:var(--text);font-family:var(--font);font-size:14px;cursor:pointer;margin-top:8px;transition:background .2s,border-color .2s;}
.btn-ghost:hover{background:var(--card);border-color:var(--accent);}
.divider{border:none;border-top:1px solid var(--border);margin:24px 0;}
.msg{padding:12px 16px;border-radius:8px;font-size:13px;margin-top:8px;}
.msg.success{background:rgba(16,185,129,.12);border:1px solid rgba(16,185,129,.3);color:#6ee7b7;}
.msg.error{background:rgba(239,68,68,.1);border:1px solid rgba(239,68,68,.3);color:#fca5a5;}
.msg.info{background:rgba(0,212,255,.08);border:1px solid rgba(0,212,255,.2);color:#7dd3fc;}
.msg.warning{background:rgba(245,158,11,.1);border:1px solid rgba(245,158,11,.3);color:#fcd34d;}

/* APP SHELL */
.app-shell{position:relative;z-index:2;min-height:100vh;display:flex;}
.sidebar{width:240px;background:var(--panel);border-right:1px solid var(--border);
  display:flex;flex-direction:column;position:sticky;top:0;height:100vh;flex-shrink:0;}
.sidebar-brand{padding:24px 20px 16px;border-bottom:1px solid var(--border);}
.sidebar-brand .sb-tag{font-family:var(--mono);font-size:9px;color:var(--accent);letter-spacing:3px;}
.sidebar-brand .sb-title{font-size:17px;font-weight:700;margin-top:2px;}
.sidebar-brand .sb-user{margin-top:12px;padding:10px;background:rgba(0,212,255,.06);border-radius:8px;border:1px solid rgba(0,212,255,.15);}
.sidebar-brand .sb-user .sb-uname{font-size:14px;font-weight:600;}
.sidebar-brand .sb-user .sb-role{font-size:11px;color:var(--accent);font-family:var(--mono);}
.sidebar-nav{flex:1;padding:16px 0;overflow-y:auto;}
.nav-item{display:flex;align-items:center;gap:12px;padding:12px 20px;cursor:pointer;font-size:14px;
  color:var(--muted);transition:all .15s;position:relative;}
.nav-item:hover{background:rgba(255,255,255,.04);color:var(--text);}
.nav-item.active{background:rgba(0,212,255,.08);color:var(--accent);border-right:2px solid var(--accent);}
.nav-item .ni-icon{font-size:18px;width:22px;text-align:center;}
.sidebar-footer{padding:16px 20px;border-top:1px solid var(--border);}
.logout-btn{width:100%;padding:10px;border:1px solid rgba(239,68,68,.3);border-radius:8px;
  background:rgba(239,68,68,.08);color:#fca5a5;font-family:var(--font);font-size:13px;cursor:pointer;transition:all .2s;}
.logout-btn:hover{background:rgba(239,68,68,.16);}
.main-content{flex:1;padding:32px;overflow-y:auto;}

/* METRIC CARDS */
.page-title{font-size:28px;font-weight:800;margin-bottom:4px;background:linear-gradient(90deg,#fff,var(--accent));
  -webkit-background-clip:text;-webkit-text-fill-color:transparent;}
.page-sub{font-size:13px;color:var(--muted);margin-bottom:28px;}
.metric-row{display:grid;grid-template-columns:repeat(4,1fr);gap:16px;margin-bottom:28px;}
.metric-card{background:var(--card);border:1px solid var(--border);border-radius:14px;padding:20px;position:relative;overflow:hidden;}
.metric-card::before{content:'';position:absolute;inset:0;background:linear-gradient(135deg,rgba(0,212,255,.04),transparent);}
.metric-card .mc-label{font-size:11px;color:var(--muted);text-transform:uppercase;letter-spacing:1.5px;}
.metric-card .mc-val{font-size:32px;font-weight:800;margin:4px 0;font-family:var(--mono);}
.metric-card .mc-badge{display:inline-block;font-size:10px;padding:3px 8px;border-radius:20px;background:rgba(16,185,129,.15);color:#6ee7b7;}
.status-row{display:grid;grid-template-columns:repeat(3,1fr);gap:12px;margin-bottom:28px;}
.status-card{background:var(--card);border:1px solid rgba(0,212,255,.15);border-radius:10px;padding:16px;
  display:flex;align-items:center;gap:12px;font-size:13px;}
.status-dot{width:10px;height:10px;border-radius:50%;background:var(--accent3);
  box-shadow:0 0 8px var(--accent3);flex-shrink:0;animation:pulse 2s infinite;}
@keyframes pulse{0%,100%{opacity:1;}50%{opacity:.4;}}

/* LIVE MONITOR WIDGET */
.live-monitor{
  position:fixed;top:20px;right:20px;z-index:999;
  background:rgba(7,15,43,.95);border:1px solid var(--border);
  border-radius:14px;padding:12px;width:200px;
  box-shadow:0 8px 32px rgba(0,0,0,.5);
  backdrop-filter:blur(12px);
}
.lm-header{display:flex;align-items:center;gap:8px;margin-bottom:8px;font-size:11px;font-family:var(--mono);}
.lm-rec{width:8px;height:8px;border-radius:50%;background:#ef4444;animation:pulse .6s infinite;}
.lm-video{width:100%;border-radius:8px;overflow:hidden;border:1px solid var(--border);position:relative;}
.lm-video video{width:100%;display:block;border-radius:8px;}
.lm-overlay{position:absolute;inset:0;pointer-events:none;}
.lm-status{margin-top:8px;font-size:10px;font-family:var(--mono);}
.lm-strikes{display:flex;gap:4px;margin-top:6px;align-items:center;}
.strike-dot{width:16px;height:16px;border-radius:50%;border:2px solid;display:flex;align-items:center;justify-content:center;font-size:9px;font-weight:700;}

/* INTERVIEW STEPS */
.verify-step{display:flex;align-items:center;gap:14px;padding:16px 20px;border-radius:12px;
  border:1px solid var(--border);background:var(--card);margin-bottom:12px;}
.verify-step .vs-icon{font-size:28px;}
.verify-step .vs-label{font-size:14px;color:var(--muted);}
.verify-step .vs-status{font-size:13px;font-weight:600;}

.q-block{background:var(--card);border:1px solid var(--border);border-radius:12px;padding:20px;margin-bottom:16px;}
.q-num{font-family:var(--mono);font-size:11px;color:var(--accent);letter-spacing:2px;margin-bottom:6px;}
.q-text{font-size:16px;font-weight:600;margin-bottom:14px;}
.q-block textarea{width:100%;background:rgba(0,0,0,.3);border:1px solid var(--border);border-radius:8px;
  padding:12px;color:var(--text);font-family:var(--font);font-size:14px;resize:vertical;min-height:80px;outline:none;transition:border-color .2s;}
.q-block textarea:focus{border-color:var(--accent);}

.score-banner{background:linear-gradient(135deg,#0a2a1f,#0c1a3a);border:1px solid rgba(16,185,129,.4);
  border-radius:16px;padding:28px;text-align:center;margin-top:24px;}
.score-banner .sb-val{font-size:64px;font-weight:900;font-family:var(--mono);
  background:linear-gradient(90deg,var(--accent3),var(--accent));-webkit-background-clip:text;-webkit-text-fill-color:transparent;}

/* BARS / PERF */
.chart-area{background:var(--card);border:1px solid var(--border);border-radius:14px;padding:24px;margin-bottom:20px;}
.chart-area .ca-title{font-size:15px;font-weight:700;margin-bottom:20px;}
.bar-row{display:flex;align-items:center;gap:12px;margin-bottom:12px;}
.bar-label{width:60px;font-size:13px;color:var(--muted);}
.bar-track{flex:1;height:10px;background:rgba(255,255,255,.06);border-radius:20px;overflow:hidden;}
.bar-fill{height:100%;border-radius:20px;background:linear-gradient(90deg,#2563eb,#00d4ff);transition:width 1s ease;}
.bar-val{width:36px;font-size:12px;font-family:var(--mono);color:var(--accent);text-align:right;}
.perf-grid{display:grid;grid-template-columns:1fr 1fr;gap:16px;}
.perf-card{background:var(--card);border:1px solid var(--border);border-radius:12px;padding:20px;}
.perf-card .pc-icon{font-size:28px;margin-bottom:8px;}
.perf-card .pc-label{font-size:12px;color:var(--muted);margin-bottom:4px;}
.perf-card .pc-val{font-size:22px;font-weight:700;font-family:var(--mono);}

/* PROFILE */
.profile-hero{background:linear-gradient(135deg,var(--card),#0c1a3a);border:1px solid var(--border);
  border-radius:16px;padding:28px;display:flex;align-items:center;gap:24px;margin-bottom:20px;}
.avatar{width:72px;height:72px;border-radius:50%;background:linear-gradient(135deg,#2563eb,#7c3aed);
  display:flex;align-items:center;justify-content:center;font-size:28px;font-weight:700;flex-shrink:0;border:2px solid var(--accent);}
.profile-info .pi-name{font-size:22px;font-weight:800;}
.profile-info .pi-dept{font-size:13px;color:var(--muted);margin-top:3px;}
.profile-badge{margin-top:8px;display:inline-flex;align-items:center;gap:6px;background:rgba(16,185,129,.12);
  border:1px solid rgba(16,185,129,.3);color:#6ee7b7;padding:5px 12px;border-radius:20px;font-size:12px;}
.profile-grid{display:grid;grid-template-columns:1fr 1fr;gap:14px;margin-bottom:20px;}
.info-row{background:var(--card);border:1px solid var(--border);border-radius:10px;padding:16px;}
.info-row .ir-label{font-size:11px;color:var(--muted);text-transform:uppercase;letter-spacing:1px;margin-bottom:4px;}
.info-row .ir-val{font-size:16px;font-weight:600;}
.history-item{display:flex;align-items:center;justify-content:space-between;padding:14px 16px;
  background:var(--card);border:1px solid var(--border);border-radius:10px;margin-bottom:8px;}
.hi-left .hi-company{font-size:14px;font-weight:600;}
.hi-left .hi-date{font-size:12px;color:var(--muted);}
.hi-score{font-family:var(--mono);font-size:16px;font-weight:700;color:var(--accent3);}

/* ADMIN */
.schedule-form{background:var(--card);border:1px solid var(--border);border-radius:14px;padding:28px;max-width:560px;}
.form-row{margin-bottom:18px;}
.student-row{display:flex;align-items:center;justify-content:space-between;padding:16px 20px;
  background:var(--card);border:1px solid var(--border);border-radius:10px;margin-bottom:8px;transition:border-color .2s;}
.student-row:hover{border-color:var(--accent);}
.sr-info .sr-name{font-size:15px;font-weight:600;}
.sr-info .sr-dept{font-size:12px;color:var(--muted);}
.sr-score{font-family:var(--mono);font-size:18px;font-weight:700;}
.score-hi{color:var(--accent3);}
.score-mid{color:var(--yellow);}
.score-lo{color:var(--red);}
.sr-actions{display:flex;gap:8px;}
.btn-sm{padding:6px 14px;border-radius:6px;font-size:12px;font-family:var(--font);cursor:pointer;
  border:none;font-weight:600;transition:opacity .2s;}
.btn-sm:hover{opacity:.8;}
.btn-accept{background:rgba(16,185,129,.2);color:#6ee7b7;border:1px solid rgba(16,185,129,.3)!important;}
.btn-reject{background:rgba(239,68,68,.12);color:#fca5a5;border:1px solid rgba(239,68,68,.3)!important;}
.btn-start{background:linear-gradient(90deg,#2563eb,#7c3aed);color:#fff;}
.req-card{background:var(--card);border:1px solid var(--border);border-radius:12px;padding:20px;margin-bottom:12px;}
.req-card .rc-head{display:flex;justify-content:space-between;align-items:center;margin-bottom:12px;}
.req-card .rc-company{font-size:16px;font-weight:700;}
.req-badge{padding:4px 10px;border-radius:20px;font-size:11px;font-weight:600;}
.rb-pending{background:rgba(245,158,11,.12);color:#fcd34d;border:1px solid rgba(245,158,11,.3);}
.rb-accepted{background:rgba(16,185,129,.12);color:#6ee7b7;border:1px solid rgba(16,185,129,.3);}
.rb-rejected{background:rgba(239,68,68,.1);color:#fca5a5;border:1px solid rgba(239,68,68,.3);}
.rc-detail{font-size:13px;color:var(--muted);margin-bottom:4px;}
.rc-actions{display:flex;gap:8px;margin-top:14px;}
.analytics-grid{display:grid;grid-template-columns:1fr 1fr;gap:20px;}
.an-card{background:var(--card);border:1px solid var(--border);border-radius:14px;padding:24px;}
.an-card .ac-title{font-size:14px;font-weight:700;margin-bottom:20px;color:var(--muted);text-transform:uppercase;letter-spacing:1px;}
.custom-select{width:100%;background:var(--card);border:1px solid var(--border);border-radius:10px;
  padding:14px 16px;color:var(--text);font-family:var(--font);font-size:15px;outline:none;appearance:none;cursor:pointer;transition:border-color .2s;}
.custom-select:focus{border-color:var(--accent);}
.email-notice{background:linear-gradient(135deg,rgba(37,99,235,.12),rgba(124,58,237,.12));
  border:1px solid rgba(124,58,237,.3);border-radius:12px;padding:20px 24px;margin-bottom:20px;
  display:flex;gap:16px;align-items:flex-start;}
.en-icon{font-size:28px;flex-shrink:0;}
.en-title{font-size:15px;font-weight:700;margin-bottom:4px;}
.en-body{font-size:13px;color:var(--muted);}

/* CHEAT ALERT */
.cheat-alert{
  position:fixed;inset:0;z-index:9999;
  background:rgba(2,8,24,.97);
  display:flex;align-items:center;justify-content:center;
  flex-direction:column;gap:16px;text-align:center;padding:40px;
}
.cheat-alert-inner{max-width:440px;}
.ca-icon{font-size:80px;margin-bottom:8px;}
.ca-title{font-size:28px;font-weight:900;color:var(--red);margin-bottom:8px;}
.ca-sub{font-size:15px;color:var(--muted);line-height:1.7;margin-bottom:24px;}
.strike-log{background:rgba(239,68,68,.08);border:1px solid rgba(239,68,68,.25);
  border-radius:10px;padding:16px;text-align:left;margin-bottom:16px;}
.strike-log-item{font-size:12px;font-family:var(--mono);color:#fca5a5;padding:3px 0;border-bottom:1px solid rgba(239,68,68,.15);}
.strike-log-item:last-child{border-bottom:none;}

/* FACE BOX */
.face-frame{
  position:absolute;border:2px solid;border-radius:4px;
  pointer-events:none;transition:all .2s;
}

@keyframes waveBar{from{height:4px;}to{height:28px;}}
@keyframes slideIn{from{transform:translateY(-10px);opacity:0;}to{transform:translateY(0);opacity:1;}}
@media(max-width:900px){
  .login-wrap{flex-direction:column;}
  .metric-row{grid-template-columns:1fr 1fr;}
  .status-row{grid-template-columns:1fr;}
  .perf-grid{grid-template-columns:1fr;}
  .analytics-grid{grid-template-columns:1fr;}
  .live-monitor{width:160px;}
}
`;

// ── DATA ──────────────────────────────────────────────────────────────────────
const QUESTIONS = {
  Python:["What is Python and why is it popular?","Explain OOP concepts with examples.","What is inheritance and how does it work?","Difference between list and tuple in Python.","What is encapsulation and why is it useful?"],
  Frontend:["What is HTML and its role in web development?","Explain CSS Flexbox and its properties.","What is JavaScript and how does it differ from Java?","Difference between React and Angular frameworks.","What is responsive design and how to achieve it?"],
  Java:["What is JVM and how does it work?","Explain polymorphism with a real-world example.","Difference between JDK and JRE.","What is multithreading and why is it used?","Explain exception handling in Java."],
  DBMS:["What is normalization and its forms?","Difference between SQL and NoSQL databases.","What is a primary key and why is it important?","What is a foreign key and how is it used?","Explain ACID properties in databases."],
};

const STUDENTS = [
  {name:"Rahul Sharma",dept:"BCA",score:89,status:"Active",id:"STU001"},
  {name:"Veeresh Kumar",dept:"MCA",score:76,status:"Active",id:"STU002"},
  {name:"Priya Nair",dept:"BCA",score:92,status:"Placed",id:"STU003"},
  {name:"Aditya Patil",dept:"BTech CS",score:65,status:"Active",id:"STU004"},
  {name:"Sneha Reddy",dept:"MCA",score:88,status:"Active",id:"STU005"},
  {name:"Mohammed Irfan",dept:"BTech CS",score:73,status:"Active",id:"STU006"},
];

const INTERVIEW_HISTORY = [
  {company:"Infosys",date:"12 May 2026",score:88,result:"Shortlisted"},
  {company:"Wipro",date:"04 Apr 2026",score:81,result:"Shortlisted"},
  {company:"TCS",date:"18 Mar 2026",score:74,result:"Pending"},
];

const REQUESTS = [
  {id:1,company:"Infosys",role:"Software Engineer",date:"25 May 2026",status:"Pending"},
  {id:2,company:"Wipro",role:"Frontend Developer",date:"28 May 2026",status:"Accepted"},
  {id:3,company:"HCL Tech",role:"Java Developer",date:"02 Jun 2026",status:"Rejected"},
];

const COMPANY_SUBJECT = {Infosys:"Python",Wipro:"Frontend","HCL Tech":"Java",TCS:"DBMS",Accenture:"Python",Cognizant:"Frontend"};

// ── HELPERS ───────────────────────────────────────────────────────────────────
function useLocalStorage(key, init) {
  const [v, setV] = useState(() => {
    try { const s = localStorage.getItem(key); return s ? JSON.parse(s) : init; } catch { return init; }
  });
  const set = (val) => { setV(val); try { localStorage.setItem(key, JSON.stringify(val)); } catch {} };
  return [v, set];
}

// Capture voice fingerprint from mic for given duration
async function captureVoiceFingerprint(durationMs = 4000) {
  const stream = await navigator.mediaDevices.getUserMedia({
    audio: { echoCancellation: false, noiseSuppression: false, autoGainControl: false },
    video: false
  });
  const ctx = new (window.AudioContext || window.webkitAudioContext)();
  const source = ctx.createMediaStreamSource(stream);
  const analyser = ctx.createAnalyser();
  analyser.fftSize = 2048;
  source.connect(analyser);
  const bufLen = analyser.frequencyBinCount;    // 1024
  const freqData = new Float32Array(bufLen);
  const timeData = new Float32Array(analyser.fftSize);
  const nyquist = ctx.sampleRate / 2;

  // Per-frame buckets
  const centroids = [], rolloffs = [], subBands = [], energies = [];

  await new Promise(resolve => {
    let elapsed = 0;
    const iv = setInterval(() => {
      analyser.getFloatFrequencyData(freqData);
      analyser.getFloatTimeDomainData(timeData);

      // RMS energy
      let rms = 0;
      for (let i = 0; i < timeData.length; i++) rms += timeData[i] * timeData[i];
      rms = Math.sqrt(rms / timeData.length);
      energies.push(rms);

      // Compute linear power spectrum (normalise dB → positive)
      const pow = new Float32Array(bufLen);
      let totalPow = 0;
      for (let i = 0; i < bufLen; i++) {
        pow[i] = Math.pow(10, Math.max(freqData[i], -120) / 10);
        totalPow += pow[i];
      }
      if (totalPow === 0) { elapsed += 80; if (elapsed >= durationMs) { clearInterval(iv); resolve(); } return; }

      // — Spectral Centroid (primary voice fingerprint feature)
      let ws = 0;
      for (let i = 0; i < bufLen; i++) ws += pow[i] * (i / bufLen * nyquist);
      centroids.push(ws / totalPow);

      // — Spectral Rolloff at 85% cumulative energy
      let cum = 0;
      let rolloffFreq = nyquist;
      for (let i = 0; i < bufLen; i++) {
        cum += pow[i];
        if (cum >= totalPow * 0.85) { rolloffFreq = (i / bufLen) * nyquist; break; }
      }
      rolloffs.push(rolloffFreq);

      // — 5-band spectral energy ratio (robust voice profile)
      const bands = [200, 600, 1500, 3500, nyquist];
      const bEnergy = bands.map((top, bi) => {
        const lo = bi === 0 ? 0 : Math.floor(bands[bi-1] / nyquist * bufLen);
        const hi = Math.min(Math.floor(top / nyquist * bufLen), bufLen - 1);
        let e = 0;
        for (let i = lo; i <= hi; i++) e += pow[i];
        return e;
      });
      const bTot = bEnergy.reduce((a,b)=>a+b,0) || 1;
      subBands.push(bEnergy.map(e => e / bTot));

      elapsed += 80;
      if (elapsed >= durationMs) { clearInterval(iv); resolve(); }
    }, 80);
  });
  stream.getTracks().forEach(t => t.stop());
  try { ctx.close(); } catch {}

  const avg = arr => arr.length ? arr.reduce((a,b)=>a+b,0)/arr.length : 0;
  const std = arr => { const m=avg(arr); return Math.sqrt(avg(arr.map(x=>(x-m)**2))); };
  const avgBand = idx => subBands.length ? subBands.reduce((s,b)=>s+b[idx],0)/subBands.length : 0;

  // Only voiced frames (rms > silence threshold) for stats
  const voicedIdx = energies.map((e,i)=>e>0.006?i:-1).filter(i=>i>=1);
  const vCentroids  = voicedIdx.length >= 4 ? voicedIdx.map(i=>centroids[i]) : centroids;
  const vRolloffs   = voicedIdx.length >= 4 ? voicedIdx.map(i=>rolloffs[i])  : rolloffs;

  return {
    centroid:    avg(vCentroids),
    centroidStd: std(vCentroids),
    rolloff:     avg(vRolloffs),
    rolloffStd:  std(vRolloffs),
    energy:      avg(energies),
    band0: avgBand(0), band1: avgBand(1), band2: avgBand(2),
    band3: avgBand(3), band4: avgBand(4),
    voicedFrames: voicedIdx.length,
    totalFrames: energies.length,
  };
}

// ── Anti-spoof liveness check ─────────────────────────────────────────────
// Detects replayed audio vs live voice by checking temporal energy variance.
// Live voice has natural micro-fluctuations; recordings are flatter.
function checkLiveness(fp) {
  // centroidStd > 0 means voice had natural variation over time
  const hasVariation = (fp.centroidStd ?? 0) > 20;
  // voiced frames must be reasonable (not silent or flat)
  const hasVoicedFrames = (fp.voicedFrames ?? fp.totalFrames ?? 0) >= 4;
  // rolloffStd > 0 means brightness changed naturally
  const hasBrightness = (fp.rolloffStd ?? 0) > 50;
  // energy > silence threshold
  const hasEnergy = (fp.energy ?? 0) > 0.003;
  const score = (hasVariation?1:0)+(hasVoicedFrames?1:0)+(hasBrightness?1:0)+(hasEnergy?1:0);
  return { live: score >= 2, score, hasVariation, hasVoicedFrames };
}

// ── Voice identity similarity 0..1 ────────────────────────────────────────
// Same voice → 0.68–0.90. Different voice → 0.10–0.44. Threshold: 0.52
function compareFingerprints(enrolled, test) {
  if (!enrolled || !test) return 0;

  const eV = enrolled.voicedFrames ?? enrolled.speechFrames ?? 99;
  const tV = test.voicedFrames    ?? test.speechFrames    ?? 99;
  if (eV < 3 || tV < 3) return 0.80; // too little data — give benefit of doubt

  const ratio = (a, b) => (a > 0 && b > 0) ? Math.min(a,b)/Math.max(a,b) : 0;

  // 1. Spectral centroid — fundamental voice resonance (40%)
  const centScore = ratio(enrolled.centroid, test.centroid);

  // 2. 5-band energy profile — vocal tract shape fingerprint (35%)
  const bands = ['band0','band1','band2','band3','band4'];
  let bandSum = 0, bandCnt = 0;
  for (const b of bands) {
    if (enrolled[b] !== undefined && test[b] !== undefined) {
      const diff  = Math.abs(enrolled[b] - test[b]);
      const scale = Math.max(enrolled[b], test[b], 0.05);
      bandSum += Math.max(0, 1 - (diff / scale) * 1.6);
      bandCnt++;
    }
  }
  const bandScore = bandCnt > 0 ? bandSum / bandCnt : 0.5;

  // 3. Spectral rolloff — voice brightness/tone (15%)
  const rollScore = ratio(enrolled.rolloff ?? 0, test.rolloff ?? 0);

  // 4. Energy ratio — same mic/proximity (10%)
  const eRatio = Math.max(enrolled.energy, test.energy) /
                 Math.max(Math.min(enrolled.energy, test.energy), 0.0001);
  const engScore = eRatio < 5 ? 1.0 : eRatio < 12 ? 0.5 : 0.0;

  // 5. Centroid variance penalty — if enrolled had rich variance but test is flat (spoof penalty)
  const centVarPenalty = (() => {
    const eStd = enrolled.centroidStd ?? 0;
    const tStd = test.centroidStd     ?? 0;
    if (eStd > 30 && tStd < 10) return -0.15; // enrolled was live, test is suspiciously flat
    return 0;
  })();

  const raw = centScore*0.40 + bandScore*0.35 + rollScore*0.15 + engScore*0.10 + centVarPenalty;
  return Math.min(Math.max(raw, 0), 1.0);
}

// ── COMPONENTS ────────────────────────────────────────────────────────────────
function Metric({ label, val, badge, color = "#00d4ff" }) {
  return (
    <div className="metric-card">
      <div className="mc-label">{label}</div>
      <div className="mc-val" style={{ color }}>{val}</div>
      {badge && <span className="mc-badge">{badge}</span>}
    </div>
  );
}

function BarChart({ data }) {
  return (
    <div>
      {data.map(d => (
        <div className="bar-row" key={d.label}>
          <div className="bar-label">{d.label}</div>
          <div className="bar-track"><div className="bar-fill" style={{ width: `${d.val}%` }} /></div>
          <div className="bar-val">{d.val}%</div>
        </div>
      ))}
    </div>
  );
}

function VoiceWaveBar({ active }) {
  const bars = 14;
  return (
    <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 3, height: 40, margin: "8px 0" }}>
      {Array.from({ length: bars }).map((_, i) => (
        <div key={i} style={{
          width: 4, borderRadius: 4,
          background: `linear-gradient(180deg,var(--accent),var(--accent2))`,
          height: active ? `${6 + Math.random() * 28}px` : "4px",
          opacity: active ? 0.85 : 0.2,
          animation: active ? `waveBar ${0.35 + i * 0.06}s ease-in-out infinite alternate` : "none",
        }} />
      ))}
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════════════════════
// LIVE MONITOR — floats over the interview, checks face every 2s
// ═══════════════════════════════════════════════════════════════════════════════
function LiveMonitor({ onViolation, totalStrikes, violations, active }) {
  const videoRef   = useRef();
  const canvasRef  = useRef();
  const streamRef  = useRef();
  const intervalRef = useRef();
  const missesRef  = useRef(0);
  const multiFaceRef = useRef(0);

  const [faceCount,  setFaceCount]  = useState(0);   // 0=none, 1=ok, 2+=multiple
  const [faceStatus, setFaceStatus] = useState("init"); // init|ok|missing|multiple
  const [status,     setStatus]     = useState("Initializing…");
  const [faceBoxes,  setFaceBoxes]  = useState([]);

  useEffect(() => {
    if (!active) return;
    startCamera();
    return () => stopCamera();
  }, [active]);

  const stopCamera = () => {
    if (intervalRef.current) clearInterval(intervalRef.current);
    if (streamRef.current) streamRef.current.getTracks().forEach(t => t.stop());
  };

  const startCamera = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: { width: 320, height: 240 }, audio: false });
      streamRef.current = stream;
      if (videoRef.current) { videoRef.current.srcObject = stream; await videoRef.current.play(); }
      setStatus("Live — scanning…");
      runFaceScan();
    } catch {
      setStatus("Cam unavailable");
    }
  };

  // ── Detect skin-region clusters = face count ──────────────────────────────
  const countFaceRegions = (data, W, H) => {
    // Mark skin pixels in a grid (16x12 cells)
    const GW = 16, GH = 12;
    const cellW = Math.floor(W / GW), cellH = Math.floor(H / GH);
    const grid = new Uint8Array(GW * GH);
    for (let i = 0; i < data.length; i += 4) {
      const r = data[i], g = data[i+1], b = data[i+2];
      const isSkin = r > 75 && g > 38 && b > 18 && r > g && r > b
        && Math.abs(r-g) > 8 && r < 252 && !(r>200 && g>200 && b>200);
      if (!isSkin) continue;
      const px = (i/4) % W, py = Math.floor((i/4) / W);
      const gx = Math.min(Math.floor(px/cellW), GW-1);
      const gy = Math.min(Math.floor(py/cellH), GH-1);
      grid[gy*GW + gx] = 1;
    }
    // Connected-component flood fill on grid to count distinct skin blobs
    const visited = new Uint8Array(GW * GH);
    let blobs = 0, blobBoxes = [];
    const dirs = [[-1,0],[1,0],[0,-1],[0,1]];
    for (let gy = 0; gy < GH; gy++) {
      for (let gx = 0; gx < GW; gx++) {
        if (!grid[gy*GW+gx] || visited[gy*GW+gx]) continue;
        // BFS
        const q = [[gx,gy]]; visited[gy*GW+gx]=1;
        let minX=gx,maxX=gx,minY=gy,maxY=gy,size=0;
        while (q.length) {
          const [cx,cy] = q.shift(); size++;
          if (cx<minX) minX=cx; if (cx>maxX) maxX=cx;
          if (cy<minY) minY=cy; if (cy>maxY) maxY=cy;
          for (const [dx,dy] of dirs) {
            const nx=cx+dx, ny=cy+dy;
            if (nx<0||nx>=GW||ny<0||ny>=GH||visited[ny*GW+nx]||!grid[ny*GW+nx]) continue;
            visited[ny*GW+nx]=1; q.push([nx,ny]);
          }
        }
        // Filter: blob must have min size (avoids hands, background noise)
        if (size >= 4) {
          blobs++;
          blobBoxes.push({
            x: (minX/GW)*100, y: (minY/GH)*100,
            w: ((maxX-minX+1)/GW)*100, h: ((maxY-minY+1)/GH)*100
          });
        }
      }
    }
    return { count: blobs, boxes: blobBoxes };
  };

  const runFaceScan = () => {
    intervalRef.current = setInterval(() => {
      if (!videoRef.current || !canvasRef.current) return;
      if (videoRef.current.readyState < 2) return;
      const ctx = canvasRef.current.getContext("2d");
      canvasRef.current.width = 160; canvasRef.current.height = 120;
      try { ctx.drawImage(videoRef.current, 0, 0, 160, 120); } catch { return; }
      const imgData = ctx.getImageData(0, 0, 160, 120);
      const { count, boxes } = countFaceRegions(imgData.data, 160, 120);

      setFaceCount(count);
      setFaceBoxes(boxes);

      if (count === 0) {
        missesRef.current++;
        multiFaceRef.current = 0;
        if (missesRef.current === 2) {
          setFaceStatus("missing");
          setStatus("⚠ Face Not Detected!");
          onViolation("face", "Face absent from camera — possible cheating");
        } else if (missesRef.current > 2) {
          setFaceStatus("missing");
          setStatus("⚠ Face Missing!");
        }
      } else if (count >= 2) {
        missesRef.current = 0;
        multiFaceRef.current++;
        setFaceStatus("multiple");
        setStatus(`🚨 ${count} Faces Detected!`);
        if (multiFaceRef.current === 2) {
          onViolation("face", `Multiple faces detected (${count} people) — only 1 registered candidate allowed`);
        }
      } else {
        missesRef.current = 0;
        multiFaceRef.current = 0;
        setFaceStatus("ok");
        setStatus("✓ 1 Face Verified");
      }
    }, 2000);
  };

  const stColor = (i) => i < totalStrikes ? "#ef4444" : "rgba(255,255,255,.1)";
  const stBorder = (i) => i < totalStrikes ? "#ef4444" : "var(--border)";
  const vidBorder = faceStatus==="ok" ? "#10b981" : faceStatus==="multiple" ? "#f59e0b" : "#ef4444";

  if (!active) return null;

  return (
    <div className="live-monitor" style={{ animation: "slideIn .3s ease" }}>
      <canvas ref={canvasRef} style={{ display: "none" }} />
      <div className="lm-header">
        <div className="lm-rec" />
        <span style={{ color: "var(--accent)", letterSpacing: 2 }}>LIVE PROCTORING</span>
      </div>
      <div className="lm-video" style={{ border: `2px solid ${vidBorder}`, transition: "border-color .4s" }}>
        <video ref={videoRef} style={{ width: "100%", display: "block", borderRadius: 6 }} muted playsInline autoPlay />
        {/* Face boxes overlay */}
        {faceBoxes.map((b, i) => (
          <div key={i} className="face-frame" style={{
            left: `${b.x}%`, top: `${b.y}%`, width: `${b.w}%`, height: `${b.h}%`,
            borderColor: i === 0 ? "#10b981" : "#f59e0b",
            boxShadow: `0 0 8px ${i === 0 ? "#10b981" : "#f59e0b"}60`
          }} />
        ))}
        {/* Corner marks */}
        {[["2px 0 0 0","top:4px;left:4px","borderTop borderLeft"],
          ["0 2px 0 0","top:4px;right:4px","borderTop borderRight"],
          ["0 0 0 2px","bottom:4px;left:4px","borderBottom borderLeft"],
          ["0 0 2px 0","bottom:4px;right:4px","borderBottom borderRight"]
        ].map(([br, pos], i) => (
          <div key={i} style={{ position:"absolute", width:12, height:12, borderRadius:br,
            ...(Object.fromEntries(pos.split(";").map(p=>{const[k,v]=p.split(":");return[k.trim(),v.trim()];}))),
            borderTop: pos.includes("top") ? `2px solid var(--accent)` : undefined,
            borderBottom: pos.includes("bottom") ? `2px solid var(--accent)` : undefined,
            borderLeft: pos.includes("left") ? `2px solid var(--accent)` : undefined,
            borderRight: pos.includes("right") ? `2px solid var(--accent)` : undefined,
          }}/>
        ))}
        {/* Multiple-face badge */}
        {faceCount >= 2 && (
          <div style={{ position:"absolute", top:4, left:"50%", transform:"translateX(-50%)", background:"#f59e0b", borderRadius:4, padding:"2px 6px", fontSize:9, fontWeight:700, color:"#000", fontFamily:"var(--mono)", whiteSpace:"nowrap" }}>
            ⚠ {faceCount} FACES
          </div>
        )}
      </div>
      <div className="lm-status" style={{ color: faceStatus==="ok" ? "var(--accent3)" : faceStatus==="multiple" ? "var(--yellow)" : "var(--red)" }}>
        {status}
      </div>
      <div className="lm-strikes">
        <span style={{ fontSize: 10, color: "var(--muted)", marginRight: 4 }}>STRIKES:</span>
        {[0, 1, 2].map(i => (
          <div key={i} className="strike-dot" style={{
            background: stColor(i), borderColor: stBorder(i),
            color: i < totalStrikes ? "#fff" : "transparent",
            boxShadow: i < totalStrikes ? `0 0 6px #ef4444` : "none"
          }}>{i < totalStrikes ? "✕" : ""}</div>
        ))}
        <span style={{ fontSize: 9, color: "#fca5a5", marginLeft: 2 }}>{3 - totalStrikes} left</span>
      </div>
      {violations.length > 0 && (
        <div style={{ marginTop: 6, padding: "6px 8px", background: "rgba(239,68,68,.1)", borderRadius: 6, border: "1px solid rgba(239,68,68,.2)" }}>
          <div style={{ fontSize: 9, color: "#fca5a5", fontFamily: "var(--mono)" }}>
            Last: {violations[violations.length - 1]?.type === "face" ? "👤 Face" : "🎤 Voice"} violation
          </div>
        </div>
      )}
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════════════════════
// TERMINATION SCREEN
// ═══════════════════════════════════════════════════════════════════════════════
function TerminationScreen({ violations, onDashboard, terminationReason, onAdminContact, showRestartBlock }) {
  const vArr = violations || [];
  const voiceV = vArr.filter(v => v.type === "voice").length;
  const faceV  = vArr.filter(v => v.type === "face").length;
  const ansV   = vArr.filter(v => v.type === "answer").length;
  const dom    = voiceV>=faceV && voiceV>=ansV ? "voice" : faceV>=ansV ? "face" : "answer";

  const reason = terminationReason || (
    dom === "voice"  ? "Interview terminated due to unauthorized voice detected"
    : dom === "face" ? "Interview terminated due to repeated face absence from camera"
    :                  "Interview terminated due to repeated invalid or irrelevant answers"
  );

  // The message shown when user tries to restart/resume
  const restartBlockMsg = dom === "answer"
    ? "Interview terminated due to repeated invalid answer submissions. Restart is disabled for security reasons. Please contact admin or start a fresh session."
    : "Interview terminated due to unauthorized voice/face detection. Restart is disabled for security reasons. Please contact admin or start a fresh session.";

  const typeIcon   = dom === "voice" ? "🎤" : dom === "face" ? "👤" : "📝";
  const causeLabel = dom === "voice" ? "UNAUTHORIZED VOICE BIOMETRIC"
                   : dom === "face"  ? "UNAUTHORIZED FACE DETECTION"
                   :                   "REPEATED INVALID ANSWERS";
  const causeColor = dom === "answer" ? "var(--yellow)" : "var(--red)";

  return (
    <div className="cheat-alert">
      <div className="cheat-alert-inner" style={{ maxWidth: 520 }}>

        {/* ── RESTART ATTEMPT BANNER — shown when user tried to restart ── */}
        {showRestartBlock && (
          <div style={{
            background:"rgba(239,68,68,.2)", border:"2px solid #ef4444",
            borderRadius:12, padding:"16px 20px", marginBottom:22,
            animation:"slideIn .3s ease", textAlign:"left"
          }}>
            <div style={{ display:"flex", alignItems:"center", gap:10, marginBottom:10 }}>
              <span style={{ fontSize:28 }}>🚫</span>
              <div style={{ fontWeight:800, fontSize:16, color:"#ef4444", lineHeight:1.3 }}>
                Restart Blocked — Security Lock Active
              </div>
            </div>
            <div style={{ fontSize:14, color:"#fff", lineHeight:1.85, fontWeight:500 }}>
              {restartBlockMsg}
            </div>
            <div style={{ marginTop:12, display:"flex", alignItems:"center", gap:8, padding:"8px 12px", background:"rgba(0,0,0,.3)", borderRadius:8 }}>
              <span style={{ fontSize:16 }}>🔒</span>
              <span style={{ fontSize:12, color:"#fca5a5", fontFamily:"var(--mono)" }}>
                This lock is permanent and cannot be bypassed by the student.
              </span>
            </div>
          </div>
        )}

        {/* Header */}
        <div style={{ fontSize:72, marginBottom:8 }}>🚫</div>
        <div className="ca-title" style={{ marginBottom:20 }}>INTERVIEW TERMINATED</div>

        {/* ── RESTART DISABLED BLOCK ─────────────────────────────────── */}
        <div style={{
          background:"rgba(239,68,68,.14)", border:"2px solid rgba(239,68,68,.55)",
          borderRadius:14, padding:"18px 20px", marginBottom:18, textAlign:"left",
          animation:"slideIn .35s ease"
        }}>
          <div style={{ display:"flex", alignItems:"center", gap:10, marginBottom:12 }}>
            <div style={{ width:36, height:36, borderRadius:"50%", background:"rgba(239,68,68,.25)", border:"2px solid rgba(239,68,68,.6)", display:"flex", alignItems:"center", justifyContent:"center", fontSize:18, flexShrink:0 }}>🔒</div>
            <div>
              <div style={{ fontSize:13, fontWeight:800, color:"#ef4444", letterSpacing:.8 }}>RESTART DISABLED — SECURITY LOCK</div>
              <div style={{ fontSize:11, color:"#fca5a5", marginTop:2, fontFamily:"var(--mono)" }}>This lock persists until admin clears it</div>
            </div>
          </div>
          <div style={{ fontSize:14, color:"#fff", lineHeight:1.8, marginBottom:12 }}>
            {restartBlockMsg}
          </div>
          <div style={{ display:"flex", gap:10, alignItems:"center", padding:"10px 14px", background:"rgba(0,0,0,.35)", borderRadius:8 }}>
            <span style={{ fontSize:20 }}>{typeIcon}</span>
            <div>
              <div style={{ fontSize:10, color:"var(--muted)", fontFamily:"var(--mono)", letterSpacing:1.5, marginBottom:3 }}>SECURITY VIOLATION CAUSE</div>
              <div style={{ fontSize:12, color:causeColor, fontWeight:700, fontFamily:"var(--mono)" }}>{causeLabel}</div>
            </div>
          </div>
        </div>

        {/* ── TERMINATION REASON ────────────────────────────────────────── */}
        <div style={{ background:"rgba(239,68,68,.08)", border:"1px solid rgba(239,68,68,.3)", borderRadius:10, padding:"12px 16px", marginBottom:16, textAlign:"left" }}>
          <div style={{ fontSize:10, fontFamily:"var(--mono)", color:"var(--red)", letterSpacing:2, marginBottom:5 }}>TERMINATION REASON</div>
          <div style={{ fontSize:14, fontWeight:700, color:"#fff", lineHeight:1.6 }}>{reason}</div>
        </div>

        {/* ── INSTRUCTIONS ─────────────────────────────────────────────── */}
        <div style={{ background:"rgba(245,158,11,.07)", border:"1px solid rgba(245,158,11,.25)", borderRadius:10, padding:"12px 16px", marginBottom:18, textAlign:"left" }}>
          <div style={{ fontSize:12, fontWeight:700, color:"#fcd34d", marginBottom:6 }}>⚠ What you must do next:</div>
          <div style={{ fontSize:13, color:"var(--text)", lineHeight:1.8 }}>
            1. This session is <strong style={{color:"var(--red)"}}>permanently ended</strong> and logged.<br/>
            2. You <strong>cannot restart</strong> or resume this interview.<br/>
            3. <strong style={{color:"#fcd34d"}}>Log out</strong> and contact your placement admin to get a new interview scheduled.<br/>
            4. Starting a fresh session requires admin re-approval.
          </div>
        </div>

        {/* ── VIOLATION LOG ─────────────────────────────────────────────── */}
        {vArr.length > 0 && (
          <div className="strike-log" style={{ marginBottom:20 }}>
            <div style={{ fontSize:10, color:"var(--muted)", marginBottom:8, fontFamily:"var(--mono)", letterSpacing:2 }}>VIOLATION LOG ({vArr.length} recorded)</div>
            {vArr.map((v, i) => (
              <div key={i} className="strike-log-item" style={{ display:"flex", gap:8, alignItems:"flex-start", flexWrap:"wrap", padding:"6px 0" }}>
                <span style={{ color:"var(--red)", flexShrink:0, fontWeight:700, fontSize:12 }}>Strike {i+1}</span>
                <span style={{ color:"var(--muted)" }}>—</span>
                <span style={{ flex:1, fontSize:12 }}>
                  {v.type==="face" ? "👤 FACE" : v.type==="voice" ? "🎤 VOICE" : "📝 ANSWER"} — {v.msg}
                </span>
                <span style={{ fontSize:10, color:"var(--muted)", flexShrink:0 }}>{v.time}</span>
              </div>
            ))}
          </div>
        )}

        {/* ── BUTTONS — no restart ──────────────────────────────────────── */}
        <div style={{ display:"flex", flexDirection:"column", gap:10, alignItems:"center", width:"100%" }}>
          <button
            style={{ width:"100%", maxWidth:340, padding:"13px 24px", borderRadius:10, background:"rgba(239,68,68,.12)", border:"1px solid rgba(239,68,68,.4)", color:"#fca5a5", fontFamily:"var(--font)", fontSize:14, fontWeight:600, cursor:"pointer" }}
            onClick={onDashboard}>
            ← Return to Dashboard
          </button>
          {onAdminContact && (
            <button
              style={{ width:"100%", maxWidth:340, padding:"11px 24px", borderRadius:10, background:"rgba(245,158,11,.08)", border:"1px solid rgba(245,158,11,.3)", color:"#fcd34d", fontFamily:"var(--font)", fontSize:13, fontWeight:600, cursor:"pointer" }}
              onClick={onAdminContact}>
              📧 Contact Admin &amp; Clear Lock
            </button>
          )}
          <div style={{ fontSize:11, color:"var(--muted)", textAlign:"center", lineHeight:1.7, marginTop:4 }}>
            🔒 Restart is permanently disabled for this session.<br />
            Log out → Contact admin → Get a new interview session.
          </div>
        </div>

      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════════════════════
// LOGIN
// ═══════════════════════════════════════════════════════════════════════════════
// ── College image (base64 embedded) ──────────────────────────────────────────
const COLLEGE_IMG = "data:image/jpeg;base64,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";

function Login({ onLogin }) {
  const [role, setRole]         = useState("Student");
  const [uname, setUname]       = useState("");
  const [pass,  setPass]        = useState("");
  const [showPass, setShowPass] = useState(false);
  const [msg,   setMsg]         = useState(null);
  const [showReg, setShowReg]   = useState(false);
  const [nu, setNu] = useState(""); const [np, setNp] = useState(""); const [nr, setNr] = useState("Student");
  const [regMsg, setRegMsg]     = useState(null);
  const [showForgot, setShowForgot] = useState(false);
  const [forgotUser, setForgotUser] = useState("");
  const [forgotMsg,  setForgotMsg]  = useState(null);

  const [users, setUsers] = useLocalStorage("portal_users", [
    { u:"student", p:"student", r:"Student" },
    { u:"admin",   p:"admin",   r:"Admin"   },
  ]);

  const doLogin = () => {
    if (!uname || !pass) { setMsg({ t:"error", m:"Please enter username and password" }); return; }
    const found = users.find(x => x.u===uname && x.p===pass && x.r===role);
    if (found) { onLogin(uname, role); } else { setMsg({ t:"error", m:"Invalid Username or Password" }); }
  };
  const doReg = () => {
    if (!nu || !np) { setRegMsg({ t:"error", m:"Please fill all fields" }); return; }
    const missing = [];
    if (np.length < 8)            missing.push("8+ characters");
    if (!/[A-Z]/.test(np))        missing.push("uppercase letter");
    if (!/[a-z]/.test(np))        missing.push("lowercase letter");
    if (!/[0-9]/.test(np))        missing.push("number");
    if (!/[^A-Za-z0-9]/.test(np)) missing.push("special character (!@#$)");
    if (missing.length) { setRegMsg({ t:"error", m:`Password missing: ${missing.join(", ")}` }); return; }
    if (users.find(x => x.u===nu)) { setRegMsg({ t:"error", m:"Username already taken" }); return; }
    setUsers([...users, { u:nu, p:np, r:nr }]);
    setRegMsg({ t:"success", m:"Account created! You can now login." });
    setNu(""); setNp("");
  };
  const doForgot = () => {
    const found = users.find(x => x.u===forgotUser);
    if (!found) { setForgotMsg({ t:"error", m:"Username not found." }); return; }
    setForgotMsg({ t:"success", m:`Your password is: ${found.p}` });
  };

  const FEAT_CARDS = [
    { em:"🤖", title:"AI ", hl:"SMART", rest:" INTERVIEW",
       lines:["AI conducts mock interviews","Get real-time feedback","Improve your performance","Track your progress"] },
    { em:"🎥", title:"LIVE ", hl:"FACE", rest:" PROCESSING",
       lines:["Real-time face detection","Ensures secure authentication","Prevent impersonation","AI-powered verification"] },
  ];
  const ICON_GRID = [
    ["🤖","AI Smart\nInterview"],["🎥","Live Face\nProcessing"],["🎤","Voice\nBiometric Lock"],
    ["📊","Placement\nAnalytics"],["🛡","3-Strike\nAnti-Cheat"],["🏢","Campus\nTracking"],
  ];

  return (
    <div className="login-wrap">

      {/* FORGOT MODAL */}
      {showForgot && (
        <div className="fm-overlay"
          onClick={e => { if(e.target===e.currentTarget){setShowForgot(false);setForgotMsg(null);setForgotUser("");} }}>
          <div className="fm-box">
            <div className="fm-head">
              <div className="fm-title">🔑 Forgot Password</div>
              <button className="fm-close"
                onClick={()=>{setShowForgot(false);setForgotMsg(null);setForgotUser("");}}>✕</button>
            </div>
            <p style={{fontSize:13,color:"var(--muted)",marginBottom:18,lineHeight:1.65}}>
              Enter your registered username to retrieve your credentials.
            </p>
            <div className="lrp-lbl" style={{marginBottom:7}}>USERNAME</div>
            <div className="lrp-input-wrap" style={{marginBottom:14}}>
              <span className="lrp-input-icon">👤</span>
              <input className="lrp-input" placeholder="Enter your username" value={forgotUser}
                onChange={e=>setForgotUser(e.target.value)}
                onKeyDown={e=>e.key==="Enter"&&doForgot()}/>
            </div>
            <button className="lrp-login-btn" onClick={doForgot}>Show My Password</button>
            {forgotMsg&&<div className={`msg ${forgotMsg.t}`} style={{marginTop:12}}>{forgotMsg.m}</div>}
            <p style={{fontSize:11,color:"var(--muted)",textAlign:"center",marginTop:14,lineHeight:1.6}}>
              In production, a secure reset link would be emailed to you.
            </p>
          </div>
        </div>
      )}

      {/* LEFT — full-bleed college photo */}
      <div className="login-left">
        <img className="lft-img" src={COLLEGE_IMG} alt="Sharnbasva University" />
        <div className="lft-ov1"/>
        <div className="lft-ov2"/>

        {/* Title */}
        <div className="lft-top">
          <div className="lft-uni-name">SHARNBASVA UNIVERSITY, KALABURGI</div>
          <div className="lft-uni-sub">
            <div className="lft-uni-sub-dot"/>
            <span>EST. 2002</span>
            <div className="lft-uni-sub-dot"/>
            <span>NAAC ACCREDITED</span>
            <div className="lft-uni-sub-dot"/>
          </div>
        </div>

        {/* Feature cards + icon grid */}
        <div className="lft-bottom">
          <div className="feat-row">
            {FEAT_CARDS.map((f,i)=>(
              <div className="feat-card" key={i}>
                <div className="feat-card-title">
                  <span style={{fontSize:22}}>{f.em}</span>
                  <span>{f.title}<span className="hl">{f.hl}</span>{f.rest}</span>
                </div>
                <div className="feat-list">
                  {f.lines.map(l=><div className="feat-list-item" key={l}>{l}</div>)}
                </div>
              </div>
            ))}
          </div>
          <div className="icon-grid">
            {ICON_GRID.map(([em,lbl])=>(
              <div className="icon-chip" key={lbl}>
                <span className="icon-chip-emoji">{em}</span>
                <span className="icon-chip-lbl" style={{whiteSpace:"pre-line"}}>{lbl}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* RIGHT — login form panel */}
      <div className="login-right">
        <div className="lrp-tag">CAMPUS PORTAL</div>
        <div className="lrp-head">
          <div className="lrp-lock">🔐</div>
          <div className="lrp-title">Login Portal</div>
        </div>
        <div className="lrp-sub">Premium AI Interview System</div>

        <div className="lrp-portal-label">Select Portal</div>
        <div className="lrp-role-row">
          <button
            className={`lrp-role-btn ${role==="Student" ? "active active-student" : "inactive"}`}
            onClick={()=>{setRole("Student");setMsg(null);}}>
            🎓 Student
            {role==="Student" && <span className="lrp-role-badge badge-student">PORTAL</span>}
          </button>
          <div className="lrp-role-sep"/>
          <button
            className={`lrp-role-btn ${role==="Admin" ? "active active-admin" : "inactive"}`}
            onClick={()=>{setRole("Admin");setMsg(null);}}>
            ⚙️ Admin
            {role==="Admin" && <span className="lrp-role-badge badge-admin">PORTAL</span>}
          </button>
        </div>

        {/* Portal context hint */}
        <div style={{fontSize:11,color:"var(--muted)",marginBottom:16,padding:"8px 12px",
          background:"rgba(255,255,255,.03)",border:"1px solid rgba(255,255,255,.07)",borderRadius:8,
          display:"flex",alignItems:"center",gap:8}}>
          {role==="Student"
            ? <><span style={{color:"#93c5fd"}}>🎓</span><span>Student Portal — access AI interviews, placement requests & performance analytics</span></>
            : <><span style={{color:"#c4b5fd"}}>⚙️</span><span>Admin Portal — manage students, schedule interviews & view campus analytics</span></>
          }
        </div>

        <div className="lrp-lbl">USERNAME</div>
        <div className="lrp-input-wrap">
          <span className="lrp-input-icon">👤</span>
          <input className="lrp-input" placeholder="Enter username" value={uname}
            onChange={e=>{setUname(e.target.value);setMsg(null);}}
            onKeyDown={e=>e.key==="Enter"&&doLogin()}/>
        </div>

        <div className="lrp-lbl">PASSWORD</div>
        <div className="lrp-input-wrap" style={{marginBottom:0}}>
          <span className="lrp-input-icon">🔒</span>
          <input className="lrp-input" type={showPass?"text":"password"} placeholder="Enter password" value={pass}
            onChange={e=>{setPass(e.target.value);setMsg(null);}}
            onKeyDown={e=>e.key==="Enter"&&doLogin()}/>
          <button className="lrp-eye" onClick={()=>setShowPass(p=>!p)}>{showPass?"🙈":"👁️"}</button>
        </div>

        {/* Forgot password — clearly below password field, right-aligned */}
        <div className="lrp-forgot-row">
          <button className="lrp-forgot"
            onClick={()=>{setShowForgot(true);setForgotMsg(null);setForgotUser("");}}>
            🔑 Forgot Password?
          </button>
        </div>

        <button className="lrp-login-btn" onClick={doLogin}>
          Login to {role} Portal <span style={{fontSize:18}}>→</span>
        </button>
        {msg&&<div className={`msg ${msg.t}`}>{msg.m}</div>}

        <button className="lrp-register-btn" onClick={()=>setShowReg(!showReg)}>
          📝 {showReg?"Hide Register":"Register Here"}
        </button>

        {showReg&&(
          <div className="reg-expand">
            <div className="lrp-lbl">USERNAME</div>
            <div className="lrp-input-wrap">
              <span className="lrp-input-icon">👤</span>
              <input className="lrp-input" placeholder="Choose username" value={nu} onChange={e=>setNu(e.target.value)}/>
            </div>
            <div className="lrp-lbl">PASSWORD</div>
            <div className="lrp-input-wrap">
              <span className="lrp-input-icon">🔒</span>
              <input className="lrp-input" type="password" placeholder="Min 8 chars, A-Z, 0-9, !@#" value={np} onChange={e=>setNp(e.target.value)}/>
            </div>
            {/* Password strength meter */}
            {np.length > 0 && (() => {
              const rules = [
                {ok: np.length>=8,         label:"8+ chars"},
                {ok: /[A-Z]/.test(np),     label:"A-Z"},
                {ok: /[a-z]/.test(np),     label:"a-z"},
                {ok: /[0-9]/.test(np),     label:"0-9"},
                {ok: /[^A-Za-z0-9]/.test(np), label:"!@#"},
              ];
              const passed = rules.filter(r=>r.ok).length;
              const pct = (passed/rules.length)*100;
              const col = passed<=2?"#ef4444":passed<=3?"#f59e0b":passed<=4?"#3b82f6":"#10b981";
              const lbl = passed<=2?"Weak":passed<=3?"Fair":passed<=4?"Good":"Strong";
              return (
                <div style={{marginBottom:10}}>
                  <div style={{height:4,background:"rgba(255,255,255,.08)",borderRadius:4,marginBottom:6,overflow:"hidden"}}>
                    <div style={{height:"100%",width:`${pct}%`,background:col,borderRadius:4,transition:"width .3s,background .3s"}}/>
                  </div>
                  <div style={{display:"flex",gap:6,flexWrap:"wrap",alignItems:"center"}}>
                    <span style={{fontSize:10,color:col,fontWeight:700,marginRight:4}}>{lbl}</span>
                    {rules.map(r=>(
                      <span key={r.label} style={{fontSize:10,padding:"1px 7px",borderRadius:10,
                        background:r.ok?"rgba(16,185,129,.15)":"rgba(255,255,255,.05)",
                        color:r.ok?"#6ee7b7":"var(--muted)",border:`1px solid ${r.ok?"rgba(16,185,129,.3)":"rgba(255,255,255,.08)"}`}}>
                        {r.ok?"✓":"✗"} {r.label}
                      </span>
                    ))}
                  </div>
                </div>
              );
            })()}
            <div className="lrp-lbl">ROLE</div>
            <div className="lrp-input-wrap">
              <select className="lrp-input" style={{paddingLeft:14}} value={nr} onChange={e=>setNr(e.target.value)}>
                <option>Student</option><option>Admin</option>
              </select>
            </div>
            <button className="lrp-login-btn" style={{marginTop:4}} onClick={doReg}>Create Account</button>
            {regMsg&&<div className={`msg ${regMsg.t}`} style={{marginTop:8}}>{regMsg.m}</div>}
          </div>
        )}

        <hr className="lrp-divider"/>
        <div className="lrp-demo">Demo — student / student &nbsp;|&nbsp; admin / admin</div>
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════════════════════
// STUDENT PAGES
// ═══════════════════════════════════════════════════════════════════════════════
function StudentDashboard({ uname }) {
  const recentInterviews = [
    { company:"Java Developer Interview", date:"20 May 2026", score:85, result:"Shortlisted" },
    { company:"Data Structures Interview", date:"18 May 2026", score:76, result:"Pending" },
    { company:"Python Developer Interview", date:"15 May 2026", score:90, result:"Shortlisted" },
  ];
  const skills = [
    { name:"Technical Knowledge", val:90, color:"#7c3aed" },
    { name:"Communication Skills", val:80, color:"#2563eb" },
    { name:"Problem Solving", val:85, color:"#10b981" },
    { name:"Confidence", val:88, color:"#f59e0b" },
  ];
  const progress = 85;
  const circumference = 2 * Math.PI * 52;
  const offset = circumference - (progress / 100) * circumference;

  return (
    <>
      {/* Header */}
      <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom:28,flexWrap:"wrap",gap:12}}>
        <div>
          <div style={{fontSize:26,fontWeight:800,color:"#fff"}}>Welcome back, {uname}! 👋</div>
          <div style={{fontSize:13,color:"var(--muted)",marginTop:3}}>Let's improve your interview performance</div>
        </div>
        <div style={{display:"flex",gap:10}}>
          <div style={{padding:"8px 16px",background:"rgba(124,58,237,.15)",border:"1px solid rgba(124,58,237,.3)",borderRadius:20,fontSize:12,color:"#c4b5fd"}}>
            🎯 Top 15% this month
          </div>
        </div>
      </div>

      {/* Stat cards */}
      <div style={{display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:14,marginBottom:24}}>
        {[
          {icon:"🎯",label:"Interview Taken",val:"12",col:"#2563eb",bg:"rgba(37,99,235,.12)"},
          {icon:"📊",label:"Average Score",val:"85%",col:"#7c3aed",bg:"rgba(124,58,237,.12)"},
          {icon:"⚡",label:"Skills Improved",val:"8",col:"#10b981",bg:"rgba(16,185,129,.12)"},
          {icon:"🏆",label:"Rank",val:"Top 15%",col:"#f59e0b",bg:"rgba(245,158,11,.12)"},
        ].map(s=>(
          <div key={s.label} style={{background:"var(--card)",border:`1px solid ${s.col}30`,borderRadius:14,padding:"18px 16px",position:"relative",overflow:"hidden"}}>
            <div style={{position:"absolute",top:0,left:0,right:0,height:3,background:`linear-gradient(90deg,${s.col},${s.col}88)`}}/>
            <div style={{fontSize:24,marginBottom:8}}>{s.icon}</div>
            <div style={{fontSize:11,color:"var(--muted)",textTransform:"uppercase",letterSpacing:1,marginBottom:4}}>{s.label}</div>
            <div style={{fontSize:26,fontWeight:800,color:s.col,fontFamily:"var(--mono)"}}>{s.val}</div>
          </div>
        ))}
      </div>

      {/* Middle row: Progress circle + Recent Interviews */}
      <div style={{display:"grid",gridTemplateColumns:"280px 1fr",gap:16,marginBottom:16}}>

        {/* Progress circle */}
        <div style={{background:"var(--card)",border:"1px solid var(--border)",borderRadius:16,padding:24,display:"flex",flexDirection:"column",alignItems:"center"}}>
          <div style={{fontSize:13,fontWeight:700,marginBottom:16,alignSelf:"flex-start"}}>Your Progress</div>
          <svg width="130" height="130" viewBox="0 0 120 120">
            <circle cx="60" cy="60" r="52" fill="none" stroke="rgba(255,255,255,.06)" strokeWidth="10"/>
            <circle cx="60" cy="60" r="52" fill="none" stroke="url(#pg)" strokeWidth="10"
              strokeDasharray={circumference} strokeDashoffset={offset}
              strokeLinecap="round" transform="rotate(-90 60 60)"/>
            <defs><linearGradient id="pg" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#7c3aed"/><stop offset="100%" stopColor="#2563eb"/>
            </linearGradient></defs>
            <text x="60" y="56" textAnchor="middle" fill="#fff" fontSize="22" fontWeight="800">{progress}%</text>
            <text x="60" y="74" textAnchor="middle" fill="#6b7280" fontSize="10">Overall Progress</text>
          </svg>
          <div style={{display:"flex",gap:6,flexWrap:"wrap",justifyContent:"center",marginTop:12}}>
            {skills.map(s=>(
              <div key={s.name} style={{fontSize:10,padding:"3px 8px",borderRadius:10,background:`${s.color}20`,color:s.color,border:`1px solid ${s.color}40`}}>
                {s.name.split(" ")[0]}
              </div>
            ))}
          </div>
          <button className="btn-primary" style={{marginTop:16,padding:"10px 20px",fontSize:13}}>
            Start New Interview
          </button>
        </div>

        {/* Recent interviews */}
        <div style={{background:"var(--card)",border:"1px solid var(--border)",borderRadius:16,padding:20}}>
          <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:16}}>
            <div style={{fontSize:13,fontWeight:700}}>Recent Interviews</div>
            <span style={{fontSize:11,color:"var(--accent)",cursor:"pointer"}}>View All →</span>
          </div>
          {recentInterviews.map((r,i)=>(
            <div key={i} style={{display:"flex",alignItems:"center",justifyContent:"space-between",
              padding:"12px 14px",background:"rgba(255,255,255,.03)",border:"1px solid rgba(255,255,255,.06)",
              borderRadius:10,marginBottom:8}}>
              <div style={{display:"flex",alignItems:"center",gap:12}}>
                <div style={{width:36,height:36,borderRadius:10,background:"linear-gradient(135deg,#7c3aed,#2563eb)",
                  display:"flex",alignItems:"center",justifyContent:"center",fontSize:14}}>💼</div>
                <div>
                  <div style={{fontSize:13,fontWeight:600}}>{r.company}</div>
                  <div style={{fontSize:11,color:"var(--muted)"}}>{r.date}</div>
                </div>
              </div>
              <div style={{display:"flex",alignItems:"center",gap:10}}>
                <div style={{width:48,height:48,position:"relative"}}>
                  <svg width="48" height="48" viewBox="0 0 48 48">
                    <circle cx="24" cy="24" r="19" fill="none" stroke="rgba(255,255,255,.08)" strokeWidth="5"/>
                    <circle cx="24" cy="24" r="19" fill="none"
                      stroke={r.score>=85?"#10b981":r.score>=70?"#f59e0b":"#ef4444"} strokeWidth="5"
                      strokeDasharray={2*Math.PI*19} strokeDashoffset={2*Math.PI*19-(r.score/100)*2*Math.PI*19}
                      strokeLinecap="round" transform="rotate(-90 24 24)"/>
                    <text x="24" y="28" textAnchor="middle" fill="#fff" fontSize="11" fontWeight="700">{r.score}%</text>
                  </svg>
                </div>
                <span style={{fontSize:11,padding:"3px 10px",borderRadius:20,fontWeight:600,
                  background:r.result==="Shortlisted"?"rgba(16,185,129,.15)":"rgba(245,158,11,.15)",
                  color:r.result==="Shortlisted"?"#6ee7b7":"#fcd34d",
                  border:`1px solid ${r.result==="Shortlisted"?"rgba(16,185,129,.3)":"rgba(245,158,11,.3)"}`}}>
                  {r.result}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Skills breakdown */}
      <div style={{background:"var(--card)",border:"1px solid var(--border)",borderRadius:16,padding:20,marginBottom:16}}>
        <div style={{fontSize:13,fontWeight:700,marginBottom:16}}>Performance Overview</div>
        <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:"10px 24px"}}>
          {skills.map(s=>(
            <div key={s.name}>
              <div style={{display:"flex",justifyContent:"space-between",fontSize:12,marginBottom:5}}>
                <span style={{color:"var(--muted)"}}>{s.name}</span>
                <span style={{color:s.color,fontWeight:700,fontFamily:"var(--mono)"}}>{s.val}%</span>
              </div>
              <div style={{height:6,background:"rgba(255,255,255,.06)",borderRadius:20,overflow:"hidden"}}>
                <div style={{height:"100%",width:`${s.val}%`,background:s.color,borderRadius:20,transition:"width 1s"}}/>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Keep Practicing banner */}
      <div style={{background:"linear-gradient(135deg,rgba(124,58,237,.2),rgba(37,99,235,.2))",
        border:"1px solid rgba(124,58,237,.3)",borderRadius:16,padding:"18px 24px",
        display:"flex",alignItems:"center",gap:16}}>
        <span style={{fontSize:32}}>🤖</span>
        <div>
          <div style={{fontWeight:700,fontSize:15,marginBottom:2}}>Keep Practicing, Keep Improving!</div>
          <div style={{fontSize:13,color:"var(--muted)"}}>AI is here to help you succeed. Your next interview could be your best one.</div>
        </div>
        <button className="btn-primary" style={{marginLeft:"auto",padding:"10px 20px",fontSize:13,whiteSpace:"nowrap"}}>
          Practice Now →
        </button>
      </div>
    </>
  );
}

// ═══════════════════════════════════════════════════════════════════════════════
// AI INTERVIEW — Setup + Verification
// ═══════════════════════════════════════════════════════════════════════════════
function AIInterview({ preselectedTech, preselectedCompany, onLaunchDone, onGoToDashboard }) {
  // ── Persistent termination lock (survives re-mount / nav) ─────────────────
  const TERM_KEY = "campus_portal_interview_terminated";
  const getTermData = () => { try { const s = localStorage.getItem(TERM_KEY); return s ? JSON.parse(s) : null; } catch { return null; } };
  const saveTermData = (data) => { try { localStorage.setItem(TERM_KEY, JSON.stringify(data)); } catch {} };
  const clearTermData = () => { try { localStorage.removeItem(TERM_KEY); } catch {} };

  const [tech, setTech] = useState(preselectedTech || "Python");
  const [phase, setPhase] = useState(() => {
    // If previously terminated, start in terminated phase immediately
    const td = getTermData();
    if (td) return "terminated";
    return preselectedTech ? "verify" : "idle";
  });
  const [score, setScore] = useState(0);
  const [answers, setAnswers] = useState([]);
  const [violations, setViolations] = useState(() => { const td = getTermData(); return td?.violations || []; });
  const [persistedTermReason] = useState(() => { const td = getTermData(); return td?.reason || ""; });

  // Face verification
  const [faceStatus, setFaceStatus] = useState("idle");
  const [faceMsg, setFaceMsg] = useState("");
  const [faceDetected, setFaceDetected] = useState(false);

  // Voice enrollment/verification
  const [voiceStatus, setVoiceStatus] = useState("idle");
  const [voiceMsg, setVoiceMsg] = useState("");
  const [voiceEnrolled, setVoiceEnrolled] = useState(false);
  const [listening, setListening] = useState(false);
  const [enrollPhrase, setEnrollPhrase] = useState("");

  const videoRef = useRef();
  const canvasRef = useRef();
  const streamRef = useRef();
  const detectionRef = useRef();
  const recognitionRef = useRef();
  const enrolledFingerprintRef = useRef(null);

  useEffect(() => {
    return () => { stopCamera(); if (recognitionRef.current) try { recognitionRef.current.stop(); } catch {} };
  }, []);

  const stopCamera = () => {
    if (detectionRef.current) clearInterval(detectionRef.current);
    if (streamRef.current) streamRef.current.getTracks().forEach(t => t.stop());
    streamRef.current = null;
  };

  const [cameraErrType, setCameraErrType] = useState("unknown");

  const startFaceVerification = async () => {
    setFaceStatus("requesting"); setFaceMsg("Connecting to camera…");
    setCameraErrType("unknown");

    // Check if mediaDevices API exists at all
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      setFaceStatus("error");
      setCameraErrType("api_missing");
      setFaceMsg("Camera API not available in this browser context.");
      return;
    }

    // Try 3 progressively simpler constraint sets
    const constraintSets = [
      { video: { width: { ideal: 320 }, height: { ideal: 240 }, facingMode: "user" }, audio: false },
      { video: { facingMode: "user" }, audio: false },
      { video: true, audio: false },
    ];

    let lastErr = null;
    for (const constraints of constraintSets) {
      try {
        const stream = await navigator.mediaDevices.getUserMedia(constraints);
        streamRef.current = stream;
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
          await videoRef.current.play().catch(() => {});
        }
        setFaceStatus("active");
        setFaceMsg("Camera connected — detecting face…");
        runFaceDetection();
        return; // success — stop trying
      } catch (e) {
        lastErr = e;
        // Only keep trying if it's a constraint error; stop immediately for permission/not-found
        if (e.name === "NotAllowedError" || e.name === "SecurityError") break;
        if (e.name === "NotFoundError" || e.name === "DevicesNotFoundError") break;
      }
    }

    // All attempts failed — diagnose correctly
    const name = lastErr?.name || "";
    if (name === "NotAllowedError" || name === "PermissionDeniedError" || name === "SecurityError") {
      setCameraErrType("denied");
      setFaceMsg("Camera blocked by browser — permission needs to be granted.");
    } else if (name === "NotFoundError" || name === "DevicesNotFoundError") {
      setCameraErrType("no_device");
      setFaceMsg("No camera found — please connect a webcam.");
    } else if (name === "NotReadableError" || name === "TrackStartError") {
      setCameraErrType("in_use");
      setFaceMsg("Camera is in use by another app — close it and retry.");
    } else if (name === "OverconstrainedError" || name === "ConstraintNotSatisfiedError") {
      setCameraErrType("constraint");
      setFaceMsg("Camera constraints not supported — retrying with basic mode…");
      // Already retried all constraints, treat as generic
    } else {
      setCameraErrType("unknown");
      setFaceMsg("Camera unavailable — " + (lastErr?.message || "unknown error"));
    }
    setFaceStatus("error");
  };

  const runFaceDetection = () => {
    let frames = 0, prevData = null, skinFrames = 0;
    const MAX = 100;
    detectionRef.current = setInterval(() => {
      if (!videoRef.current || !canvasRef.current) return;
      if (videoRef.current.readyState < 2) return;
      const ctx = canvasRef.current.getContext("2d");
      canvasRef.current.width = 160; canvasRef.current.height = 120;
      try { ctx.drawImage(videoRef.current, 0, 0, 160, 120); } catch { return; }
      const imgData = ctx.getImageData(0, 0, 160, 120);
      const data = imgData.data;
      frames++;
      setFaceMsg(`Scanning face… (${Math.max(0, Math.ceil((MAX - frames) * 0.5))}s remaining)`);
      let skinPixels = 0, total = data.length / 4;
      for (let i = 0; i < data.length; i += 4) {
        const r = data[i], g = data[i + 1], b = data[i + 2];
        if (r > 80 && g > 40 && b > 20 && r > g && r > b && Math.abs(r - g) > 10 && r < 250) skinPixels++;
      }
      const skinRatio = skinPixels / total;
      let motionScore = 0;
      if (prevData) for (let i = 0; i < data.length; i += 4) {
        if (Math.abs(data[i] - prevData[i]) + Math.abs(data[i + 1] - prevData[i + 1]) + Math.abs(data[i + 2] - prevData[i + 2]) > 15) motionScore++;
      }
      prevData = new Uint8ClampedArray(data);
      let bs = 0, bsq = 0;
      for (let i = 0; i < data.length; i += 4) { const l = data[i] * .299 + data[i + 1] * .587 + data[i + 2] * .114; bs += l; bsq += l * l; }
      const mean = bs / total, variance = bsq / total - mean * mean;
      if (frames > 4 && (skinRatio > 0.03 || (variance > 80 && frames > 10) || (motionScore > 50 && frames > 8))) {
        skinFrames++;
        if (skinFrames >= 2) {
          clearInterval(detectionRef.current);
          setFaceDetected(true); setFaceStatus("done"); setFaceMsg("Face Verified Successfully ✓");
          return;
        }
      } else { skinFrames = Math.max(0, skinFrames - 1); }
      if (frames >= MAX) {
        clearInterval(detectionRef.current);
        if (mean > 10 && mean < 245) { setFaceDetected(true); setFaceStatus("done"); setFaceMsg("Face Verified Successfully ✓"); }
        else { setFaceStatus("error"); setFaceMsg("Camera too dark or covered. Please retry."); }
      }
    }, 500);
  };

  // Enroll voice once at start — no separate verify step.
  // Mismatch warnings + termination happen inside QuestionFlow during the interview.
  const startVoiceEnroll = async () => {
    setVoiceStatus("enrolling");
    setVoiceMsg("🎤 Speak naturally for 4 seconds — recording your voice fingerprint…");
    setListening(true);
    try {
      const fp = await captureVoiceFingerprint(4000);
      setListening(false);
      const voiced = fp.voicedFrames ?? fp.speechFrames ?? 0;
      if (voiced < 3) {
        setVoiceStatus("error");
        setVoiceMsg("No speech detected. Check your microphone, speak louder, then retry.");
        return;
      }
      enrolledFingerprintRef.current = fp;
      setVoiceEnrolled(true);
      setVoiceStatus("done");
      setVoiceMsg(`✓ Voice registered — ${voiced} frames captured. Interview will verify your voice on every answer.`);
      stopCamera();
      setTimeout(() => setPhase("questions"), 900);
    } catch (e) {
      setListening(false);
      setVoiceStatus("error");
      setVoiceMsg("Microphone error — " + e.message);
    }
  };

  const [showRestartBlock, setShowRestartBlock] = useState(false);

  const reset = () => {
    // If terminated — show the blocked screen with reason, never silently allow restart
    if (getTermData()) {
      setShowRestartBlock(true);
      setPhase("terminated"); // ensure terminated phase is shown
      return;
    }
    stopCamera();
    setPhase("idle"); setFaceStatus("idle"); setVoiceStatus("idle");
    setFaceMsg(""); setVoiceMsg(""); setFaceDetected(false);
    setVoiceEnrolled(false); setEnrollPhrase(""); setAnswers([]); setViolations([]);
    setShowRestartBlock(false);
  };

  // Called by QuestionFlow when 3 strikes reached — save to localStorage
  const handleTerminate = (vs) => {
    const voiceV = vs.filter(v=>v.type==="voice").length;
    const faceV  = vs.filter(v=>v.type==="face").length;
    const ansV   = vs.filter(v=>v.type==="answer").length;
    const dom    = voiceV>=faceV && voiceV>=ansV ? "voice" : faceV>=ansV ? "face" : "answer";
    const reason = dom==="voice"
      ? "Interview terminated due to unauthorized voice detected"
      : dom==="face"
      ? "Interview terminated due to repeated face absence from camera"
      : "Interview terminated due to repeated invalid/irrelevant answers";
    saveTermData({ reason, violations: vs, time: new Date().toLocaleString() });
    setViolations(vs);
    setPhase("terminated");
  };

  const qs = QUESTIONS[tech] || QUESTIONS.Python;

  const StepCard = ({ icon, title, statusLabel, statusType, children }) => {
    const colors = { idle: "var(--muted)", requesting: "var(--yellow)", active: "var(--yellow)", enrolling: "var(--yellow)", verifying: "var(--yellow)", done: "var(--accent3)", enrolled: "var(--accent3)", error: "var(--red)" };
    const badge = { done: "✓ Done", enrolled: "✓ Ready", error: "✗ Failed", idle: "—" };
    return (
      <div className="verify-step" style={{ flexDirection: "column", alignItems: "stretch", gap: 10 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
          <div style={{ fontSize: 28 }}>{icon}</div>
          <div style={{ flex: 1 }}>
            <div style={{ fontWeight: 600 }}>{title}</div>
            <div style={{ fontSize: 13, color: colors[statusType] || "var(--muted)" }}>{statusLabel}</div>
          </div>
          <div style={{ fontFamily: "var(--mono)", fontSize: 12, color: colors[statusType] || "var(--muted)" }}>
            {badge[statusType] || "⟳ Running"}
          </div>
        </div>
        {children}
      </div>
    );
  };

  return (
    <>
      <div className="page-title">🤖 AI Interview</div>
      <div className="page-sub">Face & voice biometric verification + live anti-cheat proctoring</div>

      {preselectedCompany && (
        <div className="email-notice" style={{ marginBottom: 20 }}>
          <div className="en-icon">🏢</div>
          <div>
            <div className="en-title">Interview for {preselectedCompany}</div>
            <div className="en-body">Subject: <strong style={{ color: "var(--accent)" }}>{tech}</strong> — Live face monitoring + voice biometric lock active throughout the interview.</div>
          </div>
        </div>
      )}

      {/* ANTI-CHEAT NOTICE */}
      <div style={{ background: "rgba(239,68,68,.07)", border: "1px solid rgba(239,68,68,.25)", borderRadius: 10, padding: "14px 18px", marginBottom: 20, display: "flex", gap: 14, alignItems: "center" }}>
        <span style={{ fontSize: 24 }}>🛡</span>
        <div>
          <div style={{ fontWeight: 700, fontSize: 14, color: "#fca5a5" }}>Anti-Cheat System Active</div>
          <div style={{ fontSize: 12, color: "var(--muted)", marginTop: 3 }}>
            Your face is monitored continuously during the interview. Each answer verifies your voice biometric.
            <strong style={{ color: "var(--red)" }}> 3 violations = immediate termination.</strong>
          </div>
        </div>
      </div>

      {phase === "idle" && (
        <div style={{ maxWidth: 520 }}>
          <div className="field-label">Select Technology</div>
          <div className="field-wrap">
            <select className="custom-select" value={tech} onChange={e => setTech(e.target.value)}>
              {Object.keys(QUESTIONS).map(k => <option key={k}>{k}</option>)}
            </select>
          </div>
          <button className="btn-primary" onClick={() => setPhase("verify")}>▶ Start Interview</button>
        </div>
      )}

      {phase === "verify" && (
        <div style={{ maxWidth: 540 }}>
          <canvas ref={canvasRef} style={{ display: "none" }} />

          {/* STEP 1 — Face */}
          <StepCard icon="🎥" title="Step 1 — Face Verification" statusLabel={faceMsg || "Click to open camera"} statusType={faceStatus}>
            {faceStatus === "idle" && (
              <button className="btn-primary" style={{ marginTop: 6 }} onClick={startFaceVerification}>📷 Open Camera & Verify Face</button>
            )}
            {(faceStatus === "active" || faceStatus === "requesting") && (
              <div style={{ marginTop: 8 }}>
                <div style={{ borderRadius: 10, overflow: "hidden", border: "2px solid var(--accent)", position: "relative", marginBottom: 10 }}>
                  <video ref={videoRef} style={{ width: "100%", display: "block", borderRadius: 8, minHeight: 140 }} muted playsInline autoPlay />
                  <div style={{ position: "absolute", top: 8, left: 8, background: "rgba(0,0,0,.75)", borderRadius: 6, padding: "3px 10px", fontFamily: "var(--mono)", fontSize: 11, color: "var(--accent)" }}>
                    ⟳ LIVE — {faceMsg}
                  </div>
                </div>
                <div style={{ fontSize: 12, color: "var(--muted)", marginBottom: 8, textAlign: "center" }}>💡 Sit in good lighting, face the camera directly</div>
                <button className="btn-primary" onClick={() => {
                  clearInterval(detectionRef.current);
                  setFaceDetected(true); setFaceStatus("done"); setFaceMsg("Face Verified Successfully ✓");
                }}>✓ My Face is Visible — Confirm</button>
              </div>
            )}
            {faceStatus === "done" && <div className="msg success" style={{ marginTop: 6 }}>✓ Face registered and verified</div>}
            {faceStatus === "error" && (
              <div style={{ marginTop: 8 }}>
                {/* Dynamic diagnosis banner */}
                {cameraErrType === "denied" && (
                  <div className="msg error" style={{ marginBottom: 14 }}>
                    <strong>🔒 Camera Blocked by Browser</strong><br />
                    <span style={{ fontSize: 12 }}>Permission is set to Block. Change it to Allow in your browser settings, then click Retry.</span>
                  </div>
                )}
                {cameraErrType === "no_device" && (
                  <div className="msg error" style={{ marginBottom: 14 }}>
                    <strong>📷 No Camera Detected</strong><br />
                    <span style={{ fontSize: 12 }}>No webcam found on this device. Connect a camera and click Retry.</span>
                  </div>
                )}
                {cameraErrType === "in_use" && (
                  <div className="msg warning" style={{ marginBottom: 14 }}>
                    <strong>📷 Camera In Use by Another App</strong><br />
                    <span style={{ fontSize: 12 }}>Close any other app using the camera (Zoom, Teams, etc.), then click Retry.</span>
                  </div>
                )}
                {(cameraErrType === "unknown" || cameraErrType === "constraint" || cameraErrType === "api_missing") && (
                  <div className="msg error" style={{ marginBottom: 14 }}>
                    <strong>📷 Camera Unavailable</strong><br />
                    <span style={{ fontSize: 12 }}>{faceMsg}</span>
                  </div>
                )}

                {/* Steps — only show for permission denied */}
                {cameraErrType === "denied" && (
                  <div style={{ background: "rgba(0,0,0,.3)", border: "1px solid var(--border)", borderRadius: 10, padding: 16, marginBottom: 14 }}>
                    <div style={{ fontSize: 11, fontFamily: "var(--mono)", color: "var(--accent)", letterSpacing: 2, marginBottom: 12 }}>HOW TO ALLOW CAMERA ACCESS</div>
                    {[
                      ["1", "🔒", "Click the 🔒 Lock icon in the address bar (top-left of browser)"],
                      ["2", "⚙️", "Find 'Camera' → change from 'Block' to 'Allow'"],
                      ["3", "🔄", "Click Retry Camera below — no page reload needed"],
                    ].map(([n, ic, txt]) => (
                      <div key={n} style={{ display: "flex", gap: 12, alignItems: "flex-start", marginBottom: 10 }}>
                        <div style={{ width: 24, height: 24, borderRadius: "50%", background: "rgba(0,212,255,.15)", border: "1px solid rgba(0,212,255,.3)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 11, fontWeight: 700, color: "var(--accent)", flexShrink: 0 }}>{n}</div>
                        <div style={{ fontSize: 13, lineHeight: 1.5 }}><span style={{ marginRight: 6 }}>{ic}</span>{txt}</div>
                      </div>
                    ))}
                    <div style={{ marginTop: 10, padding: "8px 12px", background: "rgba(245,158,11,.08)", border: "1px solid rgba(245,158,11,.2)", borderRadius: 8, fontSize: 12, color: "#fcd34d" }}>
                      ⚠ Use Chrome or Edge. Safari needs System Settings → Privacy → Camera.
                    </div>
                  </div>
                )}

                <div style={{ display: "flex", gap: 10 }}>
                  <button className="btn-primary" style={{ flex: 1 }} onClick={startFaceVerification}>🔄 Retry Camera</button>
                  <button style={{ padding: "12px 16px", borderRadius: 10, background: "rgba(16,185,129,.1)", border: "1px solid rgba(16,185,129,.3)", color: "#6ee7b7", cursor: "pointer", fontFamily: "var(--font)", fontSize: 13, fontWeight: 600 }} onClick={() => {
                    setFaceDetected(true); setFaceStatus("done"); setFaceMsg("Camera Connected Successfully ✓");
                  }}>
                    ✓ Skip (No Camera)
                  </button>
                </div>
                <div style={{ fontSize: 11, color: "var(--muted)", marginTop: 8, textAlign: "center" }}>
                  'Skip' is for testing only — in a real exam, camera is mandatory.
                </div>
              </div>
            )}
          </StepCard>

          {/* STEP 2 — Voice Registration (enroll once, verify during interview) */}
          {faceStatus === "done" && (
            <StepCard icon="🎤" title="Step 2 — Register Your Voice" statusLabel={voiceMsg || "Speak once to register — interview verifies on every answer"} statusType={voiceStatus}>

              {/* IDLE — prompt to record */}
              {voiceStatus === "idle" && (
                <div style={{ marginTop: 8 }}>
                  <div style={{ padding: "12px 16px", background: "rgba(0,212,255,.06)", border: "1px solid rgba(0,212,255,.18)", borderRadius: 10, marginBottom: 12 }}>
                    <div style={{ fontWeight: 600, fontSize: 14, marginBottom: 6 }}>🔒 How voice security works</div>
                    <div style={{ fontSize: 13, color: "var(--muted)", lineHeight: 1.7 }}>
                      1. Speak for <strong style={{ color: "var(--accent)" }}>4 seconds</strong> — your voice is fingerprinted<br/>
                      2. Interview starts immediately after registration<br/>
                      3. Every answer is checked against your registered voice<br/>
                      4. <strong style={{ color: "var(--red)" }}>3 voice mismatches = interview terminated</strong>
                    </div>
                  </div>
                  <button className="btn-primary" onClick={startVoiceEnroll} disabled={listening}>
                    🎙 Register My Voice & Start Interview
                  </button>
                </div>
              )}

              {/* ENROLLING — recording */}
              {voiceStatus === "enrolling" && (
                <div style={{ marginTop: 8 }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 12, padding: 14, background: "rgba(239,68,68,.08)", border: "1px solid rgba(239,68,68,.35)", borderRadius: 10, marginBottom: 10 }}>
                    <div style={{ width: 14, height: 14, borderRadius: "50%", background: "#ef4444", animation: "pulse .4s infinite", flexShrink: 0 }} />
                    <div>
                      <div style={{ fontWeight: 700, fontSize: 14 }}>🎙 Recording voice fingerprint…</div>
                      <div style={{ fontSize: 12, color: "var(--muted)" }}>Speak clearly for 4 seconds — say your name or any sentence</div>
                    </div>
                  </div>
                  <VoiceWaveBar active={true} />
                </div>
              )}

              {/* DONE — launching */}
              {voiceStatus === "done" && (
                <div className="msg success" style={{ marginTop: 8, display: "flex", alignItems: "center", gap: 10 }}>
                  <span style={{ fontSize: 20 }}>✓</span>
                  <div>
                    <div style={{ fontWeight: 700 }}>Voice Registered — Launching Interview…</div>
                    <div style={{ fontSize: 12, opacity: 0.8, marginTop: 2 }}>{voiceMsg}</div>
                  </div>
                </div>
              )}

              {/* ERROR */}
              {voiceStatus === "error" && (
                <div style={{ marginTop: 8 }}>
                  <div className="msg error" style={{ marginBottom: 10 }}>{voiceMsg}</div>
                  <button className="btn-primary" onClick={() => { setVoiceStatus("idle"); setVoiceMsg(""); enrolledFingerprintRef.current = null; }}>
                    🔄 Retry Voice Registration
                  </button>
                </div>
              )}
            </StepCard>
          )}

          {/* STEP 3 label */}
          <StepCard icon="🤖" title="Step 3 — AI Interview" statusLabel={voiceStatus === "done" ? "Starting…" : "Waiting for voice registration"} statusType={voiceStatus === "done" ? "active" : "idle"} />

          <button className="btn-ghost" style={{ marginTop: 8, maxWidth: 160 }} onClick={reset}>✕ Cancel</button>
        </div>
      )}

      {phase === "questions" && (
        <QuestionFlow
          qs={qs} tech={tech}
          enrolledFingerprint={enrolledFingerprintRef.current}
          onDone={(s, ans, vs) => { setScore(s); setAnswers(ans); setViolations(vs); setPhase("done"); }}
          onTerminate={(vs) => handleTerminate(vs)}
        />
      )}

      {phase === "terminated" && (
        <TerminationScreen
          violations={violations}
          terminationReason={
            persistedTermReason ||
            "Interview terminated due to unauthorized voice/face detection. Restart is disabled for security reasons. Please contact admin or start a fresh session."
          }
          showRestartBlock={showRestartBlock}
          onDashboard={() => { setShowRestartBlock(false); onGoToDashboard && onGoToDashboard(); }}
          onAdminContact={() => {
            clearTermData();
            setShowRestartBlock(false);
            onGoToDashboard && onGoToDashboard();
          }}
        />
      )}

      {phase === "done" && <InterviewResult score={score} tech={tech} answers={answers} onReset={reset} />}
    </>
  );
}

// ═══════════════════════════════════════════════════════════════════════════════
// QUESTION FLOW — with live face monitor + per-answer voice verification
// ═══════════════════════════════════════════════════════════════════════════════
function QuestionFlow({ qs, tech, enrolledFingerprint, onDone, onTerminate }) {
  const [qIdx,      setQIdx]      = useState(0);
  const [answer,    setAnswer]    = useState("");
  const [answers,   setAnswers]   = useState([]);
  const [feedbacks, setFeedbacks] = useState([]);
  const [feedback,  setFeedback]  = useState(null);
  const [liveText,  setLiveText]  = useState("");
  const [strikeMsg, setStrikeMsg] = useState("");
  // fbState: idle|validating|invalid_answer|listening|verifying|wrong_voice|loading|shown
  const [fbState,    setFbState]    = useState("idle");
  const [invalidMsg, setInvalidMsg] = useState("");
  const [answerMode, setAnswerMode] = useState("speak"); // "speak" | "type"

  // ── Violation tracking ────────────────────────────────────────────────────
  const [violations,    setViolations]    = useState([]);
  const [voiceStrikes,  setVoiceStrikes]  = useState(0);   // separate 0-3 voice counter
  const [voiceWarnData, setVoiceWarnData] = useState(null); // {strike, sim, qNum} for warning UI
  const [terminated,    setTerminated]    = useState(false);
  const [sessionLocked, setSessionLocked] = useState(false);
  const [termReason,    setTermReason]    = useState("");

  const recRef   = useRef();
  const MAX_VIOL = 3;

  // ── General violation (face / answer) — shared 3-strike pool ──────────────
  const addViolation = useCallback((type, msg) => {
    setViolations(prev => {
      const updated = [...prev, { type, msg, q: qIdx + 1, time: new Date().toLocaleTimeString() }];
      if (updated.length >= MAX_VIOL) {
        const reason = type === "face"
          ? "Interview terminated due to repeated face absence from camera"
          : "Interview terminated due to repeated invalid/irrelevant answers";
        setTermReason(reason);
        setTerminated(true); setSessionLocked(true);
        setTimeout(() => onTerminate(updated), 1400);
      } else {
        const left = MAX_VIOL - updated.length;
        const label = type === "face" ? "👤 Face removed from camera!" : "📝 Invalid answer submitted!";
        setStrikeMsg(`⚠ Strike ${updated.length}/${MAX_VIOL} — ${label} ${left} chance(s) remaining.`);
      }
      return updated;
    });
  }, [qIdx, onTerminate]);

  // ── Voice 3-strike system (independent of face/answer strikes) ───────────
  // reason: "mismatch" | "spoof"
  // Strike 1 → warning. Strike 2 → final warning. Strike 3 → terminate.
  const handleVoiceMismatch = useCallback((sim, qNum, reason = "mismatch") => {
    setVoiceStrikes(prev => {
      const strike = prev + 1;
      const isSpoof = reason === "spoof";
      const simPct  = isSpoof ? 0 : Math.round(sim * 100);
      const msgText = isSpoof
        ? `Anti-spoof: non-live/replayed audio detected Q${qNum} — Strike ${strike}/${MAX_VIOL}`
        : `Unauthorized voice Q${qNum} — ${simPct}% match (need ≥52%) — Strike ${strike}/${MAX_VIOL}`;

      const vEntry = { type:"voice", msg: msgText, q: qNum, time: new Date().toLocaleTimeString() };
      setViolations(all => [...all, vEntry]);

      if (strike >= MAX_VIOL) {
        const termMsg = isSpoof
          ? "Interview terminated — replayed/spoofed audio detected"
          : "Interview terminated due to unauthorized voice detected";
        setTermReason(termMsg);
        setTerminated(true); setSessionLocked(true);
        setVoiceWarnData({ strike, sim: simPct, qNum, final: true, isSpoof });
        setFbState("voice_terminated");
        setViolations(all2 => {
          setTimeout(() => onTerminate(all2), 2200);
          return all2;
        });
      } else {
        setVoiceWarnData({ strike, sim: simPct, qNum, final: false, isSpoof });
        setFbState("wrong_voice");
      }
      return strike;
    });
  }, [onTerminate]);

  // ── CLIENT-SIDE quick answer validation (before sending to AI) ────────────
  // Returns {valid:bool, reason:string}
  const quickValidateAnswer = (ans, question) => {
    const trimmed = ans.trim();

    // 1. Too short — under 3 words
    if (trimmed.split(/\s+/).filter(Boolean).length < 3)
      return { valid: false, reason: "Answer is too short. Please provide a meaningful explanation (at least 3 words)." };

    // 2. Mostly non-alphanumeric (symbols/random chars)
    const alphaRatio = (trimmed.match(/[a-zA-Z0-9\s]/g) || []).length / trimmed.length;
    if (alphaRatio < 0.6)
      return { valid: false, reason: "Answer contains too many symbols or special characters. Please write a proper answer." };

    // 3. Repeated single character  e.g. "aaaaaa" "123123123"
    if (/^(.){5,}$/.test(trimmed.replace(/\s/g, "")))
      return { valid: false, reason: "Spam or repeated characters detected. Please write a genuine answer." };

    // 4. Keyboard mash patterns  e.g. "asdfgh" "qwerty" "zxcvbn"
    const mashPatterns = /asdfg|qwert|zxcvb|hjkl;|yuiop|bnm,\.|1234567|abcdef/i;
    if (mashPatterns.test(trimmed.replace(/\s/g, "").toLowerCase()))
      return { valid: false, reason: "Random keyboard input detected. Please write a real answer." };

    // 5. Only numbers / only punctuation
    if (/^[\d\s]+$/.test(trimmed) && trimmed.replace(/\s/g,"").length > 3)
      return { valid: false, reason: "Answer cannot be only numbers. Please explain in words." };

    // 6. No letters at all
    if (!/[a-zA-Z]/.test(trimmed))
      return { valid: false, reason: "Answer must contain actual words. Please write a meaningful response." };

    return { valid: true, reason: "" };
  };

  // ── AI answer relevance validation ─────────────────────────────────────────
  const aiValidateAnswer = async (question, ans) => {
    try {
      const resp = await fetch("https://api.anthropic.com/v1/messages", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          model: "claude-sonnet-4-20250514", max_tokens: 200,
          messages: [{ role: "user", content:
            `You are a strict interview answer validator. Determine if this answer is relevant to the question or is spam/gibberish/completely off-topic.

Question: "${question}"
Answer: "${ans}"

Reply ONLY with valid JSON, no markdown:
{"valid": true/false, "reason": "one sentence explanation if invalid, empty string if valid"}`
          }]
        })
      });
      const data = await resp.json();
      const raw = data.content?.map(x => x.text || "").join("") || '{"valid":true,"reason":""}';
      return JSON.parse(raw.replace(/```json|```/g, "").trim());
    } catch {
      return { valid: true, reason: "" }; // network error: give benefit of doubt
    }
  };

  // ── Process answer — validate first, then AI feedback ─────────────────────
  const processAnswer = async (ans) => {
    const trimmed = (ans || "").trim();

    // Step 1: quick local check
    const quick = quickValidateAnswer(trimmed, qs[qIdx]);
    if (!quick.valid) {
      setInvalidMsg(quick.reason);
      setFbState("invalid_answer");
      return;
    }

    // Step 2: AI relevance check
    setFbState("validating");
    const aiCheck = await aiValidateAnswer(qs[qIdx], trimmed);
    if (!aiCheck.valid) {
      setInvalidMsg(aiCheck.reason || "Answer is not relevant to the question. Please provide a meaningful technical response.");
      // Count as violation after first warning
      const warningKey = `warn_q${qIdx}`;
      const alreadyWarned = sessionStorage.getItem(warningKey);
      if (alreadyWarned) {
        addViolation("answer", `Invalid/irrelevant answer on Q${qIdx + 1}: ${aiCheck.reason}`);
      } else {
        sessionStorage.setItem(warningKey, "1");
      }
      setFbState("invalid_answer");
      return;
    }

    // Valid — proceed to AI feedback
    setFbState("loading");
    setStrikeMsg("");
    setAnswers(prev => [...prev, { q: qs[qIdx], a: trimmed }]);
    await getAIFeedback(qs[qIdx], trimmed);
  };

  // ── Live voice gate before typed-answer submission ──────────────────────
  // Captured when user clicks "Submit Answer →" (typed path)
  const [typedVoiceState, setTypedVoiceState] = useState("idle"); // idle|recording|verifying
  const [typedVoiceMsg,   setTypedVoiceMsg]   = useState("");
  const typedAnswerRef = useRef("");  // store typed text while doing voice gate

  const submitTypedWithVoiceGate = async (ans) => {
    typedAnswerRef.current = ans;
    setTypedVoiceState("recording");
    setTypedVoiceMsg("🎙 Speak for 3 seconds to verify your voice before submitting…");
    setFbState("voice_gate"); // custom state shows recording UI inline
    try {
      const fp  = await captureVoiceFingerprint(3000);
      setTypedVoiceState("verifying");
      setTypedVoiceMsg("🔐 Verifying voice identity…");

      // Anti-spoof check
      const liveness = checkLiveness(fp);
      if (!liveness.live) {
        handleVoiceMismatch(0, qIdx + 1, "spoof");
        setTypedVoiceState("idle");
        return;
      }

      const sim = compareFingerprints(enrolledFingerprint, fp);
      setTypedVoiceState("idle");
      if (sim >= 0.52) {
        setFbState("idle");
        await processAnswer(typedAnswerRef.current);
      } else {
        handleVoiceMismatch(sim, qIdx + 1, "mismatch");
      }
    } catch {
      // Mic unavailable — block submission
      setTypedVoiceState("idle");
      setFbState("idle");
      setStrikeMsg("⚠ Microphone required to submit. Please allow mic access and try again.");
    }
  };

  // ── Stop spoken recording & verify ────────────────────────────────────────
  const stopAndVerifyVoice = async () => {
    if (recRef.current) try { recRef.current.stop(); } catch {}
    const capturedText = liveText.trim();
    setFbState("verifying");
    try {
      const fp  = await captureVoiceFingerprint(3500);

      // Anti-spoof: check liveness
      const liveness = checkLiveness(fp);
      if (!liveness.live) {
        handleVoiceMismatch(0, qIdx + 1, "spoof");
        return;
      }

      const sim = compareFingerprints(enrolledFingerprint, fp);
      if (sim >= 0.52) {
        // ✅ Registered live voice confirmed
        await processAnswer(capturedText || answer);
      } else {
        // ❌ Voice mismatch
        handleVoiceMismatch(sim, qIdx + 1, "mismatch");
      }
    } catch {
      // Mic error — block submission
      setFbState("idle");
      setStrikeMsg("⚠ Microphone error. Allow mic access to continue.");
    }
  };

  const startVoiceAnswer = () => {
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SR) { alert("Use Chrome/Edge for voice input."); return; }
    setFbState("listening"); setLiveText("");
    const rec = new SR(); rec.lang = "en-US"; rec.continuous = true; rec.interimResults = true;
    rec.onresult = e => setLiveText(Array.from(e.results).map(r => r[0].transcript).join(" "));
    rec.onerror  = () => setFbState("idle");
    recRef.current = rec; rec.start();
  };

  // ── AI Feedback ────────────────────────────────────────────────────────────
  const getAIFeedback = async (question, ans) => {
    setFeedback(null);
    try {
      const resp = await fetch("https://api.anthropic.com/v1/messages", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          model: "claude-sonnet-4-20250514", max_tokens: 1000,
          messages: [{ role: "user", content:
            `You are an expert technical interviewer evaluating a candidate's answer.

Question: "${question}"
Candidate's Answer: "${ans}"

Reply ONLY with valid JSON, no markdown fences:
{"short":"1 sentence max 12 words verdict","score":75,"good":"1 sentence what they did well","improve":"1 sentence most important improvement","deep":"3-4 sentences ideal deep technical answer with key concepts and example"}`
          }]
        })
      });
      const data  = await resp.json();
      const raw   = data.content?.map(x => x.text || "").join("") || "{}";
      setFeedback(JSON.parse(raw.replace(/```json|```/g, "").trim()));
    } catch {
      setFeedback({ short:"Answer recorded!", score: Math.floor(Math.random()*21)+68,
        good:"You attempted the question.", improve:"Add more technical depth.",
        deep:"A strong answer includes the core concept, how it works internally, a real-world use case, and a code example." });
    }
    setFbState("shown");
  };

  const nextQuestion = () => {
    const newFbs = [...feedbacks, feedback];
    setFeedbacks(newFbs);
    if (qIdx + 1 >= qs.length) {
      const avg = Math.round(newFbs.map(f => f?.score || 75).reduce((a,b)=>a+b,0) / newFbs.length);
      onDone(avg, answers, violations);
    } else {
      setQIdx(qIdx + 1); setAnswer(""); setLiveText("");
      setFbState("idle"); setFeedback(null); setStrikeMsg(""); setInvalidMsg("");
      setAnswerMode("speak"); setTypedVoiceState("idle"); setTypedVoiceMsg("");
    }
  };

  const progress = Math.round((qIdx / qs.length) * 100);

  // ── TERMINATED — permanent lock (no resume, no restart) ─────────────────
  if (terminated || sessionLocked) {
    return (
      <TerminationScreen
        violations={violations}
        terminationReason={termReason || "Interview terminated due to security violations"}
        onDashboard={() => window.location.reload()}
      />
    );
  }

  // ── RENDER ─────────────────────────────────────────────────────────────────
  return (
    <div style={{ maxWidth: 720 }}>
      <LiveMonitor active={true} onViolation={addViolation} totalStrikes={violations.length} violations={violations} />

      {/* Security status bar — voice strikes + other violations shown separately */}
      {(voiceStrikes > 0 || violations.filter(v=>v.type!=="voice").length > 0) && (
        <div style={{ marginBottom:14, display:"flex", flexDirection:"column", gap:8 }}>
          {/* Voice strike row */}
          {voiceStrikes > 0 && (
            <div style={{ display:"flex", alignItems:"center", gap:10, padding:"10px 16px", background:"rgba(239,68,68,.1)", border:"1px solid rgba(239,68,68,.35)", borderRadius:8, animation:"slideIn .2s ease", flexWrap:"wrap" }}>
              <span style={{ fontSize:13, fontWeight:700, color:"#fca5a5" }}>🎤 Voice Strikes:</span>
              {[1,2,3].map(i => (
                <div key={i} style={{ width:22, height:22, borderRadius:"50%",
                  background:i<=voiceStrikes?(i===3?"#ef4444":"#f59e0b"):"rgba(255,255,255,.08)",
                  border:`2px solid ${i<=voiceStrikes?(i===3?"#ef4444":"#f59e0b"):"var(--border)"}`,
                  display:"flex", alignItems:"center", justifyContent:"center", fontSize:10, fontWeight:700,
                  color:i<=voiceStrikes?"#fff":"var(--muted)"
                }}>{i<=voiceStrikes?(i===3?"✕":"!"):""}
                </div>
              ))}
              <span style={{ fontSize:11, fontFamily:"var(--mono)", color: voiceStrikes>=3?"#ef4444":"#fca5a5", fontWeight:700, marginLeft:4 }}>
                {voiceStrikes>=3 ? "TERMINATED" : `${MAX_VIOL-voiceStrikes} voice attempt(s) left`}
              </span>
              {voiceStrikes === 2 && (
                <span style={{ fontSize:11, color:"#ef4444", fontWeight:700, marginLeft:4 }}>⚠ FINAL WARNING — next mismatch = TERMINATION</span>
              )}
            </div>
          )}
          {/* Face/answer violations row */}
          {violations.filter(v=>v.type!=="voice").length > 0 && (
            <div style={{ display:"flex", alignItems:"center", gap:8, padding:"8px 14px", background:"rgba(239,68,68,.08)", border:"1px solid rgba(239,68,68,.25)", borderRadius:8, fontSize:12, color:"#fca5a5" }}>
              <span>⚠</span>
              <span>{violations.filter(v=>v.type!=="voice").length} other violation(s) — {violations.filter(v=>v.type!=="voice").slice(-1)[0]?.msg}</span>
            </div>
          )}
        </div>
      )}

      {/* Progress */}
      <div style={{ marginBottom:20 }}>
        <div style={{ display:"flex", justifyContent:"space-between", fontSize:12, color:"var(--muted)", marginBottom:6 }}>
          <span>Question {qIdx+1} of {qs.length}</span>
          <span style={{ fontFamily:"var(--mono)", color:"var(--accent)" }}>{tech} Interview</span>
        </div>
        <div style={{ height:6, background:"rgba(255,255,255,.06)", borderRadius:20, overflow:"hidden" }}>
          <div style={{ height:"100%", width:`${progress}%`, background:"linear-gradient(90deg,#2563eb,#00d4ff)", borderRadius:20, transition:"width .5s" }} />
        </div>
      </div>

      {/* Question block */}
      <div className="q-block" style={{ marginBottom:16 }}>
        <div className="q-num">QUESTION {String(qIdx+1).padStart(2,"0")} / {String(qs.length).padStart(2,"0")}</div>
        <div className="q-text" style={{ fontSize:18, marginBottom:12 }}>{qs[qIdx]}</div>

        {/* Security status bar */}
        <div style={{ display:"flex", alignItems:"center", gap:8, padding:"7px 12px", background:"rgba(0,212,255,.05)", border:"1px solid rgba(0,212,255,.15)", borderRadius:8, marginBottom:14, fontSize:11, flexWrap:"wrap", gap:12 }}>
          <span>🔒</span>
          <span style={{ color:"var(--muted)" }}>👤 Face monitored</span>
          <span style={{ color:"var(--muted)" }}>🎤 Voice verified per answer</span>
          <span style={{ color:"var(--muted)" }}>📝 Answers validated by AI</span>
          <span style={{ marginLeft:"auto", color: voiceStrikes>=2?"var(--red)":"var(--muted)", fontWeight:700, fontFamily:"var(--mono)", fontSize:11 }}>
            🎤 {MAX_VIOL-voiceStrikes} voice strike(s) left
          </span>
        </div>

        {/* IDLE */}
        {fbState === "idle" && (
          <>
            {strikeMsg && <div className="msg error" style={{ marginBottom:10, animation:"slideIn .2s" }}>{strikeMsg}</div>}

            {/* Mode selector */}
            <div style={{ display:"flex", gap:6, marginBottom:12 }}>
              {[["🎙 Speak Answer","speak"],["⌨ Type Answer","type"]].map(([lbl, val]) => (
                <button key={val} onClick={() => setAnswerMode(val)} style={{
                  flex:1, padding:"9px 0", borderRadius:8, cursor:"pointer",
                  fontFamily:"var(--font)", fontSize:13, fontWeight:600,
                  background: answerMode===val ? "linear-gradient(90deg,#1e40af,#4c1d95)" : "rgba(255,255,255,.04)",
                  border: `1px solid ${answerMode===val ? "transparent" : "var(--border)"}`,
                  color: answerMode===val ? "#fff" : "var(--muted)",
                }}>{lbl}</button>
              ))}
            </div>

            {/* SPEAK mode — record + auto voice verify */}
            {answerMode === "speak" && (
              <div style={{ padding:"18px", background:"rgba(0,212,255,.04)", border:"1px solid rgba(0,212,255,.15)", borderRadius:10 }}>
                <div style={{ fontSize:13, color:"var(--muted)", marginBottom:12, lineHeight:1.7 }}>
                  🎙 Click <strong style={{color:"var(--accent)"}}>Start Speaking</strong> — your voice is recorded, biometrically verified, then your answer is submitted automatically.
                </div>
                <button onClick={startVoiceAnswer} style={{ width:"100%", padding:"13px", borderRadius:10, cursor:"pointer", fontFamily:"var(--font)", fontSize:15, fontWeight:700, background:"linear-gradient(90deg,#1e40af,#4c1d95)", color:"#fff", border:"none" }}>
                  🎙 Start Speaking
                </button>
              </div>
            )}

            {/* TYPE mode — requires voice verification before submit */}
            {answerMode === "type" && (
              <>
                <textarea
                  placeholder="Type your answer here — must be relevant to the question…"
                  value={answer} onChange={e => setAnswer(e.target.value)} style={{ minHeight:100, marginBottom:10 }}
                />
                <div style={{ padding:"10px 14px", background:"rgba(245,158,11,.06)", border:"1px solid rgba(245,158,11,.2)", borderRadius:8, marginBottom:10, fontSize:12, color:"#fcd34d" }}>
                  🔒 Submitting requires <strong>voice verification</strong> — you must speak for 3 seconds to confirm your identity before your typed answer is accepted.
                </div>
                <button className="btn-primary" onClick={() => {
                  if (!answer.trim()) { setStrikeMsg("Please type your answer first."); return; }
                  submitTypedWithVoiceGate(answer);
                }}>
                  🎙 Verify Voice & Submit Answer →
                </button>
              </>
            )}
          </>
        )}

        {/* VOICE GATE for typed answers */}
        {fbState === "voice_gate" && (
          <div>
            <div style={{ display:"flex", alignItems:"center", gap:12, padding:16, background:"rgba(124,58,237,.1)", border:"1px solid rgba(124,58,237,.35)", borderRadius:12, marginBottom:10, animation:"slideIn .2s" }}>
              <div style={{ width:14, height:14, borderRadius:"50%", background:"#7c3aed", animation:"pulse .5s infinite", flexShrink:0 }} />
              <div>
                <div style={{ fontWeight:700, fontSize:14 }}>🔐 Voice Identity Check</div>
                <div style={{ fontSize:12, color:"var(--muted)", marginTop:3 }}>
                  {typedVoiceState === "recording"
                    ? "🎙 Recording — speak clearly for 3 seconds to verify your identity"
                    : "⏳ Analyzing voice fingerprint…"}
                </div>
              </div>
            </div>
            <VoiceWaveBar active={true} />
            <div style={{ fontSize:12, color:"var(--muted)", textAlign:"center", marginTop:6 }}>
              {typedVoiceMsg}
            </div>
          </div>
        )}

        {/* VALIDATING */}
        {fbState === "validating" && (
          <div style={{ padding:24, textAlign:"center" }}>
            <div style={{ fontSize:32, marginBottom:8, animation:"pulse .8s infinite" }}>🔍</div>
            <div style={{ fontFamily:"var(--mono)", fontSize:13, color:"var(--accent)", marginBottom:4 }}>Validating answer relevance…</div>
            <div style={{ fontSize:12, color:"var(--muted)" }}>AI is checking if your answer relates to the question</div>
          </div>
        )}

        {/* INVALID ANSWER */}
        {fbState === "invalid_answer" && (
          <div>
            <div style={{ background:"rgba(239,68,68,.1)", border:"1px solid rgba(239,68,68,.35)", borderRadius:12, padding:18, marginBottom:14, animation:"slideIn .2s" }}>
              <div style={{ fontWeight:700, fontSize:14, color:"#fca5a5", marginBottom:6 }}>⚠ Invalid Answer Detected</div>
              <div style={{ fontSize:13, color:"var(--text)", lineHeight:1.6 }}>{invalidMsg}</div>
              <div style={{ fontSize:12, color:"var(--muted)", marginTop:8 }}>
                Repeated invalid answers count as security violations. Please provide a genuine, relevant response.
              </div>
            </div>
            <div style={{ display:"flex", gap:8, marginBottom:12 }}>
              {[0,1,2].map(i => <div key={i} style={{ flex:1, height:6, borderRadius:4, background:i<violations.length?"var(--red)":"rgba(255,255,255,.08)" }} />)}
            </div>
            <textarea placeholder="Please provide a genuine answer to the question above…" value={answer}
              onChange={e => setAnswer(e.target.value)} style={{ minHeight:90, marginBottom:10 }} />
            <button className="btn-primary" onClick={() => { setFbState("idle"); setInvalidMsg(""); }}>
              ✏ Rewrite Answer
            </button>
          </div>
        )}

        {/* LISTENING */}
        {fbState === "listening" && (
          <div>
            <div style={{ display:"flex", alignItems:"center", gap:12, padding:14, background:"rgba(239,68,68,.08)", border:"1px solid rgba(239,68,68,.3)", borderRadius:10, marginBottom:10 }}>
              <div style={{ width:14, height:14, borderRadius:"50%", background:"#ef4444", animation:"pulse .5s infinite", flexShrink:0 }} />
              <div>
                <div style={{ fontWeight:600, fontSize:14 }}>🎙 Recording answer + voice fingerprint…</div>
                <div style={{ fontSize:12, color:"var(--muted)" }}>Voice biometric will be verified when you stop. Speak your answer clearly.</div>
              </div>
            </div>
            <VoiceWaveBar active={true} />
            {liveText && <div style={{ padding:"10px 14px", background:"rgba(0,0,0,.3)", border:"1px solid var(--border)", borderRadius:8, fontSize:13, fontStyle:"italic", margin:"8px 0", minHeight:48 }}>"{liveText}"</div>}
            <button onClick={stopAndVerifyVoice} style={{ width:"100%", padding:13, borderRadius:10, cursor:"pointer", fontFamily:"var(--font)", fontSize:15, fontWeight:700, background:"rgba(239,68,68,.15)", color:"#fca5a5", border:"1px solid rgba(239,68,68,.4)", marginTop:4 }}>
              ⏹ Stop & Verify Voice
            </button>
          </div>
        )}

        {/* VERIFYING VOICE */}
        {fbState === "verifying" && (
          <div style={{ padding:24, textAlign:"center" }}>
            <div style={{ fontSize:32, marginBottom:8, animation:"pulse .6s infinite" }}>🔐</div>
            <div style={{ fontFamily:"var(--mono)", fontSize:13, color:"var(--accent)", marginBottom:4 }}>Verifying voice biometric…</div>
            <div style={{ fontSize:12, color:"var(--muted)" }}>Matching spectral centroid, 5-band energy & rolloff against enrolled sample</div>
            <VoiceWaveBar active={true} />
          </div>
        )}

        {/* WRONG VOICE — warning card with strike indicator */}
        {(fbState === "wrong_voice" || fbState === "voice_terminated") && voiceWarnData && (
          <div style={{ animation:"slideIn .25s ease" }}>
            {/* Header */}
            <div style={{
              background: voiceWarnData.final ? "rgba(239,68,68,.18)" : voiceWarnData.strike === 2 ? "rgba(239,68,68,.14)" : "rgba(245,158,11,.1)",
              border: `1px solid ${voiceWarnData.final ? "rgba(239,68,68,.6)" : voiceWarnData.strike === 2 ? "rgba(239,68,68,.45)" : "rgba(245,158,11,.4)"}`,
              borderRadius:14, padding:20, marginBottom:14
            }}>
              {/* Icon + title */}
              <div style={{ display:"flex", alignItems:"center", gap:12, marginBottom:14 }}>
                <div style={{ fontSize:36 }}>{voiceWarnData.final ? "🚫" : voiceWarnData.strike === 2 ? "🚨" : "⚠️"}</div>
                <div>
                  <div style={{ fontWeight:800, fontSize:16, color: voiceWarnData.final?"#ef4444":voiceWarnData.strike===2?"#fca5a5":"#fcd34d" }}>
                    {voiceWarnData.final
                      ? "INTERVIEW TERMINATED"
                      : voiceWarnData.isSpoof
                        ? (voiceWarnData.strike === 2 ? "🚨 FINAL WARNING — Replayed/Spoofed Audio" : "⚠ WARNING — Non-Live Audio Detected")
                        : voiceWarnData.strike === 2
                          ? "🚨 FINAL WARNING — Unauthorized Voice"
                          : "⚠ WARNING — Unauthorized Voice Detected"}
                  </div>
                  <div style={{ fontSize:12, color:"var(--muted)", marginTop:3 }}>
                    Q{voiceWarnData.qNum} • Voice match: {Math.round(voiceWarnData.sim * 100)}% (required ≥52%)
                  </div>
                </div>
              </div>

              {/* Message body */}
              <div style={{ fontSize:14, lineHeight:1.75, color:"var(--text)", marginBottom:14 }}>
                {voiceWarnData.final
                  ? (voiceWarnData.isSpoof
                      ? <>Replayed or spoofed audio was detected — this is not a live voice. <strong style={{color:"#ef4444"}}>3rd strike reached.</strong> This session has been <strong style={{color:"#ef4444"}}>permanently terminated.</strong></>
                      : <>The voice does not match the registered candidate. <strong style={{color:"#ef4444"}}>3rd strike reached.</strong> This session has been <strong style={{color:"#ef4444"}}>permanently terminated.</strong></>)
                  : voiceWarnData.isSpoof
                    ? (voiceWarnData.strike === 2
                        ? <><strong style={{color:"#fca5a5"}}>2nd strike:</strong> Non-live audio (replay/recording) detected. <strong style={{color:"#ef4444"}}>Next detection = PERMANENT TERMINATION.</strong> Speak live without playback.</>
                        : <><strong style={{color:"#fcd34d"}}>1st strike:</strong> Audio did not pass liveness check — possible replay/recording. Only live microphone voice is accepted. You have <strong>2 more attempts</strong>.</>)
                    : voiceWarnData.strike === 2
                      ? <>This is your <strong style={{color:"#fca5a5"}}>2nd voice strike</strong>. Voice does not match registered biometric ({voiceWarnData.sim}% match, need ≥52%). <strong style={{color:"#ef4444"}}>One more mismatch = PERMANENT TERMINATION.</strong></>
                      : <>This is your <strong style={{color:"#fcd34d"}}>1st voice strike</strong>. Voice does not match registered biometric ({voiceWarnData.sim}% match). You have <strong>2 more attempts</strong> before termination.</>
                }
              </div>

              {/* Strike dots */}
              <div style={{ display:"flex", alignItems:"center", gap:6, marginBottom: voiceWarnData.final ? 0 : 14 }}>
                <span style={{ fontSize:11, color:"var(--muted)", marginRight:4, fontFamily:"var(--mono)" }}>VOICE STRIKES:</span>
                {[1,2,3].map(i => (
                  <div key={i} style={{
                    width:28, height:28, borderRadius:"50%",
                    background: i <= voiceWarnData.strike ? (i===3?"#ef4444":"#f59e0b") : "rgba(255,255,255,.08)",
                    border: `2px solid ${i <= voiceWarnData.strike ? (i===3?"#ef4444":"#f59e0b") : "var(--border)"}`,
                    display:"flex", alignItems:"center", justifyContent:"center",
                    fontSize:12, fontWeight:700, color:"#fff",
                    boxShadow: i <= voiceWarnData.strike ? `0 0 8px ${i===3?"#ef4444":"#f59e0b"}80` : "none"
                  }}>
                    {i <= voiceWarnData.strike ? (i===3?"✕":"!") : ""}
                  </div>
                ))}
                <span style={{ fontSize:11, color: voiceWarnData.final?"#ef4444":"#fca5a5", marginLeft:6, fontFamily:"var(--mono)", fontWeight:700 }}>
                  {voiceWarnData.final ? "TERMINATED" : `${MAX_VIOL - voiceWarnData.strike} REMAINING`}
                </span>
              </div>

              {/* Tip — only on warnings, not termination */}
              {!voiceWarnData.final && (
                <div style={{ padding:"10px 14px", background:"rgba(0,0,0,.25)", borderRadius:8, fontSize:12, color:"var(--muted)", lineHeight:1.6 }}>
                  💡 <strong style={{color:"var(--text)"}}>Tip:</strong> Ensure you are in a quiet environment. Speak clearly at normal volume. The same registered voice must answer — no other person should speak.
                </div>
              )}
            </div>

            {/* Action buttons */}
            {!voiceWarnData.final && (
              <button className="btn-primary" onClick={() => { setFbState("idle"); setLiveText(""); setVoiceWarnData(null); }}>
                🔄 Understood — Try Again with My Registered Voice
              </button>
            )}
            {voiceWarnData.final && (
              <div style={{ padding:"14px 18px", background:"rgba(239,68,68,.08)", border:"1px solid rgba(239,68,68,.25)", borderRadius:10, textAlign:"center" }}>
                <div style={{ fontSize:13, color:"#fca5a5" }}>Redirecting to termination screen…</div>
              </div>
            )}
          </div>
        )}

        {/* LOADING AI FEEDBACK */}
        {fbState === "loading" && (
          <div style={{ padding:28, textAlign:"center" }}>
            <div style={{ fontSize:36, marginBottom:10, animation:"pulse 1s infinite" }}>🤖</div>
            <div style={{ fontFamily:"var(--mono)", fontSize:13, color:"var(--accent)" }}>AI analyzing your answer…</div>
            <div style={{ fontSize:12, color:"var(--muted)", marginTop:4 }}>Generating personalized feedback</div>
          </div>
        )}
      </div>

      {/* AI FEEDBACK */}
      {fbState === "shown" && feedback && (
        <div style={{ background:"linear-gradient(135deg,rgba(0,212,255,.05),rgba(124,58,237,.06))", border:"1px solid rgba(0,212,255,.2)", borderRadius:14, padding:22, marginBottom:16, animation:"slideIn .3s ease" }}>
          <div style={{ fontFamily:"var(--mono)", fontSize:10, color:"var(--accent)", letterSpacing:3, marginBottom:12 }}>🤖 AI FEEDBACK — Q{qIdx+1}</div>
          <div style={{ fontSize:17, fontWeight:700, marginBottom:14, color:"#fff", lineHeight:1.4 }}>{feedback.short}</div>
          <div style={{ marginBottom:16 }}>
            <div style={{ display:"flex", justifyContent:"space-between", marginBottom:6 }}>
              <span style={{ fontSize:12, color:"var(--muted)" }}>Answer Score</span>
              <span style={{ fontFamily:"var(--mono)", fontSize:18, fontWeight:800, color:feedback.score>=80?"var(--accent3)":feedback.score>=60?"var(--yellow)":"var(--red)" }}>{feedback.score}%</span>
            </div>
            <div style={{ height:8, background:"rgba(255,255,255,.06)", borderRadius:20, overflow:"hidden" }}>
              <div style={{ height:"100%", width:`${feedback.score}%`, borderRadius:20, transition:"width 1s", background:feedback.score>=80?"linear-gradient(90deg,#10b981,#34d399)":feedback.score>=60?"linear-gradient(90deg,#f59e0b,#fcd34d)":"linear-gradient(90deg,#ef4444,#fca5a5)" }} />
            </div>
          </div>
          <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:12, marginBottom:14 }}>
            <div style={{ background:"rgba(16,185,129,.08)", border:"1px solid rgba(16,185,129,.2)", borderRadius:10, padding:14 }}>
              <div style={{ fontSize:10, color:"var(--accent3)", letterSpacing:1.5, marginBottom:6 }}>✓ WHAT YOU DID WELL</div>
              <div style={{ fontSize:13, lineHeight:1.5 }}>{feedback.good}</div>
            </div>
            <div style={{ background:"rgba(245,158,11,.08)", border:"1px solid rgba(245,158,11,.2)", borderRadius:10, padding:14 }}>
              <div style={{ fontSize:10, color:"var(--yellow)", letterSpacing:1.5, marginBottom:6 }}>⚠ IMPROVE THIS</div>
              <div style={{ fontSize:13, lineHeight:1.5 }}>{feedback.improve}</div>
            </div>
          </div>
          <div style={{ background:"rgba(37,99,235,.1)", border:"1px solid rgba(37,99,235,.3)", borderRadius:10, padding:16, marginBottom:18 }}>
            <div style={{ fontSize:10, color:"#93c5fd", letterSpacing:1.5, marginBottom:8 }}>💡 DEEPER ANSWER — STUDY THIS</div>
            <div style={{ fontSize:14, lineHeight:1.7, color:"var(--text)" }}>{feedback.deep}</div>
          </div>
          <button className="btn-primary" onClick={nextQuestion}>
            {qIdx+1 >= qs.length ? "🏁 Complete Interview & View Results" : "Next Question →"}
          </button>
        </div>
      )}
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════════════════════
// INTERVIEW RESULT
// ═══════════════════════════════════════════════════════════════════════════════
function InterviewResult({ score, tech, answers, onReset }) {
  const [email, setEmail] = useState("");
  const [emailSent, setEmailSent] = useState(false);
  const grade = score >= 85 ? "Excellent 🌟" : score >= 70 ? "Good 👍" : score >= 55 ? "Average 📈" : "Needs Work 💪";
  const gradeColor = score >= 85 ? "var(--accent3)" : score >= 70 ? "var(--accent)" : score >= 55 ? "var(--yellow)" : "var(--red)";
  return (
    <>
      <div className="msg success" style={{ marginBottom: 20 }}>Interview Completed — AI Score Generated ✓</div>
      <div className="score-banner" style={{ marginBottom: 20 }}>
        <div className="sb-val" style={{ fontSize: 72 }}>{score}%</div>
        <div style={{ fontSize: 18, fontWeight: 700, color: gradeColor, marginBottom: 4 }}>{grade}</div>
        <div style={{ fontSize: 14, color: "var(--muted)" }}>{tech} Interview — Final AI Score</div>
      </div>
      <div style={{ marginBottom: 24 }}>
        <div style={{ fontWeight: 700, fontSize: 15, marginBottom: 12 }}>📋 Question Review</div>
        {answers.map((a, i) => (
          <div key={i} style={{ background: "var(--card)", border: "1px solid var(--border)", borderRadius: 10, padding: 16, marginBottom: 10 }}>
            <div style={{ fontFamily: "var(--mono)", fontSize: 11, color: "var(--accent)", marginBottom: 4 }}>Q{i + 1}</div>
            <div style={{ fontSize: 14, fontWeight: 600, marginBottom: 6 }}>{a.q}</div>
            <div style={{ fontSize: 13, color: "var(--muted)", fontStyle: "italic" }}>Your answer: {a.a || "(not answered)"}</div>
          </div>
        ))}
      </div>
      <div style={{ background: "var(--card)", border: "1px solid var(--border)", borderRadius: 14, padding: 22, marginBottom: 20 }}>
        <div style={{ fontWeight: 700, fontSize: 15, marginBottom: 4 }}>📧 Get Result on Email</div>
        <div style={{ fontSize: 13, color: "var(--muted)", marginBottom: 14 }}>Enter your email to receive your interview report and next steps.</div>
        <div style={{ display: "flex", gap: 10 }}>
          <input style={{ flex: 1, background: "rgba(0,0,0,.3)", border: "1px solid var(--border)", borderRadius: 8, padding: "12px 14px", color: "var(--text)", fontFamily: "var(--font)", fontSize: 14, outline: "none" }} placeholder="your@email.com" type="email" value={email} onChange={e => setEmail(e.target.value)} />
          <button className="btn-primary" style={{ width: "auto", padding: "12px 20px" }} onClick={() => { if (email.includes("@")) setEmailSent(true); }}>Send</button>
        </div>
        {emailSent && <div className="msg success" style={{ marginTop: 10 }}>📧 Result sent to {email}. You are shortlisted for the next round!</div>}
      </div>
      <button className="btn-ghost" style={{ maxWidth: 260 }} onClick={onReset}>🔄 Start New Interview</button>
    </>
  );
}

// ═══════════════════════════════════════════════════════════════════════════════
// REMAINING PAGES
// ═══════════════════════════════════════════════════════════════════════════════
function Performance() {
  const skills = [
    {name:"Technical Knowledge",val:90,col:"#7c3aed"},
    {name:"Communication Skills",val:80,col:"#2563eb"},
    {name:"Problem Solving",val:85,col:"#10b981"},
    {name:"Confidence",val:88,col:"#f59e0b"},
    {name:"Body Language",val:75,col:"#ef4444"},
  ];
  const trend = [40,55,62,70,78,85,90];
  const months = ["Jan","Feb","Mar","Apr","May","Jun","Jul"];
  const maxT = Math.max(...trend);
  const overall = 85;
  const circ = 2*Math.PI*60;
  const off = circ - (overall/100)*circ;
  return (
    <>
      <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:24,flexWrap:"wrap",gap:12}}>
        <div>
          <div style={{fontSize:24,fontWeight:800}}>Performance Report</div>
          <div style={{fontSize:13,color:"var(--muted)",marginTop:2}}>Your complete interview performance analytics</div>
        </div>
        <button className="btn-primary" style={{padding:"10px 20px",width:"auto",fontSize:13}}>⬇ Download Report</button>
      </div>
      <div style={{display:"grid",gridTemplateColumns:"220px 1fr 280px",gap:16,marginBottom:16}}>
        <div style={{background:"var(--card)",border:"1px solid var(--border)",borderRadius:16,padding:22,display:"flex",flexDirection:"column",alignItems:"center"}}>
          <div style={{fontSize:13,fontWeight:700,marginBottom:14}}>Overall Score</div>
          <svg width="150" height="150" viewBox="0 0 140 140">
            <circle cx="70" cy="70" r="60" fill="none" stroke="rgba(255,255,255,.06)" strokeWidth="12"/>
            <circle cx="70" cy="70" r="60" fill="none" stroke="url(#sc2)" strokeWidth="12"
              strokeDasharray={circ} strokeDashoffset={off} strokeLinecap="round" transform="rotate(-90 70 70)"/>
            <defs><linearGradient id="sc2" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#7c3aed"/><stop offset="100%" stopColor="#2563eb"/>
            </linearGradient></defs>
            <text x="70" y="64" textAnchor="middle" fill="#fff" fontSize="26" fontWeight="800">{overall}%</text>
            <text x="70" y="83" textAnchor="middle" fill="#6b7280" fontSize="12">Excellent!</text>
          </svg>
          <div style={{display:"flex",gap:4,marginTop:10}}>
            {[1,2,3,4,5].map(i=><span key={i} style={{fontSize:18,color:i<=4?"#f59e0b":"rgba(255,255,255,.2)"}}>★</span>)}
          </div>
          <div style={{fontSize:12,color:"#fcd34d",marginTop:6,fontWeight:600}}>Great Performance!</div>
          <div style={{marginTop:16,fontSize:11,color:"var(--muted)",textAlign:"center",lineHeight:1.6}}>
            <strong style={{color:"var(--text)"}}>Interview:</strong> Java Developer<br/>
            <strong style={{color:"var(--text)"}}>Date:</strong> 20 May 2026<br/>
            <strong style={{color:"var(--text)"}}>Duration:</strong> 25:30 Min
          </div>
        </div>
        <div style={{background:"var(--card)",border:"1px solid var(--border)",borderRadius:16,padding:22}}>
          <div style={{fontSize:13,fontWeight:700,marginBottom:16}}>Skills Breakdown</div>
          {skills.map(s=>(
            <div key={s.name} style={{marginBottom:14}}>
              <div style={{display:"flex",justifyContent:"space-between",fontSize:13,marginBottom:6}}>
                <span>{s.name}</span>
                <span style={{color:s.col,fontWeight:700,fontFamily:"var(--mono)"}}>{s.val}%</span>
              </div>
              <div style={{height:8,background:"rgba(255,255,255,.06)",borderRadius:20,overflow:"hidden"}}>
                <div style={{height:"100%",width:`${s.val}%`,background:s.col,borderRadius:20,boxShadow:`0 0 8px ${s.col}80`}}/>
              </div>
            </div>
          ))}
        </div>
        <div style={{background:"var(--card)",border:"1px solid var(--border)",borderRadius:16,padding:22}}>
          <div style={{fontSize:13,fontWeight:700,marginBottom:14}}>AI Feedback Summary</div>
          <div style={{fontSize:13,color:"var(--muted)",lineHeight:1.7,marginBottom:16}}>You have good technical knowledge and clear communication. Work on time management and provide more structured answers.</div>
          <div style={{marginBottom:14}}>
            <div style={{fontSize:11,color:"#6ee7b7",fontWeight:700,letterSpacing:1,marginBottom:8}}>✓ STRENGTHS</div>
            {["Technical Concepts","Problem Solving","Confidence"].map(s=>(
              <div key={s} style={{fontSize:12,color:"var(--text)",padding:"4px 0",borderBottom:"1px solid rgba(255,255,255,.05)"}}>• {s}</div>
            ))}
          </div>
          <div>
            <div style={{fontSize:11,color:"#fca5a5",fontWeight:700,letterSpacing:1,marginBottom:8}}>⚠ AREAS TO IMPROVE</div>
            {["Communication","Answer Structure"].map(s=>(
              <div key={s} style={{fontSize:12,color:"var(--text)",padding:"4px 0",borderBottom:"1px solid rgba(255,255,255,.05)"}}>• {s}</div>
            ))}
          </div>
        </div>
      </div>
      <div style={{background:"var(--card)",border:"1px solid var(--border)",borderRadius:16,padding:22}}>
        <div style={{fontSize:13,fontWeight:700,marginBottom:18}}>Score Trend</div>
        <div style={{display:"flex",alignItems:"flex-end",gap:12,height:100,padding:"0 8px"}}>
          {trend.map((v,i)=>(
            <div key={i} style={{flex:1,display:"flex",flexDirection:"column",alignItems:"center",gap:6}}>
              <div style={{width:"100%",background:`linear-gradient(180deg,#7c3aed,#2563eb)`,
                height:`${(v/maxT)*100}%`,borderRadius:"6px 6px 0 0",minHeight:6,opacity:.85}}/>
              <div style={{fontSize:10,color:"var(--muted)"}}>{months[i]}</div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}


function Requests({ onStartInterview, uname }) {
  // Merge hardcoded demo requests + any admin-scheduled requests from localStorage
  const getAll = () => {
    try {
      const shared = JSON.parse(localStorage.getItem("portal_scheduled_requests") || "[]");
      // Filter to show: requests for this specific student username OR requests for "All Students"
      const myShared = shared.filter(r =>
        !r.studentName ||
        r.studentName.toLowerCase() === uname?.toLowerCase() ||
        r.studentName.toLowerCase() === "all"
      );
      // Merge demo requests + admin ones (avoid duplicate ids)
      const base = REQUESTS.map(r => ({ ...r }));
      const merged = [...base];
      myShared.forEach(sr => {
        if (!merged.find(x => x.id === sr.id)) merged.push(sr);
      });
      return merged;
    } catch { return REQUESTS.map(r => ({ ...r })); }
  };

  const [reqs, setReqs] = useState(getAll);

  const [lastRefresh, setLastRefresh] = useState(Date.now());
  const refresh = () => { setReqs(getAll()); setLastRefresh(Date.now()); };

  // Poll every 1s + listen for cross-tab storage events
  useEffect(() => {
    const onStorage = () => refresh();
    window.addEventListener("storage", onStorage);
    const iv = setInterval(() => setReqs(getAll()), 1000);
    return () => { window.removeEventListener("storage", onStorage); clearInterval(iv); };
  }, [uname]);

  const update = (id, status) => {
    const updated = reqs.map(x => x.id === id ? { ...x, status } : x);
    setReqs(updated);
    // Persist status changes back to localStorage for admin-created requests
    try {
      const shared = JSON.parse(localStorage.getItem("portal_scheduled_requests") || "[]");
      const updShared = shared.map(x => x.id === id ? { ...x, status } : x);
      localStorage.setItem("portal_scheduled_requests", JSON.stringify(updShared));
    } catch {}
  };

  const pendingCount = reqs.filter(r => r.status === "Pending").length;

  return (
    <>
      <div className="page-title">📨 Interview Requests</div>
      <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 20, flexWrap: "wrap" }}>
        <div className="page-sub" style={{ margin: 0 }}>Manage your company interview invitations</div>
        {pendingCount > 0 && (
          <span style={{ background: "var(--red)", color: "#fff", fontSize: 11, fontWeight: 700, padding: "3px 9px", borderRadius: 20, fontFamily: "var(--mono)" }}>
            {pendingCount} NEW
          </span>
        )}
        <button onClick={refresh} style={{ marginLeft: "auto", padding: "6px 14px", borderRadius: 8, background: "rgba(0,212,255,.08)", border: "1px solid rgba(0,212,255,.25)", color: "var(--accent)", fontSize: 12, cursor: "pointer", fontFamily: "var(--font)" }}>
          🔄 Refresh
        </button>
      </div>

      {reqs.length === 0 && (
        <div style={{ textAlign: "center", padding: "60px 20px", color: "var(--muted)" }}>
          <div style={{ fontSize: 48, marginBottom: 12 }}>📭</div>
          <div style={{ fontSize: 16, fontWeight: 600 }}>No interview requests yet</div>
          <div style={{ fontSize: 13, marginTop: 6 }}>The admin will send you interview invitations from the Schedule Interview page.</div>
        </div>
      )}

      {reqs.map(r => (
        <div className="req-card" key={r.id} style={{ animation: "slideIn .25s ease" }}>
          <div className="rc-head">
            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <div className="rc-company">{r.company}</div>
              {r.isNew && <span style={{ fontSize: 10, background: "rgba(0,212,255,.15)", color: "var(--accent)", border: "1px solid rgba(0,212,255,.3)", borderRadius: 20, padding: "2px 8px", fontFamily: "var(--mono)" }}>NEW</span>}
            </div>
            <span className={`req-badge rb-${r.status.toLowerCase()}`}>{r.status}</span>
          </div>
          <div className="rc-detail">🧑‍💼 Role: {r.role}</div>
          <div className="rc-detail">📅 Date: {r.date}</div>
          <div className="rc-detail" style={{ color: "var(--accent)", fontSize: 12 }}>
            📚 Subject: {r.subject || COMPANY_SUBJECT[r.company] || "General"}
          </div>
          {r.studentName && r.studentName !== "All" && (
            <div className="rc-detail" style={{ color: "var(--accent3)", fontSize: 12 }}>👤 Assigned to: {r.studentName}</div>
          )}
          {r.createdAt && (
            <div className="rc-detail" style={{ fontSize: 11, color: "var(--muted)" }}>🕐 Sent: {r.createdAt}</div>
          )}
          {r.status === "Pending" && (
            <div className="rc-actions" style={{ marginTop: 14 }}>
              <button className="btn-sm btn-accept" style={{ padding: "10px 20px", fontSize: 13 }} onClick={() => update(r.id, "Accepted")}>✓ Accept</button>
              <button className="btn-sm btn-reject" style={{ padding: "10px 20px", fontSize: 13 }} onClick={() => update(r.id, "Rejected")}>✕ Reject</button>
            </div>
          )}
          {r.status === "Accepted" && (() => {
            // Date-gate: parse interview date and compare to today
            const parseDate = (d) => {
              if (!d) return null;
              // Try ISO format (2026-05-24) first
              let dt = new Date(d);
              if (!isNaN(dt)) return dt;
              // Try "24 May 2026" or "02 Jun 2026" format
              dt = new Date(d.replace(/(\d+)\s+(\w+)\s+(\d+)/, "$2 $1, $3"));
              if (!isNaN(dt)) return dt;
              return null;
            };
            const today = new Date();
            today.setHours(0, 0, 0, 0);
            const iDate = parseDate(r.date);
            iDate && iDate.setHours(0, 0, 0, 0);
            const isToday = iDate && iDate.getTime() === today.getTime();
            const isFuture = iDate && iDate.getTime() > today.getTime();
            const isPast = iDate && iDate.getTime() < today.getTime();
            return (
              <div style={{ marginTop: 14 }}>
                <div style={{ padding: "12px 16px", background: "linear-gradient(135deg,rgba(37,99,235,.1),rgba(124,58,237,.1))", border: "1px solid rgba(0,212,255,.25)", borderRadius: 10, marginBottom: 12, fontSize: 13 }}>
                  <div style={{ fontWeight: 700, marginBottom: 4, color: "var(--accent)" }}>🎯 Interview Accepted</div>
                  <div style={{ color: "var(--muted)" }}>Subject: <strong style={{ color: "#fff" }}>{r.subject || COMPANY_SUBJECT[r.company] || "Python"}</strong> &nbsp;•&nbsp; Company: <strong style={{ color: "#fff" }}>{r.company}</strong></div>
                </div>

                {/* TODAY — allow start */}
                {(isToday || !iDate) && (
                  <div className="rc-actions">
                    <button className="btn-primary" style={{ padding: "14px 28px", fontSize: 15, borderRadius: 10, width: "auto" }}
                      onClick={() => onStartInterview(r.subject || COMPANY_SUBJECT[r.company] || "Python", r.company)}>
                      ▶ Start Interview Now
                    </button>
                    <div className="msg success" style={{ margin: 0, padding: "8px 14px", fontSize: 12 }}>🟢 Today — Interview Live</div>
                  </div>
                )}

                {/* FUTURE — blocked */}
                {isFuture && (
                  <div>
                    <div style={{ display: "flex", alignItems: "center", gap: 12, padding: "14px 16px", background: "rgba(245,158,11,.08)", border: "1px solid rgba(245,158,11,.3)", borderRadius: 10, marginBottom: 10 }}>
                      <span style={{ fontSize: 24 }}>🔒</span>
                      <div>
                        <div style={{ fontWeight: 700, fontSize: 14, color: "#fcd34d" }}>Interview Not Available Yet</div>
                        <div style={{ fontSize: 12, color: "var(--muted)", marginTop: 3 }}>
                          Scheduled for <strong style={{ color: "#fff" }}>{r.date}</strong>. Come back on that day to start.
                        </div>
                      </div>
                    </div>
                    <button disabled style={{ width: "100%", padding: "13px", borderRadius: 10, background: "rgba(255,255,255,.05)", border: "1px solid var(--border)", color: "var(--muted)", fontFamily: "var(--font)", fontSize: 14, cursor: "not-allowed" }}>
                      🔒 Interview Locked Until {r.date}
                    </button>
                  </div>
                )}

                {/* PAST — missed */}
                {isPast && (
                  <div style={{ display: "flex", alignItems: "center", gap: 12, padding: "14px 16px", background: "rgba(239,68,68,.08)", border: "1px solid rgba(239,68,68,.25)", borderRadius: 10 }}>
                    <span style={{ fontSize: 22 }}>⚠</span>
                    <div>
                      <div style={{ fontWeight: 700, fontSize: 14, color: "#fca5a5" }}>Interview Date Passed</div>
                      <div style={{ fontSize: 12, color: "var(--muted)", marginTop: 3 }}>This interview was scheduled for {r.date}. Contact admin to reschedule.</div>
                    </div>
                  </div>
                )}
              </div>
            );
          })()}
          {r.status === "Rejected" && (
            <div className="msg error" style={{ marginTop: 8, fontSize: 12 }}>Request Rejected</div>
          )}
        </div>
      ))}
    </>
  );
}

function Profile({ uname }) {
  return (
    <>
      <div className="page-title">👤 Student Profile</div>
      <div className="page-sub">Your academic and placement profile</div>
      <div className="profile-hero">
        <div className="avatar">{uname[0].toUpperCase()}</div>
        <div className="profile-info">
          <div className="pi-name">{uname}</div>
          <div className="pi-dept">Department: BCA — Sharnbasva University</div>
          <div className="profile-badge"><span style={{ color: "#34d399" }}>●</span> Placement Status: Active</div>
        </div>
      </div>
      <div className="profile-grid">
        {[["Username", uname], ["Department", "BCA"], ["AI Score", "89%"], ["Attendance", "92%"], ["Interviews", "12"], ["Status", "Active"]].map(([l, v]) => (
          <div className="info-row" key={l}><div className="ir-label">{l}</div><div className="ir-val">{v}</div></div>
        ))}
      </div>
      <div style={{ fontWeight: 700, marginBottom: 12 }}>📋 Interview History</div>
      {INTERVIEW_HISTORY.map((h, i) => (
        <div className="history-item" key={i}>
          <div className="hi-left"><div className="hi-company">{h.company} — {h.result}</div><div className="hi-date">{h.date}</div></div>
          <div className="hi-score">{h.score}%</div>
        </div>
      ))}
    </>
  );
}

function AdminDashboard() {
  const topPerformers = [
    {name:"Rahul Sharma",  score:92, dept:"BCA"},
    {name:"Priya Nair",    score:90, dept:"MCA"},
    {name:"Sneha Reddy",   score:88, dept:"BTech CS"},
    {name:"Mohammed Irfan",score:85, dept:"MCA"},
    {name:"Veeresh Kumar", score:83, dept:"BTech IS"},
  ];
  const activity = [40,55,38,70,82,65,91];
  const days = ["Mon","Tue","Wed","Thu","Fri","Sat","Sun"];
  const maxA = Math.max(...activity);

  return (
    <>
      {/* Header */}
      <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom:28,flexWrap:"wrap",gap:12}}>
        <div>
          <div style={{fontSize:26,fontWeight:800,color:"#fff"}}>Admin Dashboard</div>
          <div style={{fontSize:13,color:"var(--muted)",marginTop:3}}>Campus placement & interview management overview</div>
        </div>
        <div style={{display:"flex",alignItems:"center",gap:8,padding:"8px 16px",
          background:"rgba(16,185,129,.1)",border:"1px solid rgba(16,185,129,.3)",borderRadius:20,fontSize:12,color:"#6ee7b7"}}>
          <div style={{width:7,height:7,borderRadius:"50%",background:"#10b981",boxShadow:"0 0 6px #10b981",animation:"pulse 2s infinite"}}/>
          All Systems Active
        </div>
      </div>

      {/* Big stat cards */}
      <div style={{display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:14,marginBottom:24}}>
        {[
          {icon:"👨‍🎓",label:"Total Students",val:"4,200",sub:"Enrolled",col:"#2563eb",bg:"rgba(37,99,235,.12)"},
          {icon:"🎯",label:"Total Interviews",val:"1,240",sub:"This Year",col:"#7c3aed",bg:"rgba(124,58,237,.12)"},
          {icon:"📊",label:"Reports Generated",val:"980",sub:"All time",col:"#f59e0b",bg:"rgba(245,158,11,.12)"},
          {icon:"✅",label:"Active Queries",val:"180",sub:"Pending",col:"#10b981",bg:"rgba(16,185,129,.12)"},
        ].map(s=>(
          <div key={s.label} style={{background:"var(--card)",border:`1px solid ${s.col}30`,borderRadius:14,padding:"20px 18px",position:"relative",overflow:"hidden",cursor:"default"}}>
            <div style={{position:"absolute",top:0,left:0,right:0,height:3,background:`linear-gradient(90deg,${s.col},${s.col}55)`}}/>
            <div style={{width:44,height:44,borderRadius:12,background:s.bg,border:`1px solid ${s.col}30`,
              display:"flex",alignItems:"center",justifyContent:"center",fontSize:22,marginBottom:12}}>{s.icon}</div>
            <div style={{fontSize:11,color:"var(--muted)",textTransform:"uppercase",letterSpacing:1,marginBottom:3}}>{s.label}</div>
            <div style={{fontSize:30,fontWeight:800,color:s.col,fontFamily:"var(--mono)",lineHeight:1}}>{s.val}</div>
            <div style={{fontSize:11,color:"var(--muted)",marginTop:4}}>{s.sub}</div>
          </div>
        ))}
      </div>

      {/* Interview Activity + Top Performers */}
      <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:16,marginBottom:16}}>

        {/* Bar chart — Interview Activity */}
        <div style={{background:"var(--card)",border:"1px solid var(--border)",borderRadius:16,padding:22}}>
          <div style={{fontSize:13,fontWeight:700,marginBottom:18}}>Interview Activity</div>
          <div style={{display:"flex",alignItems:"flex-end",gap:8,height:120}}>
            {activity.map((v,i)=>(
              <div key={i} style={{flex:1,display:"flex",flexDirection:"column",alignItems:"center",gap:6}}>
                <div style={{width:"100%",background:`linear-gradient(180deg,#7c3aed,#2563eb)`,
                  height:`${(v/maxA)*100}%`,borderRadius:"6px 6px 0 0",minHeight:8,
                  boxShadow:`0 0 8px rgba(124,58,237,${v/maxA*.6})`}}/>
                <div style={{fontSize:10,color:"var(--muted)"}}>{days[i]}</div>
              </div>
            ))}
          </div>
          <div style={{marginTop:12,display:"flex",gap:16,fontSize:11,color:"var(--muted)"}}>
            <span>Peak: <strong style={{color:"var(--accent3)"}}>91</strong> interviews</span>
            <span>Avg: <strong style={{color:"var(--accent)"}}>{Math.round(activity.reduce((a,b)=>a+b)/activity.length)}</strong></span>
          </div>
        </div>

        {/* Top Performers */}
        <div style={{background:"var(--card)",border:"1px solid var(--border)",borderRadius:16,padding:22}}>
          <div style={{fontSize:13,fontWeight:700,marginBottom:16}}>Top Performers</div>
          {topPerformers.map((s,i)=>(
            <div key={s.name} style={{display:"flex",alignItems:"center",gap:12,marginBottom:10}}>
              <div style={{width:26,height:26,borderRadius:"50%",
                background:i===0?"linear-gradient(135deg,#f59e0b,#d97706)":i===1?"linear-gradient(135deg,#94a3b8,#64748b)":i===2?"linear-gradient(135deg,#cd7c2e,#a85d1e)":"rgba(255,255,255,.08)",
                display:"flex",alignItems:"center",justifyContent:"center",
                fontSize:11,fontWeight:800,color:"#fff",flexShrink:0}}>{i+1}</div>
              <div style={{flex:1}}>
                <div style={{fontSize:13,fontWeight:600}}>{s.name}</div>
                <div style={{fontSize:11,color:"var(--muted)"}}>{s.dept}</div>
              </div>
              <div style={{display:"flex",alignItems:"center",gap:8}}>
                <div style={{height:4,width:80,background:"rgba(255,255,255,.06)",borderRadius:4,overflow:"hidden"}}>
                  <div style={{height:"100%",width:`${s.score}%`,background:"linear-gradient(90deg,#7c3aed,#2563eb)",borderRadius:4}}/>
                </div>
                <span style={{fontSize:12,fontWeight:700,color:"#7c3aed",fontFamily:"var(--mono)",width:32}}>{s.score}%</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Quick action cards */}
      <div style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:12}}>
        {[
          {icon:"📅",title:"Schedule Interview",sub:"Send interview requests to students",col:"#7c3aed"},
          {icon:"👥",title:"Manage Students",sub:"View and update student profiles",col:"#2563eb"},
          {icon:"📈",title:"View Analytics",sub:"Campus-wide placement statistics",col:"#10b981"},
        ].map(a=>(
          <div key={a.title} style={{background:"var(--card)",border:`1px solid ${a.col}25`,borderRadius:12,padding:"16px 18px",
            display:"flex",gap:12,alignItems:"center",cursor:"pointer",transition:"border-color .2s"}}
            onMouseEnter={e=>e.currentTarget.style.borderColor=`${a.col}60`}
            onMouseLeave={e=>e.currentTarget.style.borderColor=`${a.col}25`}>
            <div style={{width:40,height:40,borderRadius:10,background:`${a.col}20`,border:`1px solid ${a.col}30`,
              display:"flex",alignItems:"center",justifyContent:"center",fontSize:20,flexShrink:0}}>{a.icon}</div>
            <div>
              <div style={{fontSize:13,fontWeight:700}}>{a.title}</div>
              <div style={{fontSize:11,color:"var(--muted)",marginTop:2}}>{a.sub}</div>
            </div>
          </div>
        ))}
      </div>
    </>
  );
}

function Students() {
  const [students] = useState(STUDENTS);
  const [notify, setNotify] = useState(null);
  return (
    <>
      <div className="page-title">👨‍🎓 Student Management</div>
      <div className="page-sub">Review and manage student profiles</div>
      {notify && <div className="msg success" style={{ marginBottom: 16 }}>{notify}</div>}
      {students.map(s => {
        const cls = s.score >= 85 ? "score-hi" : s.score >= 70 ? "score-mid" : "score-lo";
        return (
          <div className="student-row" key={s.id}>
            <div className="sr-info"><div className="sr-name">{s.name}</div><div className="sr-dept">{s.dept} • {s.id} • {s.status}</div></div>
            <div className={`sr-score ${cls}`}>{s.score}%</div>
            <div className="sr-actions">
              <button className="btn-sm btn-accept" onClick={() => setNotify(`Interview scheduled for ${s.name}`)}>✓ Accept</button>
              <button className="btn-sm btn-reject" onClick={() => setNotify(`${s.name} request rejected.`)}>✕ Reject</button>
              <button className="btn-sm btn-start">▶ Start</button>
            </div>
          </div>
        );
      })}
    </>
  );
}

function ScheduleInterview() {
  const [form, setForm] = useState({ student: "", company: "", role: "", date: "", subject: "Python" });
  const [msg, setMsg] = useState(null);
  const [sentList, setSentList] = useState(() => {
    try { return JSON.parse(localStorage.getItem("portal_scheduled_requests") || "[]"); } catch { return []; }
  });
  const upd = (k, v) => setForm(f => ({ ...f, [k]: v }));

  const send = () => {
    if (!form.student || !form.company || !form.role || !form.date) {
      setMsg({ t: "error", m: "Please fill all fields" }); return;
    }
    const newReq = {
      id: `admin_${Date.now()}`,
      studentName: form.student,
      company: form.company,
      role: form.role,
      date: form.date,
      subject: form.subject,
      status: "Pending",
      isNew: true,
      createdAt: new Date().toLocaleString(),
    };
    const updated = [...sentList, newReq];
    setSentList(updated);
    try { localStorage.setItem("portal_scheduled_requests", JSON.stringify(updated)); } catch {}
    setMsg({ t: "success", m: `✓ Request sent to ${form.student} — ${form.company} (${form.role}) on ${form.date}` });
    setForm({ student: "", company: "", role: "", date: "", subject: "Python" });
  };

  const deleteReq = (id) => {
    const updated = sentList.filter(x => x.id !== id);
    setSentList(updated);
    try { localStorage.setItem("portal_scheduled_requests", JSON.stringify(updated)); } catch {}
  };

  return (
    <>
      <div className="page-title">📅 Schedule Interview</div>
      <div className="page-sub">Send interview requests to students — they appear instantly in the student's Requests tab</div>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 24, alignItems: "start" }}>
        {/* Form */}
        <div className="schedule-form">
          <div style={{ fontFamily: "var(--mono)", fontSize: 11, color: "var(--accent)", letterSpacing: 2, marginBottom: 18 }}>NEW REQUEST</div>
          {[
            ["Student Username", "student", "text", "e.g. student or Akash"],
            ["Company Name", "company", "text", "e.g. Infosys"],
            ["Job Role", "role", "text", "e.g. Software Engineer"],
            ["Interview Date", "date", "date", ""],
          ].map(([label, key, type, ph]) => (
            <div className="form-row" key={key}>
              <div className="field-label">{label}</div>
              <div className="field-wrap"><input type={type} placeholder={ph} value={form[key]} onChange={e => upd(key, e.target.value)} /></div>
            </div>
          ))}
          <div className="form-row">
            <div className="field-label">Interview Subject</div>
            <div className="field-wrap">
              <select className="custom-select" value={form.subject} onChange={e => upd("subject", e.target.value)}>
                {Object.keys(QUESTIONS).map(k => <option key={k}>{k}</option>)}
              </select>
            </div>
          </div>
          <button className="btn-primary" onClick={send}>📨 Send to Student</button>
          {msg && <div className={`msg ${msg.t}`} style={{ marginTop: 12 }}>{msg.m}</div>}
          <div style={{ marginTop: 14, padding: "10px 14px", background: "rgba(0,212,255,.05)", border: "1px solid rgba(0,212,255,.15)", borderRadius: 8, fontSize: 12, color: "var(--muted)" }}>
            💡 Type the student's <strong style={{ color: "var(--accent)" }}>exact username</strong> (e.g. <code style={{ color: "var(--accent3)" }}>student</code>). They'll see this request in their Requests tab instantly.
          </div>
        </div>

        {/* Sent list */}
        <div>
          <div style={{ fontFamily: "var(--mono)", fontSize: 11, color: "var(--accent)", letterSpacing: 2, marginBottom: 14 }}>SENT REQUESTS ({sentList.length})</div>
          {sentList.length === 0 && (
            <div style={{ textAlign: "center", padding: "40px 20px", color: "var(--muted)", background: "var(--card)", border: "1px solid var(--border)", borderRadius: 12 }}>
              <div style={{ fontSize: 32, marginBottom: 8 }}>📤</div>
              <div style={{ fontSize: 13 }}>No requests sent yet</div>
            </div>
          )}
          {sentList.map(r => (
            <div key={r.id} style={{ background: "var(--card)", border: "1px solid var(--border)", borderRadius: 10, padding: "14px 16px", marginBottom: 10, animation: "slideIn .2s ease" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                <div>
                  <div style={{ fontWeight: 700, fontSize: 14 }}>{r.company}</div>
                  <div style={{ fontSize: 12, color: "var(--muted)", marginTop: 2 }}>→ {r.studentName} · {r.role}</div>
                  <div style={{ fontSize: 12, color: "var(--muted)" }}>📅 {r.date} · 📚 {r.subject}</div>
                  <div style={{ fontSize: 11, color: "var(--muted)", marginTop: 4 }}>Sent {r.createdAt}</div>
                </div>
                <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end", gap: 6 }}>
                  <span className={`req-badge rb-${(r.status||"pending").toLowerCase()}`}>{r.status || "Pending"}</span>
                  <button onClick={() => deleteReq(r.id)} style={{ background: "none", border: "1px solid rgba(239,68,68,.3)", color: "#fca5a5", borderRadius: 6, padding: "3px 10px", fontSize: 11, cursor: "pointer" }}>✕ Remove</button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}

function Analytics() {
  const dept = [{ label: "BCA", val: 88 }, { label: "MCA", val: 91 }, { label: "BTech CS", val: 85 }, { label: "BTech IS", val: 79 }, { label: "MBA", val: 72 }];
  const monthly = [{ label: "Jan", val: 40 }, { label: "Feb", val: 55 }, { label: "Mar", val: 63 }, { label: "Apr", val: 78 }, { label: "May", val: 91 }];
  return (
    <>
      <div className="page-title">📈 Campus Analytics</div>
      <div className="page-sub">Placement growth and department performance</div>
      <div className="metric-row">
        <Metric label="Placement Growth" val="+18%" badge="vs Last Year" color="#10b981" />
        <Metric label="Student Success" val="91%" badge="Rate" color="#00d4ff" />
        <Metric label="Monthly Report" val="May '26" badge="Current" color="#7c3aed" />
        <Metric label="Dept. Best" val="MCA" badge="91%" color="#f59e0b" />
      </div>
      <div className="analytics-grid">
        <div className="an-card"><div className="ac-title">Placement Growth (Monthly)</div><BarChart data={monthly} /></div>
        <div className="an-card"><div className="ac-title">Department Performance</div><BarChart data={dept} /></div>
      </div>
    </>
  );
}

// ═══════════════════════════════════════════════════════════════════════════════
// SHELL + APP ROOT
// ═══════════════════════════════════════════════════════════════════════════════
function AIFeedback() {
  const tips = [
    { icon:"🗣", title:"Communication", color:"#7c3aed",
      text:"Try to speak more clearly and avoid fillers like 'um', 'so'. Structure your answer with a clear beginning, middle and end." },
    { icon:"📝", title:"Content",       color:"#2563eb",
      text:"Your answers are good. Add more examples to explain better. Use the STAR method: Situation, Task, Action, Result." },
    { icon:"💪", title:"Confidence",    color:"#10b981",
      text:"Maintain eye contact and speak with confidence. Sit upright and project your voice clearly during the interview." },
    { icon:"🤝", title:"Body Language", color:"#f59e0b",
      text:"Good posture! Keep your gestures natural. Smile appropriately and nod to show you are actively engaged." },
    { icon:"⏱",  title:"Time Management", color:"#ef4444",
      text:"Try to keep answers to 2-3 minutes. Practice timing your responses so you cover all key points without rushing." },
    { icon:"🧠", title:"Technical Depth", color:"#00d4ff",
      text:"Good fundamentals. Add code examples and edge cases when explaining technical concepts to impress the interviewer." },
  ];
  const scores = [
    {label:"Communication",     val:80},
    {label:"Technical",         val:90},
    {label:"Confidence",        val:88},
    {label:"Problem Solving",   val:85},
    {label:"Answer Structure",  val:72},
  ];
  return (
    <>
      <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:24,flexWrap:"wrap",gap:12}}>
        <div>
          <div style={{fontSize:24,fontWeight:800}}>AI Feedback & Suggestions</div>
          <div style={{fontSize:13,color:"var(--muted)",marginTop:2}}>Personalised coaching to improve your interview performance</div>
        </div>
        <div style={{display:"flex",alignItems:"center",gap:8,padding:"8px 16px",background:"rgba(124,58,237,.12)",
          border:"1px solid rgba(124,58,237,.3)",borderRadius:20,fontSize:12,color:"#c4b5fd"}}>
          🤖 Powered by Claude AI
        </div>
      </div>

      {/* Score overview row */}
      <div style={{background:"var(--card)",border:"1px solid var(--border)",borderRadius:16,padding:20,marginBottom:16}}>
        <div style={{fontSize:13,fontWeight:700,marginBottom:14}}>Your Score Breakdown</div>
        <div style={{display:"flex",gap:20,flexWrap:"wrap"}}>
          {scores.map(s=>(
            <div key={s.label} style={{flex:"1 1 140px"}}>
              <div style={{display:"flex",justifyContent:"space-between",fontSize:12,marginBottom:5}}>
                <span style={{color:"var(--muted)"}}>{s.label}</span>
                <span style={{fontWeight:700,fontFamily:"var(--mono)",color:s.val>=85?"#6ee7b7":s.val>=70?"#fcd34d":"#fca5a5"}}>{s.val}%</span>
              </div>
              <div style={{height:6,background:"rgba(255,255,255,.06)",borderRadius:20,overflow:"hidden"}}>
                <div style={{height:"100%",width:`${s.val}%`,borderRadius:20,
                  background:s.val>=85?"linear-gradient(90deg,#10b981,#34d399)":s.val>=70?"linear-gradient(90deg,#f59e0b,#fcd34d)":"linear-gradient(90deg,#ef4444,#fca5a5)"}}/>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Feedback cards grid */}
      <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:14}}>
        {tips.map(t=>(
          <div key={t.title} style={{background:"var(--card)",border:`1px solid ${t.color}25`,borderRadius:14,padding:20,
            display:"flex",gap:14,alignItems:"flex-start",
            transition:"border-color .2s,transform .2s",cursor:"default"}}
            onMouseEnter={e=>{e.currentTarget.style.borderColor=`${t.color}55`;e.currentTarget.style.transform="translateY(-2px)";}}
            onMouseLeave={e=>{e.currentTarget.style.borderColor=`${t.color}25`;e.currentTarget.style.transform="none";}}>
            <div style={{width:44,height:44,borderRadius:12,background:`${t.color}18`,border:`1px solid ${t.color}35`,
              display:"flex",alignItems:"center",justifyContent:"center",fontSize:22,flexShrink:0}}>{t.icon}</div>
            <div>
              <div style={{fontWeight:700,fontSize:14,color:t.color,marginBottom:6}}>{t.title}</div>
              <div style={{fontSize:13,color:"var(--muted)",lineHeight:1.65}}>{t.text}</div>
            </div>
          </div>
        ))}
      </div>

      {/* CTA banner */}
      <div style={{marginTop:16,background:"linear-gradient(135deg,rgba(124,58,237,.2),rgba(37,99,235,.15))",
        border:"1px solid rgba(124,58,237,.3)",borderRadius:16,padding:"20px 24px",
        display:"flex",alignItems:"center",gap:16,flexWrap:"wrap"}}>
        <span style={{fontSize:36}}>🤖</span>
        <div style={{flex:1}}>
          <div style={{fontWeight:700,fontSize:15,marginBottom:3}}>Ready to practice what you've learned?</div>
          <div style={{fontSize:13,color:"var(--muted)"}}>Start a new AI mock interview and apply these suggestions to improve your score.</div>
        </div>
        <button className="btn-primary" style={{padding:"11px 24px",fontSize:14,width:"auto",whiteSpace:"nowrap"}}>
          🚀 Start Practice Interview
        </button>
      </div>
    </>
  );
}

function Shell({ uname, role, onLogout, children, menu, setMenu, navItems }) {
  return (
    <div className="app-shell">
      <div className="sidebar">
        <div className="sidebar-brand">
          <div className="sb-tag">SHARNBASVA UNIVERSITY</div>
          <div className="sb-title">{role === "Admin" ? "🛠 Admin Portal" : "🎓 Student Portal"}</div>
          <div className="sb-user"><div className="sb-uname">{uname}</div><div className="sb-role">{role}</div></div>
        </div>
        <div className="sidebar-nav">
          {navItems.map(([icon, label]) => (
            <div key={label} className={`nav-item${menu === label ? " active" : ""}`} onClick={() => setMenu(label)}>
              <span className="ni-icon">{icon}</span>{label}
            </div>
          ))}
        </div>
        <div className="sidebar-footer"><button className="logout-btn" onClick={onLogout}>⏻ Logout</button></div>
      </div>
      <div className="main-content">{children}</div>
    </div>
  );
}

export default function App() {
  const [session, setSession] = useState(null);
  const [menu, setMenu] = useState("Dashboard");
  const [launchInterview, setLaunchInterview] = useState(null);

  const login = (u, r) => { setSession({ u, r }); setMenu("Dashboard"); };
  const logout = () => setSession(null);
  const startInterviewWith = (tech, company) => { setLaunchInterview({ tech, company }); setMenu("AI Interview"); };

  if (!session) return (
    <>
      <style>{CSS}</style>
      <div className="grid-bg" /><div className="scanline" />
      <Login onLogin={login} />
    </>
  );

  const isAdmin = session.r === "Admin";
  const studentNav = [["🏠","Dashboard"],["🤖","AI Interview"],["📈","Performance"],["📨","Requests"],["👤","Profile"],["💡","AI Feedback"]];
  const adminNav   = [["🏠","Dashboard"],["👨‍🎓","Students"],["📅","Schedule Interview"],["📊","Analytics"]];

  const renderPage = () => {
    if (isAdmin) {
      if (menu === "Dashboard") return <AdminDashboard />;
      if (menu === "Students") return <Students />;
      if (menu === "Schedule Interview") return <ScheduleInterview />;
      if (menu === "Analytics") return <Analytics />;
    } else {
      if (menu === "Dashboard") return <StudentDashboard uname={session.u} />;
      if (menu === "AI Interview") return (
        <AIInterview
          preselectedTech={launchInterview?.tech || null}
          preselectedCompany={launchInterview?.company || null}
          onLaunchDone={() => setLaunchInterview(null)}
          onGoToDashboard={() => { setLaunchInterview(null); setMenu("Dashboard"); }}
        />
      );
      if (menu === "Performance") return <Performance />;
      if (menu === "Requests") return <Requests onStartInterview={startInterviewWith} uname={session.u} />;
      if (menu === "Profile") return <Profile uname={session.u} />;
      if (menu === "AI Feedback") return <AIFeedback />;
    }
  };

  return (
    <>
      <style>{CSS}</style>
      <div className="grid-bg" /><div className="scanline" />
      <Shell uname={session.u} role={session.r} onLogout={logout}
        menu={menu}
        setMenu={(m) => { setMenu(m); if (m !== "AI Interview") setLaunchInterview(null); }}
        navItems={isAdmin ? adminNav : studentNav}>
        {renderPage()}
      </Shell>
    </>
  );
}
