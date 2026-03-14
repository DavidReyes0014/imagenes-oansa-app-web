import React, { useState, useRef, useEffect } from 'react';
import { Upload, Download, Image as ImageIcon, Trash2, Focus, BoxSelect, CircleDashed, Palette, AlignLeft, StickyNote } from 'lucide-react';

export default function DesignV2() {
    const [imageSrc, setImageSrc] = useState(null);
    const [template, setTemplate] = useState('arco'); // 'arco', 'cristal', 'visor', 'urbano', 'duotono', 'asimetrico'
    const canvasRef = useRef(null);
    const fileInputRef = useRef(null);

    const colors = {
        orange: '#F37321',
        navy: '#17223B',
        white: '#FFFFFF',
        offWhite: '#F0F2F5',
        tape: 'rgba(255, 250, 220, 0.85)' // Color cinta adhesiva
    };

    const handleImageUpload = (e) => {
        const file = e.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = (event) => {
                setImageSrc(event.target.result);
            };
            reader.readAsDataURL(file);
        }
    };

    const clearImage = () => {
        setImageSrc(null);
        if (fileInputRef.current) fileInputRef.current.value = '';
    };

    useEffect(() => {
        if (imageSrc && canvasRef.current) {
            const canvas = canvasRef.current;
            const ctx = canvas.getContext('2d');
            const img = new Image();

            img.onload = () => {
                canvas.width = img.width;
                canvas.height = img.height;
                const w = canvas.width;
                const h = canvas.height;

                const fontBlack = "'Helvetica Neue', Helvetica, 'Arial Black', sans-serif";
                const fontLight = "'Helvetica Neue', Helvetica, Arial, sans-serif";
                const fontMono = "'Courier New', Courier, monospace";

                ctx.clearRect(0, 0, w, h);

                // --- ESTILO 1: ARCO GEOMÉTRICO (Elegancia Moderna) ---
                if (template === 'arco') {
                    // Fondo
                    ctx.fillStyle = colors.offWhite;
                    ctx.fillRect(0, 0, w, h);

                    const margin = w * 0.05;
                    const botMargin = h * 0.22;
                    const archW = w - margin * 2;
                    const archH = h - margin - botMargin;
                    const radius = archW / 2;

                    // Dibujar el Arco (máscara)
                    ctx.save();
                    ctx.beginPath();
                    ctx.moveTo(margin, margin + archH);
                    ctx.lineTo(margin, margin + radius);
                    ctx.arc(margin + radius, margin + radius, radius, Math.PI, 0);
                    ctx.lineTo(margin + archW, margin + archH);
                    ctx.closePath();
                    ctx.clip();

                    // Escalar imagen para llenar el arco
                    const scale = Math.max(archW / img.width, archH / img.height);
                    const dx = margin + (archW - img.width * scale) / 2;
                    const dy = margin + (archH - img.height * scale) / 2;
                    ctx.drawImage(img, dx, dy, img.width * scale, img.height * scale);
                    ctx.restore();

                    // Textos
                    ctx.fillStyle = colors.navy;
                    ctx.textAlign = 'center';
                    ctx.textBaseline = 'middle';
                    ctx.font = `900 ${w * 0.06}px ${fontBlack}`;
                    ctx.fillText("CLUB OANSA", w / 2, h - botMargin * 0.6);

                    ctx.fillStyle = colors.orange;
                    ctx.font = `700 ${w * 0.02}px ${fontLight}`;
                    ctx.letterSpacing = "4px";
                    ctx.fillText("IGLESIA GRAN COMISIÓN", w / 2, h - botMargin * 0.25);
                    ctx.letterSpacing = "0px";
                }

                // --- ESTILO 2: CRISTAL ESMERILADO (Glassmorphism) ---
                else if (template === 'cristal') {
                    // 1. Imagen base original
                    ctx.drawImage(img, 0, 0, w, h);

                    const glassH = h * 0.25;
                    const glassY = h - glassH;

                    // 2. Máscara difuminada para el cristal
                    ctx.save();
                    ctx.beginPath();
                    ctx.rect(0, glassY, w, glassH);
                    ctx.clip();

                    ctx.filter = 'blur(20px) saturate(1.2)';
                    // Dibujamos la imagen de nuevo pero escalada un 2% para dar el efecto de refracción del cristal
                    ctx.drawImage(img, -w * 0.01, -h * 0.01, w * 1.02, h * 1.02);
                    ctx.filter = 'none';

                    // Capa semi-transparente azul para teñir el cristal
                    ctx.fillStyle = 'rgba(23, 34, 59, 0.5)';
                    ctx.fillRect(0, glassY, w, glassH);
                    ctx.restore();

                    // Línea divisoria muy brillante (borde del cristal)
                    ctx.fillStyle = 'rgba(255,255,255,0.4)';
                    ctx.fillRect(0, glassY, w, w * 0.002);

                    ctx.fillStyle = colors.orange;
                    ctx.fillRect(0, glassY, w * 0.2, w * 0.006); // Acento naranja

                    // Textos en el cristal
                    ctx.fillStyle = colors.white;
                    ctx.textAlign = 'left';
                    ctx.textBaseline = 'middle';
                    ctx.font = `900 ${w * 0.06}px ${fontBlack}`;
                    ctx.fillText("OANSA", w * 0.05, glassY + glassH * 0.4);

                    ctx.font = `400 ${w * 0.02}px ${fontLight}`;
                    ctx.fillText("SÁBADOS 2:00 PM  •  IGC LA LIMA", w * 0.05, glassY + glassH * 0.7);
                }

                // --- ESTILO 3: VISOR CÁMARA (Estilo Grabación) ---
                else if (template === 'visor') {
                    ctx.drawImage(img, 0, 0, w, h);

                    // Viñeta oscura (bordes oscurecidos)
                    const grad = ctx.createRadialGradient(w / 2, h / 2, w * 0.3, w / 2, h / 2, w * 0.8);
                    grad.addColorStop(0, 'rgba(0,0,0,0)');
                    grad.addColorStop(1, 'rgba(0,0,0,0.6)');
                    ctx.fillStyle = grad;
                    ctx.fillRect(0, 0, w, h);

                    ctx.strokeStyle = 'rgba(255,255,255,0.7)';
                    ctx.lineWidth = w * 0.003;

                    // Cruces de enfoque (Centro)
                    const cx = w / 2; const cy = h / 2;
                    const cs = w * 0.02;
                    ctx.beginPath(); ctx.moveTo(cx - cs, cy); ctx.lineTo(cx + cs, cy); ctx.stroke();
                    ctx.beginPath(); ctx.moveTo(cx, cy - cs); ctx.lineTo(cx, cy + cs); ctx.stroke();

                    // Corchetes de enfoque [   ]
                    const bw = w * 0.15; const bh = h * 0.15;
                    ctx.beginPath();
                    // Izquierdo
                    ctx.moveTo(cx - bw, cy - bh + cs); ctx.lineTo(cx - bw, cy - bh); ctx.lineTo(cx - bw + cs, cy - bh);
                    ctx.moveTo(cx - bw, cy + bh - cs); ctx.lineTo(cx - bw, cy + bh); ctx.lineTo(cx - bw + cs, cy + bh);
                    // Derecho
                    ctx.moveTo(cx + bw, cy - bh + cs); ctx.lineTo(cx + bw, cy - bh); ctx.lineTo(cx + bw - cs, cy - bh);
                    ctx.moveTo(cx + bw, cy + bh - cs); ctx.lineTo(cx + bw, cy + bh); ctx.lineTo(cx + bw - cs, cy + bh);
                    ctx.stroke();

                    // Botón REC Rojo
                    ctx.fillStyle = '#ff0000';
                    ctx.beginPath(); ctx.arc(w * 0.06, h * 0.08, w * 0.012, 0, Math.PI * 2); ctx.fill();

                    ctx.fillStyle = colors.white;
                    ctx.textAlign = 'left';
                    ctx.textBaseline = 'middle';
                    ctx.font = `bold ${w * 0.02}px ${fontLight}`;
                    ctx.fillText("REC", w * 0.085, h * 0.08);

                    // Datos técnicos (Falsos para dar estilo)
                    ctx.font = `400 ${w * 0.018}px ${fontMono}`;
                    ctx.fillText("CLUB OANSA // HD", w * 0.05, h * 0.92);

                    ctx.textAlign = 'right';
                    ctx.fillText("ISO 400 • F/2.8", w * 0.95, h * 0.92);

                    ctx.fillStyle = colors.orange;
                    ctx.fillText("IGC LA LIMA", w * 0.95, h * 0.08);
                }

                // --- ESTILO 4: URBANO / CINTA (Estilo Scrapbook Juvenil) ---
                else if (template === 'urbano') {
                    // Fondo azul corporativo
                    ctx.fillStyle = colors.navy;
                    ctx.fillRect(0, 0, w, h);

                    // Texto decorativo de fondo
                    ctx.fillStyle = 'rgba(255,255,255,0.03)';
                    ctx.textAlign = 'center';
                    ctx.font = `900 ${w * 0.3}px ${fontBlack}`;
                    ctx.fillText("OANSA", w / 2, h / 2 + h * 0.1);

                    ctx.save();
                    // Rotar ligeramente toda la foto central
                    ctx.translate(w / 2, h / 2);
                    ctx.rotate(-3 * Math.PI / 180);

                    const photoScale = 0.75; // 75% del tamaño original
                    const pw = w * photoScale;
                    const ph = h * photoScale;
                    const border = w * 0.02;

                    // Sombra de la foto
                    ctx.shadowColor = 'rgba(0,0,0,0.4)';
                    ctx.shadowBlur = 30;
                    ctx.shadowOffsetY = 10;

                    // Marco blanco de la foto
                    ctx.fillStyle = colors.white;
                    ctx.fillRect(-pw / 2 - border, -ph / 2 - border, pw + border * 2, ph + border * 2);

                    ctx.shadowColor = 'transparent'; // Quitar sombra para la imagen
                    ctx.drawImage(img, -pw / 2, -ph / 2, pw, ph);

                    // Dibujar Cinta Adhesiva (Tape)
                    ctx.rotate(6 * Math.PI / 180); // Girar la cinta un poco
                    ctx.fillStyle = colors.tape;
                    // Sombra ligera de la cinta
                    ctx.shadowColor = 'rgba(0,0,0,0.1)';
                    ctx.shadowBlur = 4;
                    ctx.fillRect(-w * 0.15, -ph / 2 - border - (h * 0.02), w * 0.3, h * 0.06);
                    ctx.restore(); // Volver a la rotación 0

                    // Textos
                    ctx.fillStyle = colors.orange;
                    ctx.textAlign = 'right';
                    ctx.textBaseline = 'bottom';
                    ctx.font = `900 ${w * 0.08}px ${fontBlack}`;
                    ctx.fillText("CLUB", w - w * 0.05, h - h * 0.1);

                    ctx.fillStyle = colors.white;
                    ctx.fillText("OANSA.", w - w * 0.05, h - h * 0.02);
                }

                // --- ESTILO 5: DÚO TONO (Spotify Aesthetic) ---
                else if (template === 'duotono') {
                    // Imagen en Blanco y Negro
                    ctx.filter = 'grayscale(100%) contrast(1.2)';
                    ctx.drawImage(img, 0, 0, w, h);
                    ctx.filter = 'none';

                    // Degradado de Azul a Naranja con efecto Multiplicar
                    ctx.globalCompositeOperation = 'multiply';
                    const grad = ctx.createLinearGradient(0, 0, w, h);
                    grad.addColorStop(0, colors.navy);
                    grad.addColorStop(1, '#F37321'); // Naranja brillante
                    ctx.fillStyle = grad;
                    ctx.fillRect(0, 0, w, h);

                    // Restaurar composición normal para los textos y marcos
                    ctx.globalCompositeOperation = 'source-over';

                    // Marco grueso blanco perimetral
                    const borderW = w * 0.03;
                    ctx.strokeStyle = colors.white;
                    ctx.lineWidth = borderW;
                    ctx.strokeRect(borderW / 2, borderW / 2, w - borderW, h - borderW);

                    // Textos minimalistas
                    ctx.fillStyle = colors.white;
                    ctx.textAlign = 'center';
                    ctx.textBaseline = 'middle';
                    ctx.font = `900 ${w * 0.05}px ${fontBlack}`;
                    ctx.letterSpacing = "10px";
                    ctx.fillText("OANSA", w / 2, h * 0.15);
                    ctx.letterSpacing = "0px";

                    ctx.font = `600 ${w * 0.02}px ${fontLight}`;
                    ctx.fillText("IGC LA LIMA", w / 2, h * 0.85);
                }

                // --- ESTILO 6: ASIMÉTRICO (Marco Lateral Grueso) ---
                else if (template === 'asimetrico') {
                    ctx.fillStyle = colors.white;
                    ctx.fillRect(0, 0, w, h);

                    // Espacios asimétricos (Mucho espacio a la izquierda, poco a la derecha)
                    const leftM = w * 0.25;
                    const rightM = w * 0.03;
                    const topM = h * 0.03;
                    const botM = h * 0.03;

                    ctx.drawImage(img, leftM, topM, w - leftM - rightM, h - topM - botM);

                    // Texto vertical en el lado izquierdo grueso
                    ctx.save();
                    ctx.translate(leftM * 0.5, h * 0.9); // Posición inicial
                    ctx.rotate(-Math.PI / 2); // Rotar 90 grados hacia arriba

                    ctx.fillStyle = colors.navy;
                    ctx.textAlign = 'left';
                    ctx.textBaseline = 'middle';
                    ctx.font = `900 ${w * 0.07}px ${fontBlack}`;
                    ctx.fillText("CLUB OANSA", 0, 0);

                    ctx.fillStyle = colors.orange;
                    ctx.font = `700 ${w * 0.025}px ${fontLight}`;
                    ctx.fillText("SÁBADOS 2:00 PM • IGC LA LIMA", 0, leftM * 0.25);

                    ctx.restore();
                }

            };
            img.src = imageSrc;
        }
    }, [imageSrc, template]);

    const downloadImage = () => {
        if (canvasRef.current && imageSrc) {
            const dataUrl = canvasRef.current.toDataURL('image/png', 1.0);
            const link = document.createElement('a');
            link.download = `Oansa-Vanguardia-${template}-${new Date().getTime()}.png`;
            link.href = dataUrl;
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
        } else if (!imageSrc) {
            alert("Por favor sube una foto primero.");
        }
    };

    return (
        <div className="min-h-screen bg-[#F0F2F5] flex flex-col items-center py-12 px-4 font-sans text-[#17223B]">
            <div className="max-w-6xl w-full space-y-10">

                {/* Header Vol 2 */}
                <div className="text-center space-y-4">
                    <div className="inline-block px-4 py-1 bg-[#17223B] text-white text-xs font-bold tracking-widest rounded-full mb-2">
                        VOLUMEN 2 • EDICIÓN VANGUARDIA
                    </div>
                    <h1 className="text-4xl md:text-5xl font-black tracking-tighter text-[#17223B]">
                        Nuevas <span className="text-[#F37321]">Tendencias</span>
                    </h1>
                    <p className="text-gray-600 text-lg max-w-2xl mx-auto">
                        6 diseños adicionales utilizando técnicas avanzadas de estética moderna: Cristal, Dúo Tono y diseños Asimétricos.
                    </p>
                </div>

                <div className="bg-white p-6 md:p-10 rounded-[2rem] shadow-xl border border-gray-200 flex flex-col lg:flex-row gap-8">

                    {/* Panel Izquierdo: Selector de Plantillas (Grid 2x3) */}
                    <div className="lg:w-1/2">
                        <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
                            <span className="bg-[#F37321] text-white w-8 h-8 rounded-full flex items-center justify-center text-sm">1</span>
                            Elige el Efecto
                        </h3>
                        <div className="grid grid-cols-2 gap-4">

                            <button onClick={() => setTemplate('arco')} className={`flex flex-col items-center p-4 rounded-xl border-2 transition-all duration-300 ${template === 'arco' ? 'border-[#17223B] bg-[#17223B] text-white shadow-lg transform scale-105' : 'border-gray-200 bg-gray-50 text-gray-500 hover:border-[#17223B]'}`}>
                                <CircleDashed className="w-6 h-6 mb-2" />
                                <span className="font-bold text-sm text-center">ARCO GEOMÉTRICO</span>
                            </button>

                            <button onClick={() => setTemplate('cristal')} className={`flex flex-col items-center p-4 rounded-xl border-2 transition-all duration-300 ${template === 'cristal' ? 'border-[#F37321] bg-orange-50 text-[#F37321] shadow-lg transform scale-105' : 'border-gray-200 bg-gray-50 text-gray-500 hover:border-[#F37321]'}`}>
                                <BoxSelect className="w-6 h-6 mb-2" />
                                <span className="font-bold text-sm text-center">EFECTO CRISTAL</span>
                            </button>

                            <button onClick={() => setTemplate('visor')} className={`flex flex-col items-center p-4 rounded-xl border-2 transition-all duration-300 ${template === 'visor' ? 'border-red-500 bg-red-50 text-red-600 shadow-lg transform scale-105' : 'border-gray-200 bg-gray-50 text-gray-500 hover:border-red-400'}`}>
                                <Focus className="w-6 h-6 mb-2" />
                                <span className="font-bold text-sm text-center">VISOR CÁMARA</span>
                            </button>

                            <button onClick={() => setTemplate('urbano')} className={`flex flex-col items-center p-4 rounded-xl border-2 transition-all duration-300 ${template === 'urbano' ? 'border-[#17223B] bg-[#17223B] text-white shadow-lg transform scale-105' : 'border-gray-200 bg-gray-50 text-gray-500 hover:border-[#17223B]'}`}>
                                <StickyNote className="w-6 h-6 mb-2" />
                                <span className="font-bold text-sm text-center">ESTÉTICA URBANA</span>
                            </button>

                            <button onClick={() => setTemplate('duotono')} className={`flex flex-col items-center p-4 rounded-xl border-2 transition-all duration-300 ${template === 'duotono' ? 'border-[#F37321] bg-gradient-to-br from-[#17223B] to-[#F37321] text-white shadow-lg transform scale-105' : 'border-gray-200 bg-gray-50 text-gray-500 hover:border-[#F37321]'}`}>
                                <Palette className="w-6 h-6 mb-2" />
                                <span className="font-bold text-sm text-center">DÚO TONO</span>
                            </button>

                            <button onClick={() => setTemplate('asimetrico')} className={`flex flex-col items-center p-4 rounded-xl border-2 transition-all duration-300 ${template === 'asimetrico' ? 'border-gray-900 bg-white text-gray-900 shadow-lg transform scale-105 ring-4 ring-gray-100' : 'border-gray-200 bg-gray-50 text-gray-500 hover:border-gray-900'}`}>
                                <AlignLeft className="w-6 h-6 mb-2" />
                                <span className="font-bold text-sm text-center">ASIMÉTRICO</span>
                            </button>

                        </div>
                    </div>

                    {/* Panel Derecho: Área de Trabajo y Descarga */}
                    <div className="lg:w-1/2 flex flex-col">
                        <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
                            <span className="bg-[#F37321] text-white w-8 h-8 rounded-full flex items-center justify-center text-sm">2</span>
                            Visualiza y Descarga
                        </h3>

                        {!imageSrc ? (
                            <div
                                className="flex-grow border-2 border-dashed border-gray-300 rounded-2xl p-10 flex flex-col items-center justify-center cursor-pointer hover:border-[#F37321] hover:bg-orange-50 transition-all duration-300 group"
                                onClick={() => fileInputRef.current.click()}
                            >
                                <div className="w-20 h-20 bg-gray-100 group-hover:bg-[#17223B] rounded-full flex items-center justify-center mb-6 transition-all duration-300 group-hover:scale-110">
                                    <ImageIcon className="w-10 h-10 text-gray-400 group-hover:text-white" />
                                </div>
                                <p className="text-xl font-bold text-[#17223B] mb-2 text-center">Arrastra o sube tu foto</p>
                                <p className="text-gray-500 text-sm text-center">Soporta JPG y PNG de alta calidad</p>
                            </div>
                        ) : (
                            <div className="flex-grow flex flex-col space-y-6">
                                <div className="relative w-full overflow-hidden rounded-xl shadow-[0_10px_30px_rgba(23,34,59,0.15)] bg-white flex justify-center border border-gray-200">
                                    <canvas
                                        ref={canvasRef}
                                        className="max-w-full h-auto max-h-[50vh] object-contain"
                                    />
                                </div>

                                <div className="grid grid-cols-2 gap-3 mt-auto">
                                    <button
                                        onClick={() => fileInputRef.current.click()}
                                        className="flex items-center justify-center gap-2 p-4 bg-gray-100 text-[#17223B] rounded-xl hover:bg-gray-200 transition-all font-bold text-sm"
                                    >
                                        <Upload className="w-4 h-4" /> CAMBIAR FOTO
                                    </button>
                                    <button
                                        onClick={downloadImage}
                                        className="flex items-center justify-center gap-2 p-4 bg-[#F37321] text-white rounded-xl hover:bg-[#e06518] shadow-[0_8px_20px_rgba(243,115,33,0.3)] hover:-translate-y-0.5 transition-all font-black text-sm"
                                    >
                                        <Download className="w-5 h-5" /> DESCARGAR HD
                                    </button>
                                </div>
                            </div>
                        )}
                        <input type="file" ref={fileInputRef} onChange={handleImageUpload} accept="image/*" className="hidden" />
                    </div>

                </div>
            </div>
        </div>
    );
}
