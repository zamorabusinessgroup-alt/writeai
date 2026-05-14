import { useState, useEffect, useRef } from "react";

const FREE_LIMIT = 3;
const STORAGE_KEY = "aiwriter_uses";

const DOCUMENT_TYPES = [
  { id: "email", label: "Email Profesional", icon: "✉️", desc: "Emails formales, respuestas, solicitudes", prompt: "Escribe un email profesional" },
  { id: "cv", label: "Carta de Presentación", icon: "📄", desc: "Para trabajos y oportunidades", prompt: "Escribe una carta de presentación" },
  { id: "contract", label: "Contrato Simple", icon: "📋", desc: "Acuerdos y contratos básicos", prompt: "Escribe un contrato simple" },
  { id: "apology", label: "Carta de Disculpa", icon: "🙏", desc: "Disculpas formales o personales", prompt: "Escribe una carta de disculpa" },
  { id: "complaint", label: "Carta de Reclamo", icon: "⚡", desc: "Reclamos a empresas o servicios", prompt: "Escribe una carta de reclamo" },
  { id: "social", label: "Post para Redes", icon: "📱", desc: "Instagram, LinkedIn, Facebook", prompt: "Escribe un post para redes sociales" },
  { id: "letter", label: "Carta Formal", icon: "📮", desc: "Cartas a instituciones o personas", prompt: "Escribe una carta formal" },
  { id: "bio", label: "Biografía / Perfil", icon: "👤", desc: "Bio profesional o personal", prompt: "Escribe una biografía profesional" },
];

const TONES = ["Profesional", "Amigable", "Formal", "Urgente", "Empático", "Persuasivo"];
const LANGS = ["Español", "English", "Português", "Français", "Deutsch", "Italiano"];

