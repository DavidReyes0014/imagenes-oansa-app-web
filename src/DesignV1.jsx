import React, { useState, useRef, useEffect } from 'react';
import { Upload, Download, Image as ImageIcon, Trash2, Crown, LayoutGrid, BookOpen, Camera, Zap, Square } from 'lucide-react';

export default function DesignV1() {
  const [imageSrc, setImageSrc] = useState(null);
  const [template, setTemplate] = useState('inauguracion'); // 'inauguracion', 'reticula', 'revista', 'analogico', 'deportivo', 'bloque'
  const canvasRef = useRef(null);
  const fileInputRef = useRef(null);

  // Colores corporativos OANSA
  const colors = {
    orange: '#F37321',
    navy: '#17223B',
    white: '#FFFFFF',
    offWhite: '#F8F9FA'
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

        // Limpiar canvas antes de dibujar el nuevo diseño
        ctx.clearRect(0, 0, w, h);

        // --- ESTILO 1: DÍA 01 / INAUGURACIÓN ---
        if (template === 'inauguracion') {
          ctx.drawImage(img, 0, 0);

          const grad = ctx.createLinearGradient(0, h * 0.4, 0, h);
          grad.addColorStop(0, 'rgba(23, 34, 59, 0)');
          grad.addColorStop(0.5, 'rgba(23, 34, 59, 0.8)');
          grad.addColorStop(1, 'rgba(23, 34, 59, 1)');
          ctx.fillStyle = grad;
          ctx.fillRect(0, h * 0.4, w, h * 0.6);

          ctx.fillStyle = 'rgba(243, 115, 33, 0.15)'; 
          ctx.textAlign = 'right';
          ctx.textBaseline = 'bottom';
          ctx.font = `900 ${w * 0.45}px ${fontBlack}`;
          ctx.fillText("01", w * 0.98, h + (h * 0.05));

          ctx.fillStyle = colors.white;
          ctx.textAlign = 'left';
          ctx.textBaseline = 'alphabetic';
          ctx.font = `900 ${w * 0.05}px ${fontBlack}`;
          ctx.fillText("NUESTRO PRIMER DÍA.", w * 0.05, h - (h * 0.12));

          ctx.fillStyle = colors.orange;
          ctx.font = `700 ${w * 0.022}px ${fontLight}`;
          ctx.letterSpacing = "3px";
          ctx.fillText("GRAN INAUGURACIÓN  |  CLUB OANSA", w * 0.05, h - (h * 0.07));
          ctx.letterSpacing = "0px"; 

          const badgeW = w * 0.18;
          const badgeH = h * 0.06;
          ctx.fillStyle = colors.orange;
          ctx.fillRect(0, h * 0.05, badgeW, badgeH);
          ctx.fillStyle = colors.white;
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.font = `800 ${w * 0.018}px ${fontBlack}`;
          ctx.fillText("IGC LA LIMA", badgeW / 2, (h * 0.05) + (badgeH / 2));
        }

        // --- ESTILO 2: RETÍCULA SUIZA ---
        else if (template === 'reticula') {
          ctx.fillStyle = colors.offWhite;
          ctx.fillRect(0, 0, w, h);

          const m = w * 0.04; 
          const gridH = h * 0.15; 
          
          ctx.drawImage(img, m, m, w - m*2, h - m*2 - gridH);

          ctx.strokeStyle = colors.navy;
          ctx.lineWidth = w * 0.002;
          
          const gridY = h - m - gridH;
          
          ctx.beginPath();
          ctx.moveTo(m, gridY); ctx.lineTo(w - m, gridY);
          ctx.stroke();

          ctx.beginPath();
          ctx.moveTo(m, h - m); ctx.lineTo(w - m, h - m);
          ctx.stroke();

          const colW = (w - m*2) / 3;
          ctx.beginPath();
          ctx.moveTo(m + colW, gridY); ctx.lineTo(m + colW, h - m);
          ctx.moveTo(m + colW*2, gridY); ctx.lineTo(m + colW*2, h - m);
          ctx.stroke();

          ctx.fillStyle = colors.navy;
          ctx.textAlign = 'left';
          ctx.textBaseline = 'top';
          
          ctx.font = `900 ${w * 0.03}px ${fontBlack}`;
          ctx.fillText("CLUB", m + (w*0.01), gridY + (gridH*0.2));
          ctx.fillStyle = colors.orange;
          ctx.fillText("OANSA", m + (w*0.01), gridY + (gridH*0.5));

          ctx.fillStyle = colors.navy;
          ctx.font = `700 ${w * 0.015}px ${fontLight}`;
          ctx.fillText("UBICACIÓN:", m + colW + (w*0.01), gridY + (gridH*0.2));
          ctx.font = `400 ${w * 0.018}px ${fontLight}`;
          ctx.fillText("IGC LA LIMA", m + colW + (w*0.01), gridY + (gridH*0.5));

          ctx.font = `700 ${w * 0.015}px ${fontLight}`;
          ctx.fillText("HORARIO:", m + colW*2 + (w*0.01), gridY + (gridH*0.2));
          ctx.font = `400 ${w * 0.018}px ${fontLight}`;
          ctx.fillText("SÁBADOS 2:00 PM", m + colW*2 + (w*0.01), gridY + (gridH*0.5));
        }

        // --- ESTILO 3: REVISTA EDITORIAL ---
        else if (template === 'revista') {
          ctx.drawImage(img, 0, 0);

          const topGrad = ctx.createLinearGradient(0, 0, 0, h * 0.3);
          topGrad.addColorStop(0, 'rgba(23, 34, 59, 0.7)');
          topGrad.addColorStop(1, 'rgba(23, 34, 59, 0)');
          ctx.fillStyle = topGrad;
          ctx.fillRect(0, 0, w, h * 0.3);

          ctx.fillStyle = colors.white;
          ctx.textAlign = 'center';
          ctx.textBaseline = 'top';
          ctx.font = `900 ${w * 0.18}px ${fontBlack}`;
          ctx.letterSpacing = "10px";
          ctx.fillText("OANSA", w / 2, h * 0.02);
          ctx.letterSpacing = "0px";

          const botGrad = ctx.createLinearGradient(0, h * 0.8, 0, h);
          botGrad.addColorStop(0, 'rgba(0, 0, 0, 0)');
          botGrad.addColorStop(1, 'rgba(0, 0, 0, 0.6)');
          ctx.fillStyle = botGrad;
          ctx.fillRect(0, h * 0.8, w, h * 0.2);

          ctx.fillStyle = colors.white;
          ctx.textAlign = 'left';
          ctx.textBaseline = 'bottom';
          ctx.font = `400 ${w * 0.018}px ${fontLight}`;
          ctx.letterSpacing = "2px";
          ctx.fillText("ISSUE 01 — IGC LA LIMA", w * 0.04, h - (h * 0.04));

          ctx.textAlign = 'right';
          ctx.fillStyle = colors.orange;
          ctx.font = `700 ${w * 0.018}px ${fontLight}`;
          ctx.fillText("2 TIMOTEO 2:15", w * 0.96, h - (h * 0.04));
          ctx.letterSpacing = "0px";
        }

        // --- ESTILO 4: ANALÓGICO / FOTO ROLLO (NUEVO) ---
        else if (template === 'analogico') {
          // Fondo blanco (papel fotográfico)
          ctx.fillStyle = colors.white;
          ctx.fillRect(0, 0, w, h);

          const pad = w * 0.05;
          const botPad = h * 0.18;

          // Sombra interna sutil
          ctx.shadowColor = 'rgba(0,0,0,0.1)';
          ctx.shadowBlur = 20;
          ctx.fillRect(pad, pad, w - pad*2, h - pad - botPad);
          ctx.shadowColor = 'transparent';

          // Dibujar imagen
          ctx.drawImage(img, pad, pad, w - pad*2, h - pad - botPad);

          // Textos estilo máquina de escribir / fechador
          ctx.fillStyle = colors.navy;
          ctx.textAlign = 'left';
          ctx.textBaseline = 'middle';
          ctx.font = `bold ${w * 0.025}px ${fontMono}`;
          
          // Obtener fecha actual para hacerla dinámica o dejarla fija
          const today = new Date();
          const dateStr = `${today.getDate().toString().padStart(2, '0')}.${(today.getMonth()+1).toString().padStart(2, '0')}.${today.getFullYear()}`;
          
          ctx.fillText(`CLUB OANSA // IGC LA LIMA`, pad, h - (botPad * 0.5));
          
          ctx.textAlign = 'right';
          ctx.fillStyle = colors.orange;
          ctx.font = `bold ${w * 0.022}px ${fontMono}`;
          ctx.fillText(`[ REC : ${dateStr} ]`, w - pad, h - (botPad * 0.5));
        }

        // --- ESTILO 5: DEPORTIVO / TIEMPO DE JUEGO (NUEVO) ---
        else if (template === 'deportivo') {
          ctx.drawImage(img, 0, 0);

          // Forma diagonal azul marino
          ctx.fillStyle = colors.navy;
          ctx.beginPath();
          ctx.moveTo(0, h);
          ctx.lineTo(w, h);
          ctx.lineTo(w, h * 0.85);
          ctx.lineTo(0, h * 0.70);
          ctx.fill();

          // Acento diagonal naranja
          ctx.fillStyle = colors.orange;
          ctx.beginPath();
          ctx.moveTo(0, h * 0.70);
          ctx.lineTo(w * 0.5, h * 0.775);
          ctx.lineTo(0, h * 0.72);
          ctx.fill();

          // Textos con inclinación (Itálica pesada)
          ctx.fillStyle = colors.white;
          ctx.textAlign = 'right';
          ctx.textBaseline = 'bottom';
          ctx.font = `italic 900 ${w * 0.06}px ${fontBlack}`;
          ctx.fillText("TIEMPO DE", w * 0.95, h - h * 0.07);
          
          ctx.fillStyle = colors.orange;
          ctx.fillText("JUEGO.", w * 0.95, h - h * 0.015);

          // Logo pequeño izquierda
          ctx.fillStyle = colors.white;
          ctx.textAlign = 'left';
          ctx.font = `bold ${w * 0.025}px ${fontBlack}`;
          ctx.fillText("OANSA", w * 0.05, h - h * 0.05);
          ctx.font = `400 ${w * 0.015}px ${fontLight}`;
          ctx.fillText("IGC LA LIMA", w * 0.05, h - h * 0.02);
        }

        // --- ESTILO 6: BLOQUE CORPORATIVO (NUEVO) ---
        else if (template === 'bloque') {
          ctx.drawImage(img, 0, 0);

          const blockH = h * 0.22;
          
          // Bloque Azul Marino
          ctx.fillStyle = colors.navy;
          ctx.fillRect(0, h - blockH, w, blockH);
          
          // Línea divisoria Naranja
          ctx.fillStyle = colors.orange;
          ctx.fillRect(0, h - blockH - (h * 0.008), w, h * 0.008);

          // Texto principal
          ctx.fillStyle = colors.white;
          ctx.textAlign = 'left';
          ctx.textBaseline = 'middle';
          ctx.font = `900 ${w * 0.06}px ${fontBlack}`;
          ctx.fillText("CLUB OANSA", w * 0.05, h - blockH * 0.6);

          // Texto secundario
          ctx.fillStyle = 'rgba(255,255,255,0.7)';
          ctx.font = `400 ${w * 0.022}px ${fontLight}`;
          ctx.fillText("IGLESIA GRAN COMISIÓN LA LIMA", w * 0.05, h - blockH * 0.25);

          // Insignia derecha
          ctx.textAlign = 'right';
          ctx.font = `900 ${w * 0.03}px ${fontBlack}`;
          ctx.fillStyle = colors.orange;
          ctx.fillText("2 TIM", w * 0.95, h - blockH * 0.6);
          ctx.fillStyle = colors.white;
          ctx.fillText("2:15", w * 0.95, h - blockH * 0.3);
        }

      };
      img.src = imageSrc;
    }
  }, [imageSrc, template]);

  const downloadImage = () => {
    if (canvasRef.current && imageSrc) {
      // Garantiza que la imagen se descargue con la calidad máxima
      const dataUrl = canvasRef.current.toDataURL('image/png', 1.0);
      const link = document.createElement('a');
      link.download = `Oansa-Pro-${template}-${new Date().getTime()}.png`;
      link.href = dataUrl;
      document.body.appendChild(link); // Requerido para funcionar en algunos navegadores
      link.click();
      document.body.removeChild(link);
    } else if (!imageSrc) {
      alert("Por favor sube una foto primero.");
    }
  };

  return (
    <div className="min-h-screen bg-[#0f172a] flex flex-col items-center py-12 px-4 font-sans text-white">
      <div className="max-w-6xl w-full space-y-10">
        
        {/* Header Studio */}
        <div className="text-center space-y-4">
          <div className="inline-block px-4 py-1 border border-[#F37321] text-[#F37321] text-xs font-bold tracking-widest rounded-full mb-2">
            OANSA CREATIVE STUDIO V2.0
          </div>
          <h1 className="text-4xl md:text-5xl font-black tracking-tighter">
            Suite <span className="text-[#F37321]">Profesional</span>
          </h1>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            6 diseños de alta gama para cada momento de tu evento. <br/> Listos para descargar en Alta Definición.
          </p>
        </div>

        <div className="bg-[#1e293b] p-6 md:p-10 rounded-[2rem] shadow-2xl border border-gray-800 flex flex-col lg:flex-row gap-8">
          
          {/* Panel Izquierdo: Selector de Plantillas (Grid 2x3) */}
          <div className="lg:w-1/2">
            <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
              <span className="text-[#F37321]">1.</span> Selecciona el Diseño
            </h3>
            <div className="grid grid-cols-2 gap-4">
              
              <button onClick={() => setTemplate('inauguracion')} className={`flex flex-col items-center p-4 rounded-xl border-2 transition-all duration-300 ${template === 'inauguracion' ? 'border-[#F37321] bg-[#F37321] text-white shadow-[0_0_20px_rgba(243,115,33,0.3)]' : 'border-gray-700 bg-[#0f172a] text-gray-400 hover:border-gray-500'}`}>
                <Crown className="w-6 h-6 mb-2" />
                <span className="font-bold text-sm text-center">DÍA 01 (HOY)</span>
              </button>

              <button onClick={() => setTemplate('reticula')} className={`flex flex-col items-center p-4 rounded-xl border-2 transition-all duration-300 ${template === 'reticula' ? 'border-white bg-white text-[#17223B]' : 'border-gray-700 bg-[#0f172a] text-gray-400 hover:border-gray-500'}`}>
                <LayoutGrid className="w-6 h-6 mb-2" />
                <span className="font-bold text-sm text-center">RETÍCULA</span>
              </button>

              <button onClick={() => setTemplate('revista')} className={`flex flex-col items-center p-4 rounded-xl border-2 transition-all duration-300 ${template === 'revista' ? 'border-[#17223B] bg-[#0f172a] text-white ring-2 ring-gray-600' : 'border-gray-700 bg-[#0f172a] text-gray-400 hover:border-gray-500'}`}>
                <BookOpen className="w-6 h-6 mb-2" />
                <span className="font-bold text-sm text-center">REVISTA</span>
              </button>

              {/* Nuevos Diseños */}
              <button onClick={() => setTemplate('analogico')} className={`flex flex-col items-center p-4 rounded-xl border-2 transition-all duration-300 ${template === 'analogico' ? 'border-[#F37321] bg-[#0f172a] text-[#F37321]' : 'border-gray-700 bg-[#0f172a] text-gray-400 hover:border-gray-500'}`}>
                <Camera className="w-6 h-6 mb-2" />
                <span className="font-bold text-sm text-center">ANALÓGICO</span>
              </button>

              <button onClick={() => setTemplate('deportivo')} className={`flex flex-col items-center p-4 rounded-xl border-2 transition-all duration-300 ${template === 'deportivo' ? 'border-blue-500 bg-[#0f172a] text-blue-400' : 'border-gray-700 bg-[#0f172a] text-gray-400 hover:border-gray-500'}`}>
                <Zap className="w-6 h-6 mb-2" />
                <span className="font-bold text-sm text-center">TIEMPO JUEGO</span>
              </button>

              <button onClick={() => setTemplate('bloque')} className={`flex flex-col items-center p-4 rounded-xl border-2 transition-all duration-300 ${template === 'bloque' ? 'border-indigo-400 bg-indigo-900/30 text-indigo-300' : 'border-gray-700 bg-[#0f172a] text-gray-400 hover:border-gray-500'}`}>
                <Square className="w-6 h-6 mb-2" />
                <span className="font-bold text-sm text-center">CORPORATIVO</span>
              </button>

            </div>
          </div>

          {/* Panel Derecho: Área de Trabajo y Descarga */}
          <div className="lg:w-1/2 flex flex-col">
            <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
              <span className="text-[#F37321]">2.</span> Previsualiza y Descarga
            </h3>
            
            {!imageSrc ? (
              <div 
                className="flex-grow border-2 border-dashed border-gray-600 rounded-2xl p-10 flex flex-col items-center justify-center cursor-pointer hover:border-[#F37321] hover:bg-[#0f172a] transition-all duration-300 group"
                onClick={() => fileInputRef.current.click()}
              >
                <div className="w-20 h-20 bg-gray-800 group-hover:bg-[#17223B] rounded-full flex items-center justify-center mb-6 transition-all duration-300 group-hover:scale-110">
                  <ImageIcon className="w-10 h-10 text-gray-500 group-hover:text-[#F37321]" />
                </div>
                <p className="text-xl font-bold text-white mb-2 text-center">Sube la foto aquí</p>
                <p className="text-gray-500 text-sm text-center">Admite fotos horizontales y verticales</p>
              </div>
            ) : (
              <div className="flex-grow flex flex-col space-y-6">
                <div className="relative w-full overflow-hidden rounded-xl shadow-2xl bg-black flex justify-center border border-gray-700">
                  <canvas 
                    ref={canvasRef} 
                    className="max-w-full h-auto max-h-[50vh] object-contain"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3 mt-auto">
                  <button 
                    onClick={() => fileInputRef.current.click()}
                    className="flex items-center justify-center gap-2 p-3 bg-gray-800 text-white rounded-xl hover:bg-gray-700 transition-all font-bold text-sm"
                  >
                    <Upload className="w-4 h-4" /> CAMBIAR FOTO
                  </button>
                  <button 
                    onClick={downloadImage}
                    className="flex items-center justify-center gap-2 p-3 bg-[#F37321] text-white rounded-xl hover:bg-[#e06518] shadow-[0_0_15px_rgba(243,115,33,0.4)] hover:-translate-y-0.5 transition-all font-black text-sm"
                  >
                    <Download className="w-5 h-5" /> DESCARGAR HD
                  </button>
                </div>
              </div>
            )}
            <input type="file" ref={fileInputRef} onChange={handleImageUpload} accept="image/*" className="hidden"/>
          </div>

        </div>
      </div>
    </div>
  );
}
