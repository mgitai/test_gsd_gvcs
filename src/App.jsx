import { useState, useEffect, useRef } from 'react';
import { YEARS, TARGET_DATE } from './data';
import './App.css';

function useCountdown() {
    const calc = () => {
        const diff = TARGET_DATE - new Date();
        if (diff <= 0) return { days: 0, hours: 0, minutes: 0, seconds: 0 };
        return {
            days: Math.floor(diff / 86400000),
            hours: Math.floor((diff % 86400000) / 3600000),
            minutes: Math.floor((diff % 3600000) / 60000),
            seconds: Math.floor((diff % 60000) / 1000),
        };
    };
    const [time, setTime] = useState(calc);
    useEffect(() => {
        const id = setInterval(() => setTime(calc()), 1000);
        return () => clearInterval(id);
    }, []);
    return time;
}

function Sparks() {
    const items = Array.from({ length: 22 }, (_, i) => ({
        id: i,
        x: Math.random() * 100,
        delay: Math.random() * 5,
        dur: 3 + Math.random() * 5,
        size: 3 + Math.random() * 7,
        opacity: 0.4 + Math.random() * 0.6,
    }));
    return (
        <div className="sparks" aria-hidden>
            {items.map((p) => (
                <span
                    key={p.id}
                    className="spark"
                    style={{
                        left: `${p.x}%`,
                        width: p.size,
                        height: p.size,
                        animationDuration: `${p.dur}s`,
                        animationDelay: `${p.delay}s`,
                        opacity: p.opacity,
                    }}
                />
            ))}
        </div>
    );
}

function Digit({ value, label }) {
    return (
        <div className="digit-box">
            <div className="digit-num">{String(value).padStart(2, '0')}</div>
            <div className="digit-label">{label}</div>
        </div>
    );
}

/* ── Video Modal ── */
function VideoModal({ video, yearColor, onClose }) {
    useEffect(() => {
        const onKey = (e) => e.key === 'Escape' && onClose();
        window.addEventListener('keydown', onKey);
        return () => window.removeEventListener('keydown', onKey);
    }, []);

    return (
        <div className="modal-backdrop" onClick={onClose}>
            <div className="modal-box" onClick={(e) => e.stopPropagation()}>
                <button className="modal-close" onClick={onClose} style={{ '--accent': yearColor }}>
                    ✕
                </button>
                <div className="modal-title" style={{ color: yearColor }}>
                    {video.label}
                </div>
                <div className="modal-frame">
                    <iframe
                        src={`https://www.youtube.com/embed/${video.id}?autoplay=1&rel=0&modestbranding=1`}
                        title={video.label}
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        allowFullScreen
                    />
                </div>
            </div>
        </div>
    );
}

export default function App() {
    const [ready, setReady] = useState(false);
    const [activeYear, setActiveYear] = useState(null);
    const [playingVideo, setPlayingVideo] = useState(null);
    const { days, hours, minutes, seconds } = useCountdown();
    const videosRef = useRef(null);

    useEffect(() => {
        setTimeout(() => setReady(true), 80);
    }, []);

    function handleYearClick(year) {
        if (activeYear?.year === year.year) {
            setActiveYear(null);
        } else {
            setActiveYear(year);
            setTimeout(() => videosRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 80);
        }
    }

    return (
        <div className={`app ${ready ? 'ready' : ''}`}>
            <Sparks />

            {/* ── HERO ── */}
            <section className="hero">
                <div className="hero-bg" />
                <div className="hero-inner">
                    <div className="hero-badge anim-1">GLOBAL SPORTS DAY</div>
                    <h1 className="hero-title anim-2">
                        <span className="ht-year">2026</span>
                        <span className="ht-main">글로벌 체육 축제</span>
                    </h1>
                    <p className="hero-date anim-3">2026년 5월 31일 개막</p>
                    <div className="countdown anim-4">
                        <Digit value={days} label="일" />
                        <span className="cd-sep">:</span>
                        <Digit value={hours} label="시간" />
                        <span className="cd-sep">:</span>
                        <Digit value={minutes} label="분" />
                        <span className="cd-sep">:</span>
                        <Digit value={seconds} label="초" />
                    </div>
                </div>
                <div className="hero-bottom-bar" />
            </section>

            {/* ── FOOTER ── */}
            <footer className="site-footer">
                <span> 2026 글로벌 체육 축제 — 문경캠퍼스 화이팅!</span>
            </footer>

            {/* ── VIDEO MODAL ── */}
            {playingVideo && (
                <VideoModal
                    video={playingVideo.video}
                    yearColor={playingVideo.yearColor}
                    onClose={() => setPlayingVideo(null)}
                />
            )}
        </div>
    );
}