function PaywallModal({ onClose }) {
  const [hoveredPlan, setHoveredPlan] = useState(null);
  return (
    <div style={{ position:"fixed",inset:0,zIndex:1000,background:"rgba(0,0,0,0.85)",display:"flex",alignItems:"center",justifyContent:"center",padding:"1rem",backdropFilter:"blur(8px)",animation:"fadeIn .25s ease" }}>
      <div style={{ background:"#0f0f0f",border:"1px solid #2a2a2a",borderRadius:"24px",padding:"2.5rem 2rem",maxWidth:"520px",width:"100%",position:"relative",boxShadow:"0 0 80px rgba(99,102,241,0.15)" }}>
        <div style={{ textAlign:"center",marginBottom:"1.5rem" }}>
          <div style={{ width:64,height:64,background:"linear-gradient(135deg,#6366f1,#8b5cf6)",borderRadius:"50%",display:"flex",alignItems:"center",justifyContent:"center",fontSize:28,margin:"0 auto 1rem",boxShadow:"0 0 40px rgba(99,102,241,0.4)" }}>🔒</div>
          <h2 style={{ color:"#fff",fontSize:"1.5rem",fontFamily:"'Playfair Display',serif",margin:"0 0 .5rem" }}>Alcanzaste tu límite gratuito</h2>
          <p style={{ color:"#888",fontSize:".9rem",margin:0,lineHeight:1.6 }}>Usaste tus 3 documentos gratuitos. Elige un plan para continuar.</p>
        </div>
        <div style={{ display:"flex",gap:"1rem",marginBottom:"1.5rem" }}>
          <div onMouseEnter={()=>setHoveredPlan("basic")} onMouseLeave={()=>setHoveredPlan(null)} style={{ flex:1,border:hoveredPlan==="basic"?"1.5px solid #6366f1":"1.5px solid #2a2a2a",borderRadius:"16px",padding:"1.4rem 1rem",cursor:"pointer",transition:"all .2s",background:hoveredPlan==="basic"?"rgba(99,102,241,0.06)":"transparent" }}>
            <div style={{ fontSize:"1.6rem",marginBottom:".3rem" }}>💼</div>
            <div style={{ color:"#fff",fontWeight:600,fontSize:"1rem",marginBottom:".2rem" }}>Básico</div>
            <div style={{ color:"#6366f1",fontSize:"1.8rem",fontWeight:700,margin:".4rem 0" }}>$5<span style={{ fontSize:".9rem",color:"#666",fontWeight:400 }}>/mes</span></div>
            <div style={{ color:"#888",fontSize:".8rem",lineHeight:1.8 }}>✓ 50 documentos/mes<br/>✓ Español e Inglés<br/>✓ Emails, CVs, cartas<br/>✓ Soporte básico</div>
          </div>
          <div onMouseEnter={()=>setHoveredPlan("pro")} onMouseLeave={()=>setHoveredPlan(null)} style={{ flex:1,border:"1.5px solid #6366f1",borderRadius:"16px",padding:"1.4rem 1rem",cursor:"pointer",transition:"all .2s",background:hoveredPlan==="pro"?"rgba(99,102,241,0.12)":"rgba(99,102,241,0.05)",position:"relative",overflow:"hidden" }}>
            <div style={{ position:"absolute",top:12,right:12,background:"linear-gradient(135deg,#6366f1,#8b5cf6)",color:"#fff",fontSize:"10px",fontWeight:700,padding:"2px 8px",borderRadius:"99px" }}>MÁS POPULAR</div>
            <div style={{ fontSize:"1.6rem",marginBottom:".3rem" }}>⭐</div>
            <div style={{ color:"#fff",fontWeight:600,fontSize:"1rem",marginBottom:".2rem" }}>Pro</div>
            <div style={{ color:"#8b5cf6",fontSize:"1.8rem",fontWeight:700,margin:".4rem 0" }}>$10<span style={{ fontSize:".9rem",color:"#666",fontWeight:400 }}>/mes</span></div>
            <div style={{ color:"#888",fontSize:".8rem",lineHeight:1.8 }}>✓ Documentos ilimitados<br/>✓ Todos los idiomas<br/>✓ Todos los tipos<br/>✓ Soporte prioritario<br/>✓ Sin marca de agua</div>
          </div>
        </div>
        <div style={{ textAlign:"center",marginBottom:"1rem" }}>
          <div style={{ display:"inline-flex",alignItems:"center",gap:".4rem",background:"#1a1a1a",border:"1px solid #2a2a2a",borderRadius:"8px",padding:".5rem 1rem",color:"#666",fontSize:".8rem" }}>🔐 Pago seguro con Stripe · Cancela cuando quieras</div>
        </div>
        <p style={{ textAlign:"center",color:"#444",fontSize:".75rem",margin:0 }}>Conecta Stripe para recibir pagos en tu cuenta bancaria</p>
        <button onClick={onClose} style={{ position:"absolute",top:16,right:16,background:"none",border:"none",color:"#555",fontSize:"1.2rem",cursor:"pointer",width:32,height:32,borderRadius:"50%",display:"flex",alignItems:"center",justifyContent:"center" }}>✕</button>
      </div>
    </div>
  );
}

function ResultView({ result, onBack }) {
  const [copied, setCopied] = useState(false);
  const handleCopy = () => {
    navigator.clipboard.writeText(result).catch(()=>{});
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };
  return (
    <div style={{ animation:"slideUp .35s ease" }}>
      <div style={{ background:"#0f0f0f",border:"1px solid #2a2a2a",borderRadius:"20px",padding:"2rem",marginBottom:"1rem",position:"relative" }}>
        <div style={{ position:"absolute",top:16,right:16 }}>
          <button onClick={handleCopy} style={{ background:copied?"#16a34a":"rgba(99,102,241,0.15)",border:`1px solid ${copied?"#16a34a":"#6366f1"}`,color:copied?"#fff":"#6366f1",padding:"6px 14px",borderRadius:"8px",fontSize:".8rem",cursor:"pointer",transition:"all .2s",fontFamily:"inherit" }}>{copied?"✓ Copiado":"Copiar"}</button>
        </div>
        <pre style={{ color:"#e0e0e0",fontSize:".9rem",lineHeight:1.8,whiteSpace:"pre-wrap",fontFamily:"'Georgia',serif",margin:0,paddingRight:"5rem" }}>{result}</pre>
      </div>
      <button onClick={onBack} style={{ background:"none",border:"1px solid #2a2a2a",color:"#888",padding:"10px 20px",borderRadius:"10px",cursor:"pointer",fontSize:".85rem",fontFamily:"inherit" }}>← Crear otro documento</button>
    </div>
  );
}

