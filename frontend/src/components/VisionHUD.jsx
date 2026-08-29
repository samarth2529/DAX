import React, { useRef, useEffect, useState } from 'react';

const VisionHUD = () => {
    const videoRef = useRef(null);
    const canvasRef = useRef(null);
    const [ws, setWs] = useState(null);
    const [isRunning, setIsRunning] = useState(false);
    const [cameras, setCameras] = useState([]);
    const [selectedCamera, setSelectedCamera] = useState('');
    const [stats, setStats] = useState({ fps: 0, targets: 0 });
    const [logs, setLogs] = useState([]);

    const animationRef = useRef(null);
    const lastTimeRef = useRef(0);
    const framesRef = useRef(0);

    useEffect(() => {
        navigator.mediaDevices.enumerateDevices().then(devices => {
            const videoDevices = devices.filter(d => d.kind === 'videoinput');
            setCameras(videoDevices);
            if (videoDevices.length > 0) setSelectedCamera(videoDevices[0].deviceId);
        });

        return () => {
            if (ws) ws.close();
            if (animationRef.current) cancelAnimationFrame(animationRef.current);
            stopCamera();
        };
    }, []);

    const stopCamera = () => {
        if (videoRef.current?.srcObject) {
            videoRef.current.srcObject.getTracks().forEach(t => t.stop());
            videoRef.current.srcObject = null;
        }
    };

    const toggleScanner = async () => {
        if (isRunning) {
            stopCamera();
            if (ws) ws.close();
            setIsRunning(false);
            setWs(null);
            cancelAnimationFrame(animationRef.current);
            const ctx = canvasRef.current.getContext('2d');
            ctx.clearRect(0, 0, canvasRef.current.width, canvasRef.current.height);
        } else {
            try {
                const stream = await navigator.mediaDevices.getUserMedia({
                    video: { deviceId: selectedCamera ? { exact: selectedCamera } : undefined, width: 1280, height: 720 }
                });
                videoRef.current.srcObject = stream;
                videoRef.current.onloadedmetadata = () => {
                    canvasRef.current.width = videoRef.current.videoWidth;
                    canvasRef.current.height = videoRef.current.videoHeight;
                    connectWS();
                };
            } catch (err) {
                console.error("Camera error:", err);
            }
        }
    };

    const connectWS = () => {
        const socket = new WebSocket(`ws://127.0.0.1:8001/api/v1/ws/recognize`);
        socket.onopen = () => {
            setIsRunning(true);
            setWs(socket);
            sendFrame(socket);
        };
        socket.onmessage = (e) => {
            const res = JSON.parse(e.data);
            if (res.type === 'RESULTS') drawHUD(res.data);
        };
        socket.onclose = () => setIsRunning(false);
    };

    const sendFrame = (socket) => {
        if (socket.readyState !== WebSocket.OPEN || !videoRef.current) return;

        const now = performance.now();
        framesRef.current++;
        if (now - lastTimeRef.current >= 1000) {
            setStats(prev => ({ ...prev, fps: framesRef.current }));
            framesRef.current = 0;
            lastTimeRef.current = now;
        }

        const tmp = document.createElement('canvas');
        tmp.width = videoRef.current.videoWidth;
        tmp.height = videoRef.current.videoHeight;
        tmp.getContext('2d').drawImage(videoRef.current, 0, 0);

        socket.send(JSON.stringify({ type: 'FRAME', image: tmp.toDataURL('image/jpeg', 0.5) }));
        
        animationRef.current = setTimeout(() => requestAnimationFrame(() => sendFrame(socket)), 50);
    };

    const drawHUD = (results) => {
        const ctx = canvasRef.current.getContext('2d');
        ctx.clearRect(0, 0, canvasRef.current.width, canvasRef.current.height);
        setStats(prev => ({ ...prev, targets: results.length }));

        results.forEach(r => {
            const [x1, y1, x2, y2] = r.bbox;
            const c = r.status === 'Recognized' ? '#00ffcc' : r.status === 'Unknown' ? '#ff003c' : '#ffaa00';

            ctx.strokeStyle = c;
            ctx.lineWidth = 2;
            ctx.strokeRect(x1, y1, x2 - x1, y2 - y1);

            ctx.fillStyle = 'rgba(3,6,19,0.8)';
            ctx.fillRect(x1, y1 - 30, Math.max(150, x2 - x1), 30);
            
            ctx.fillStyle = c;
            ctx.font = '14px monospace';
            ctx.fillText(`ID: ${r.name.toUpperCase()} [${(r.confidence * 100).toFixed(0)}%]`, x1 + 5, y1 - 10);
            
            // Add to log if recognized (debounced)
            if (r.status === 'Recognized') {
                setLogs(prev => {
                    if (prev.length > 0 && prev[0].name === r.name && Date.now() - prev[0].time < 5000) return prev;
                    const newLog = { name: r.name, time: Date.now() };
                    return [newLog, ...prev].slice(0, 10);
                });
            }
        });
    };

    return (
        <div style={{ display: 'flex', flexWrap: 'wrap', height: '100%', width: '100%', backgroundColor: '#030613', color: '#00ffcc', fontFamily: 'monospace', overflow: 'auto' }}>
            <div style={{ flex: '1 1 300px', minWidth: '300px', position: 'relative', display: 'flex', justifyContent: 'center', alignItems: 'center', borderRight: '1px solid rgba(0,255,204,0.2)' }}>
                <video ref={videoRef} className="theme-shift-reverse" autoPlay playsInline style={{ width: '100%', height: '100%', objectFit: 'cover', filter: 'sepia(0.2) hue-rotate(180deg) saturate(1.5) contrast(1.2)' }} />
                <canvas ref={canvasRef} style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', pointerEvents: 'none' }} />
                <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none', background: 'linear-gradient(rgba(18, 16, 16, 0) 50%, rgba(0, 0, 0, 0.25) 50%)', backgroundSize: '100% 4px', zIndex: 2 }} />
            </div>

            <div style={{ flex: '0 0 auto', width: '100%', maxWidth: '320px', padding: '20px', backgroundColor: 'rgba(3,6,19,0.85)', display: 'flex', flexDirection: 'column', zIndex: 10 }}>
                <h1 style={{ margin: 0, textShadow: '0 0 15px rgba(0,255,204,0.4)', textTransform: 'uppercase' }}>DAX Vision</h1>
                <div style={{ fontSize: '0.75rem', opacity: 0.7 }}>LOCAL NEURAL P.U.</div>

                <div style={{ border: '1px solid #00ffcc', padding: '15px', marginTop: '20px', backgroundColor: 'rgba(0,255,204,0.05)' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                        <span>UPLINK:</span>
                        <span style={{ color: isRunning ? '#00ffcc' : '#ff003c' }}>{isRunning ? 'ONLINE' : 'OFFLINE'}</span>
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '15px' }}>
                        <div><div style={{ fontSize: '0.8rem', opacity: 0.7 }}>FPS</div><div style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>{stats.fps}</div></div>
                        <div><div style={{ fontSize: '0.8rem', opacity: 0.7 }}>TARGETS</div><div style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>{stats.targets}</div></div>
                    </div>
                </div>

                <select value={selectedCamera} onChange={(e) => setSelectedCamera(e.target.value)} style={{ width: '100%', padding: '10px', background: 'transparent', border: '1px solid #00ffcc', color: '#00ffcc', marginTop: '15px', cursor: 'pointer' }}>
                    {cameras.map((c, i) => <option key={c.deviceId} value={c.deviceId} style={{ background: '#030613' }}>{c.label || `Camera ${i + 1}`}</option>)}
                </select>

                <button onClick={toggleScanner} style={{ width: '100%', padding: '10px', background: isRunning ? '#00ffcc' : 'transparent', color: isRunning ? '#030613' : '#00ffcc', border: '1px solid #00ffcc', marginTop: '15px', cursor: 'pointer', transition: '0.3s', textTransform: 'uppercase', fontWeight: 'bold' }}>
                    {isRunning ? 'TERMINATE SCANNER' : 'INITIALIZE SCANNER'}
                </button>

                <div style={{ flex: 1, overflowY: 'auto', marginTop: '20px', borderTop: '1px dashed rgba(0,255,204,0.3)', paddingTop: '10px', fontSize: '0.85rem' }}>
                    {logs.map((log, i) => (
                        <div key={i} style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '5px' }}>
                            <span style={{ opacity: 0.5 }}>[{new Date(log.time).toLocaleTimeString()}]</span>
                            <span style={{ color: '#00ffcc' }}>{log.name.toUpperCase()} DETECTED</span>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default VisionHUD;