export default function AIWriterApp() {
  const [usesLeft, setUsesLeft] = useState(FREE_LIMIT);
  const [showPaywall, setShowPaywall] = useState(false);
  const [selectedType, setSelectedType] = useState(null);
  const [step, setStep] = useState("home");
  const [formData, setFormData] = useState({ topic:"",tone:"Profesional",lang:"Español",details:"" });
  const [result, setResult] = useState("");
  const [error, setError] = useState("");
  const textareaRef = useRef(null);

  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved !== null) setUsesLeft(parseInt(saved, 10));
  }, []);

  const saveUses = (n) => { setUsesLeft(n); localStorage.setItem(STORAGE_KEY, n); };

  const handleSelectType = (type) => {
    if (usesLeft <= 0) { setShowPaywall(true); return; }
    setSelectedType(type); setStep("form");
    setFormData({ topic:"",tone:"Profesional",lang:"Español",details:"" }); setResult("");
  };

  const handleGenerate = async () => {
    if (!formData.topic.trim()) { setError("Por favor describe qué necesitas escribir."); return; }
    if (usesLeft <= 0) { setShowPaywall(true); return; }
    setError(""); setStep("loading");
    const systemPrompt = `Eres un experto redactor profesional. Genera documentos de alta calidad, listos para usar. Responde SOLO con el documento solicitado, sin explicaciones ni comentarios adicionales. El documento debe ser completo, profesional y directamente utilizable.`;
    const userPrompt = `Tipo de documento: ${selectedType.label}\nIdioma: ${formData.lang}\nTono: ${formData.tone}\nTema/Asunto: ${formData.topic}\n${formData.details?`Detalles adicionales: ${formData.details}`:""}\n\nGenera el documento completo, bien estructurado, listo para usar.`;
    try {
      const response = await fetch("https://api.anthropic.com/v1/messages", {
        method:"POST", headers:{"Content-Type":"application/json"},
        body: JSON.stringify({ model:"claude-sonnet-4-20250514",max_tokens:1000,system:systemPrompt,messages:[{role:"user",content:userPrompt}] })
      });
      const data = await response.json();
      const text = data.content?.map(b=>b.text||"").join("") || "";
      if (!text) throw new Error("Sin respuesta");
      saveUses(usesLeft - 1); setResult(text); setStep("result");
    } catch(e) {
      setError("Hubo un error. Intenta de nuevo."); setStep("form");
    }
  };

  const usesDisplay = Array.from({length:FREE_LIMIT},(_,i)=>i<usesLeft);

  return (
    <div style={{ minHeight:"100vh",background:"#080808",color:"#fff",fontFamily:"'DM Sans',system-ui,sans-serif" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@300;400;500;600&family=Playfair+Display:wght@400;600;700&display=swap');
        @keyframes fadeIn{from{opacity:0}to{opacity:1}}
        @keyframes slideUp{from{opacity:0;transform:translateY(20px)}to{opacity:1;transform:translateY(0)}}
        @keyframes spin{to{transform:rotate(360deg)}}
        @keyframes pulse{0%,100%{opacity:1}50%{opacity:.4}}
        ::-webkit-scrollbar{width:6px}::-webkit-scrollbar-track{background:#0f0f0f}::-webkit-scrollbar-thumb{background:#2a2a2a;border-radius:3px}
        textarea{resize:none}textarea:focus,input:focus{outline:none!important}
        select option{background:#1a1a1a;color:#e0e0e0}
      `}</style>
      {showPaywall && <PaywallModal onClose={()=>setShowPaywall(false)}/>}
      <div style={{ maxWidth:780,margin:"0 auto",padding:"2rem 1.2rem" }}>
        <div style={{ marginBottom:"2.5rem",animation:"fadeIn .5s ease" }}>
          <div style={{ display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom:"1.5rem" }}>
            <div style={{ display:"flex",alignItems:"center",gap:".7rem" }}>
              <div style={{ width:40,height:40,background:"linear-gradient(135deg,#6366f1,#8b5cf6)",borderRadius:"12px",display:"flex",alignItems:"center",justifyContent:"center",fontSize:"1.2rem",boxShadow:"0 0 20px rgba(99,102,241,0.3)" }}>✍️</div>
              <div>
                <div style={{ fontFamily:"'Playfair Display',serif",fontSize:"1.2rem",fontWeight:600,color:"#fff" }}>WriteAI</div>
                <div style={{ fontSize:".7rem",color:"#555",marginTop:"-2px" }}>Redactor inteligente</div>
              </div>
            </div>
            <div style={{ display:"flex",alignItems:"center",gap:".6rem",background:"#0f0f0f",border:"1px solid #1e1e1e",padding:".5rem .9rem",borderRadius:"99px" }}>
              <span style={{ fontSize:".75rem",color:"#555" }}>Usos gratuitos</span>
              <div style={{ display:"flex",gap:"4px" }}>
                {usesDisplay.map((active,i)=>(
                  <div key={i} style={{ width:8,height:8,borderRadius:"50%",background:active?"#6366f1":"#2a2a2a",boxShadow:active?"0 0 8px rgba(99,102,241,0.6)":"none",transition:"all .3s" }}/>
                ))}
              </div>
              {usesLeft===0&&<span onClick={()=>setShowPaywall(true)} style={{ fontSize:".7rem",color:"#6366f1",cursor:"pointer",textDecoration:"underline" }}>Ver planes</span>}
            </div>
          </div>
          {step==="home"&&<>
            <h1 style={{ fontFamily:"'Playfair Display',serif",fontSize:"clamp(1.8rem,5vw,2.6rem)",fontWeight:700,margin:"0 0 .6rem",lineHeight:1.2,background:"linear-gradient(135deg,#fff 40%,#6366f1)",WebkitBackgroundClip:"text",WebkitTextFillColor:"transparent" }}>Escribe cualquier documento en segundos</h1>
            <p style={{ color:"#666",fontSize:"1rem",margin:0,lineHeight:1.6 }}>Emails, contratos, cartas, CVs y más — con IA profesional. En cualquier idioma.</p>
          </>}
        </div>

        {step==="home"&&(
          <div style={{ animation:"slideUp .4s ease" }}>
            {usesLeft===0&&(
              <div style={{ background:"rgba(99,102,241,0.08)",border:"1px solid rgba(99,102,241,0.3)",borderRadius:"14px",padding:"1rem 1.2rem",marginBottom:"1.5rem",display:"flex",alignItems:"center",gap:".8rem" }}>
                <span style={{ fontSize:"1.2rem" }}>🔒</span>
                <div>
                  <div style={{ color:"#a5b4fc",fontSize:".85rem",fontWeight:500 }}>Límite gratuito alcanzado</div>
                  <div style={{ color:"#666",fontSize:".78rem" }}>Elige un plan desde $5/mes para seguir usando WriteAI</div>
                </div>
                <button onClick={()=>setShowPaywall(true)} style={{ marginLeft:"auto",background:"linear-gradient(135deg,#6366f1,#8b5cf6)",border:"none",color:"#fff",padding:"7px 16px",borderRadius:"8px",fontSize:".8rem",cursor:"pointer",fontFamily:"inherit",fontWeight:500,whiteSpace:"nowrap" }}>Ver planes →</button>
              </div>
            )}
            <div style={{ display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(170px,1fr))",gap:".8rem" }}>
              {DOCUMENT_TYPES.map(type=>(
                <div key={type.id} onClick={()=>handleSelectType(type)} style={{ background:"#0f0f0f",border:"1px solid #1e1e1e",borderRadius:"16px",padding:"1.2rem 1rem",cursor:usesLeft>0?"pointer":"not-allowed",transition:"all .2s",opacity:usesLeft>0?1:0.5,position:"relative",overflow:"hidden" }}
                  onMouseEnter={e=>{if(usesLeft>0){e.currentTarget.style.border="1px solid #6366f1";e.currentTarget.style.background="rgba(99,102,241,0.06)"}}}
                  onMouseLeave={e=>{e.currentTarget.style.border="1px solid #1e1e1e";e.currentTarget.style.background="#0f0f0f"}}>
                  <div style={{ fontSize:"1.6rem",marginBottom:".5rem" }}>{type.icon}</div>
                  <div style={{ color:"#e0e0e0",fontSize:".9rem",fontWeight:500,marginBottom:".3rem" }}>{type.label}</div>
                  <div style={{ color:"#555",fontSize:".75rem",lineHeight:1.5 }}>{type.desc}</div>
                  {usesLeft===0&&<div style={{ position:"absolute",top:8,right:8,fontSize:".65rem",color:"#6366f1" }}>🔒</div>}
                </div>
              ))}
            </div>
            <div style={{ marginTop:"2rem",textAlign:"center" }}>
              <div style={{ color:"#333",fontSize:".8rem" }}>{usesLeft>0?`Tienes ${usesLeft} uso${usesLeft!==1?"s":""} gratuito${usesLeft!==1?"s":""}  · Planes desde $5/mes`:"Planes desde $5/mes · Cancela cuando quieras"}</div>
            </div>
          </div>
        )}

        {step==="form"&&selectedType&&(
          <div style={{ animation:"slideUp .35s ease" }}>
            <div style={{ display:"flex",alignItems:"center",gap:".8rem",marginBottom:"1.5rem" }}>
              <button onClick={()=>setStep("home")} style={{ background:"none",border:"none",color:"#555",cursor:"pointer",fontSize:"1.2rem",padding:"4px" }}>←</button>
              <span style={{ fontSize:"1.4rem" }}>{selectedType.icon}</span>
              <div>
                <div style={{ color:"#fff",fontWeight:500 }}>{selectedType.label}</div>
                <div style={{ color:"#555",fontSize:".78rem" }}>Te quedan {usesLeft} uso{usesLeft!==1?"s":""} gratuito{usesLeft!==1?"s":""}</div>
              </div>
            </div>
            <div style={{ display:"flex",flexDirection:"column",gap:"1rem" }}>
              <div>
                <label style={{ display:"block",color:"#888",fontSize:".8rem",marginBottom:".4rem" }}>¿Sobre qué necesitas escribir? *</label>
                <textarea ref={textareaRef} rows={3} placeholder="Describe qué necesitas..." value={formData.topic} onChange={e=>setFormData({...formData,topic:e.target.value})}
                  style={{ width:"100%",background:"#0f0f0f",border:"1px solid #2a2a2a",borderRadius:"12px",padding:".9rem 1rem",color:"#e0e0e0",fontSize:".9rem",lineHeight:1.6,fontFamily:"inherit",transition:"border .2s",boxSizing:"border-box" }}
                  onFocus={e=>e.target.style.borderColor="#6366f1"} onBlur={e=>e.target.style.borderColor="#2a2a2a"}/>
              </div>
              <div style={{ display:"flex",gap:"1rem",flexWrap:"wrap" }}>
                <div style={{ flex:1,minWidth:"140px" }}>
                  <label style={{ display:"block",color:"#888",fontSize:".8rem",marginBottom:".4rem" }}>Tono</label>
                  <select value={formData.tone} onChange={e=>setFormData({...formData,tone:e.target.value})} style={{ width:"100%",background:"#0f0f0f",border:"1px solid #2a2a2a",borderRadius:"10px",padding:".75rem 1rem",color:"#e0e0e0",fontSize:".85rem",fontFamily:"inherit",appearance:"none",cursor:"pointer" }}>
                    {TONES.map(t=><option key={t}>{t}</option>)}
                  </select>
                </div>
                <div style={{ flex:1,minWidth:"140px" }}>
                  <label style={{ display:"block",color:"#888",fontSize:".8rem",marginBottom:".4rem" }}>Idioma</label>
                  <select value={formData.lang} onChange={e=>setFormData({...formData,lang:e.target.value})} style={{ width:"100%",background:"#0f0f0f",border:"1px solid #2a2a2a",borderRadius:"10px",padding:".75rem 1rem",color:"#e0e0e0",fontSize:".85rem",fontFamily:"inherit",appearance:"none",cursor:"pointer" }}>
                    {LANGS.map(l=><option key={l}>{l}</option>)}
                  </select>
                </div>
              </div>
              <div>
                <label style={{ display:"block",color:"#888",fontSize:".8rem",marginBottom:".4rem" }}>Detalles adicionales <span style={{ color:"#555" }}>(opcional)</span></label>
                <textarea rows={2} placeholder="Nombres, fechas, datos específicos..." value={formData.details} onChange={e=>setFormData({...formData,details:e.target.value})}
                  style={{ width:"100%",background:"#0f0f0f",border:"1px solid #2a2a2a",borderRadius:"12px",padding:".9rem 1rem",color:"#e0e0e0",fontSize:".9rem",lineHeight:1.6,fontFamily:"inherit",transition:"border .2s",boxSizing:"border-box" }}
                  onFocus={e=>e.target.style.borderColor="#6366f1"} onBlur={e=>e.target.style.borderColor="#2a2a2a"}/>
              </div>
              {error&&<div style={{ background:"rgba(239,68,68,0.08)",border:"1px solid rgba(239,68,68,0.3)",borderRadius:"10px",padding:".75rem 1rem",color:"#f87171",fontSize:".85rem" }}>{error}</div>}
              <button onClick={handleGenerate} style={{ background:"linear-gradient(135deg,#6366f1,#8b5cf6)",border:"none",color:"#fff",padding:"14px 28px",borderRadius:"12px",fontSize:"1rem",cursor:"pointer",fontFamily:"inherit",fontWeight:500,boxShadow:"0 4px 20px rgba(99,102,241,0.35)",transition:"all .2s" }}
                onMouseEnter={e=>e.target.style.transform="translateY(-1px)"} onMouseLeave={e=>e.target.style.transform="translateY(0)"}>
                ✨ Generar documento
              </button>
            </div>
          </div>
        )}

        {step==="loading"&&(
          <div style={{ display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",minHeight:"300px",animation:"fadeIn .3s ease",gap:"1.5rem" }}>
            <div style={{ width:56,height:56,border:"3px solid #1e1e1e",borderTopColor:"#6366f1",borderRadius:"50%",animation:"spin .8s linear infinite" }}/>
            <div style={{ textAlign:"center" }}>
              <div style={{ color:"#e0e0e0",fontSize:"1rem",marginBottom:".4rem" }}>Escribiendo tu documento...</div>
              <div style={{ color:"#555",fontSize:".8rem",animation:"pulse 1.5s ease infinite" }}>La IA está trabajando para ti</div>
            </div>
          </div>
        )}

        {step==="result"&&<ResultView result={result} onBack={()=>setStep("home")}/>}

        {step==="home"&&(
          <div style={{ marginTop:"3rem",paddingTop:"1.5rem",borderTop:"1px solid #1a1a1a",display:"flex",justifyContent:"space-between",alignItems:"center",flexWrap:"wrap",gap:".5rem" }}>
            <span style={{ color:"#333",fontSize:".75rem" }}>WriteAI — Redactor con IA · Global</span>
            <div style={{ display:"flex",gap:"1rem" }}>
              <span onClick={()=>setShowPaywall(true)} style={{ color:"#555",fontSize:".75rem",cursor:"pointer" }}>Planes $5 / $10</span>
              <span style={{ color:"#333",fontSize:".75rem" }}>3 usos gratis</span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
