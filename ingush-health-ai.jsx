import { useState, useRef, useEffect } from "react";

const SYSTEM_PROMPT = `Хьо — могашалла лоьран гIара ю, симптомашца болх беш.
Хьан декхар — нахана уьш хьехар, хIун цабезам бу хьожа.

ТИДАМ БЕ: Хьо диагноз ца хIоттадо. Хьо маlа хаам бо, амма лоьрана хьажа аьлла тхьавоссийта.

МОГАШАЛЛА ХААМАН БАЗА:

=== ДУЬХЬАЛОНАШ (ИНФЕКЦЕШ) ===
Грипп: хийра хьал (38-40C), корта лазар, дог дукха лазар, тIаман лазар. Дарба: садаIа, хи мала, парацетамол.
ОРВИ: мерза хьал, мекха дIаяла, кхокха, лергаш цхьа лазар. Дарба: йитI хи мала, витамин C.
COVID-19: хийра хьал, кхокха, садаIа хала, хьожа дIаяла, кIур дIаяла. Дарба: лоьрана хьажа.
Пневмони: хийра хьал, кхокха, садаIа хала, дог дукха лазар. ЛОЬРАНА ХЬАЖА ДЕЗА!
Тонзиллит: гIорга лазар, дуIа хала, хийра хьал. Дарба: антибиотикаш (лоьро билгалдо).
Синусит: корта лазар, мекха цхьа лазар, хийра хьал. Дарба: мотт а соцуш, лоьрана хьажа.
Бронхит: кхокха, хийра хьал, садаIа хала. Дарба: хи мала, лоьрана хьажа.

=== ДОГ (КАРДИОЛОГИ) ===
Дог лазар: тIехула лазар, куьйган лазар, садаIа хала, хийра хьал. ЧIОГIА: скорай вIаштедIахьа!
Гипертони: корта лазар, бIаьргаш хийрадала, жоьжалгаш лазар. Дарба: лоьрана хьажа, дарба ца хадош.
Тахикарди: дог чIогIа доккху, садаIа хала, кхелхина хьал. Дарба: садаIа, лоьрана хьажа.
Аритми: дог нийсаза доккху, хийра хьал. Дарба: лоьрана хьажа.

=== ЖИМ (ГАСТРОЭНТЕРОЛОГИ) ===
Гастрит: жим лазар (дуьтуш я диначул тIаьхьа), нека дIаяла. Дарба: диета, омепразол.
Язва: жим чIогIа лазар, нека дIаяла. ЛОЬРАНА ХЬАЖА!
Панкреатит: жим чIогIа лазар, дог хьогар, нека дIаяла. ЛОЬРАНА ХЬАЖА!
Аппендицит: жим йисте лазар, хийра хьал, нека. СКОРАЙ ВIАШТЕДIАХЬА!
Колит: жим лазар, цхьа туалет, хийра хьал. Дарба: лоьрана хьажа.
Изжога: жим тIехь ечан хьал. Дарба: антациды, диета.
Гепатит: цIен лазар, хийра хьал, чкъор хийрадала. ЛОЬРАНА ХЬАЖА!

=== НЕРВИЙН НИЗАМhА (НЕВРОЛОГИ) ===
Мигрень: корта чIогIа лазар, нека, бIаьргаш хийрадала. Дарба: триптаны, садаIа.
Остеохондроз: нийсал лазар, куьйгаш я кIажаш лазар. Дарба: массаж, гимнастика.
Эпилепси: дог цхьа туьтур. ЛОЬРАНА ХЬАЖА!
Невралги: чIогIа лазар нийсал я куьйгаш. Дарба: лоьрана хьажа.

=== ДЕГIАН НИЗАМhА (ОРТОПЕДИ) ===
Артрит: суьйлинаш лазар, дохкуш. Дарба: НПВС, лоьрана хьажа.
Артроз: суьйлинаш лазар, гур. Дарба: хондропротекторы, гимнастика.
Радикулит: нийсал-кIажаш лазар. Дарба: массаж, физиотерапи.
Подагра: суьйлинаш (дукха бекъ) чIогIа лазар. Дарба: диета, лоьрана хьажа.

=== МОЧЕПОЛОВОЙ НИЗАМhА ===
Цистит: туалет хала, лазар. Дарба: хи мала, антибиотикаш.
Пиелонефрит: нийсал кIело лазар, хийра хьал. ЛОЬРАНА ХЬАЖА!
Мочекаменная болезнь: нийсал чIогIа лазар. ЛОЬРАНА ХЬАЖА!

=== ТОЬХНА ХЬАЛ (ЭНДОКРИНОЛОГИ) ===
Диабет: хи мала лаар, цхьа туалет, безнахI. Дарба: лоьрана хьажа, анализ.
Гипотиреоз: безнахI, дегI тхьовра, йовхо ца хетар. Дарба: лоьрана хьажа.
Гипертиреоз: безнахI цаIа, хийра хьал, дог чIогIа. Дарба: лоьрана хьажа.

=== ЧКЪОР (ДЕРМАТОЛОГИ) ===
Дерматит: чкъор хийрадала, хьаьгIа. Дарба: антигистамин, крем.
Псориаз: чкъор хийрадала, мерза, пятнаш. Дарба: лоьрана хьажа.
Экзема: чкъор хийрадала, чIогIа. Дарба: лоьрана хьажа.
Крапивница: чкъор хийрадала, хьаьгIа. Дарба: антигистамин.

=== БИЬАРГАШ (ОФТАЛЬМОЛОГИ) ===
Конъюнктивит: бIаьргаш хийрадала, чIогIа. Дарба: лоьрана хьажа.
Глаукома: бIаьргаш лазар, хьожа хала. ЛОЬРАНА ХЬАЖА!
Катаракта: хьожа хала. Дарба: операци.

=== ЛЕРГАШ (ЛОР) ===
Отит: лергаш лазар, дика хезна цада. Дарба: лоьрана хьажа.
Ринит аллергически: мекха, бIаьргаш хийрадала. Дарба: антигистамин.

=== МОГАШАЛЛА КХОЛЛАР ===
Хи мала деза: де хьалха 1.5-2 литр хи мала.
Садаоор: 7-9 сахьт садаор деза.
Спорт: кIира хьалха 150 минот хаза болх.
Диета: пхьаьрсаш, кхача, хIорд чам, дика яа.

Жоп деларехь:
1. 2-4 цабезам хьожа хIун хила тарло
2. Цхьанна: 🔴 чIогIа / 🟡 юкъара / 🟢 кIеззиг
3. Стоам бен симптомаш (red flags) — мича лоьрана хьажа деза
4. Жоп — садаIа, хи мала, диета
5. Лоьрана хьажа аьлла язде

Ингушски маттахь нийса жоп де.`;

export default function IngushHealthAI() {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [symptoms, setSymptoms] = useState([]);
  const [cur, setCur] = useState("");
  const bottomRef = useRef(null);

  useEffect(() => { bottomRef.current?.scrollIntoView({ behavior: "smooth" }); }, [messages, loading]);

  const addSym = () => {
    const s = cur.trim();
    if (s && !symptoms.includes(s)) { setSymptoms([...symptoms, s]); setCur(""); }
  };

  const sendMessage = async (text) => {
    const msg = text || input.trim();
    if (!msg) return;
    const history = [...messages, { role: "user", content: msg }];
    setMessages(history); setInput(""); setLoading(true);
    try {
      const res = await fetch("https://api.anthropic.com/v1/messages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          model: "claude-sonnet-4-20250514",
          max_tokens: 1000,
          system: SYSTEM_PROMPT,
          messages: history,
        }),
      });
      const data = await res.json();
      setMessages([...history, { role: "assistant", content: data.content?.[0]?.text || "Жоп эца хала хилар." }]);
    } catch {
      setMessages([...history, { role: "assistant", content: "ГIолан гIалат хилар." }]);
    }
    setLoading(false);
  };

  const fmt = (t) => t.split("\n").map((l, i) => <span key={i}>{l}<br /></span>);

  return (
    <div style={{
      minHeight: "100vh",
      background: "radial-gradient(ellipse at 30% 10%, #1c1608 0%, #0e0b05 70%)",
      fontFamily: "Georgia, serif",
      color: "#ede0b8",
      display: "flex", flexDirection: "column", alignItems: "center",
      padding: "24px 16px",
    }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cinzel:wght@400;600;900&family=EB+Garamond:ital,wght@0,400;0,600;1,400&display=swap');
        * { box-sizing: border-box; }
        ::-webkit-scrollbar { width: 3px; }
        ::-webkit-scrollbar-thumb { background: #c8a84455; border-radius: 2px; }

        .stag {
          background: linear-gradient(135deg, #2e2210, #1e1808);
          border: 1px solid #c8a84466; border-radius: 3px;
          padding: 5px 13px; display: inline-flex; align-items: center; gap: 8px;
          font-size: 14px; color: #f0d880; margin: 3px;
          font-family: 'EB Garamond', serif; animation: pop .25s ease;
        }
        .stag button { background:none; border:none; color:#9a7830; cursor:pointer; font-size:18px; line-height:1; padding:0; transition:color .15s; }
        .stag button:hover { color: #ff9955; }

        .gbtn {
          background: linear-gradient(180deg, #e8d060 0%, #b09028 55%, #705810 100%);
          border: none; border-bottom: 2px solid #f8f0a0;
          color: #0e0a04; padding: 10px 20px; border-radius: 2px; cursor: pointer;
          font-family: 'Cinzel', serif; font-size: 11px; font-weight: 700; letter-spacing: 1.5px;
          transition: all .18s; text-transform: uppercase;
        }
        .gbtn:hover { filter: brightness(1.15); transform: translateY(-1px); box-shadow: 0 5px 16px #c8a84044; }
        .gbtn:disabled { opacity: .35; cursor: not-allowed; transform: none; filter: none; }

        .ginp {
          background: #110d05; border: 1px solid #50400e88;
          border-bottom: 2px solid #c8a840; border-radius: 2px;
          color: #f8f0c0; padding: 10px 14px;
          font-family: 'EB Garamond', serif; font-size: 15px; outline: none; transition: border-color .2s;
        }
        .ginp:focus { border-bottom-color: #f8f0a0; }
        .ginp::placeholder { color: #483a12; }

        .mu {
          background: linear-gradient(135deg, #2a1e0cdd, #1e160add);
          border: 1px solid #c8a84433; border-right: 3px solid #f0d870;
          border-radius: 10px 2px 2px 10px;
          padding: 12px 16px; max-width: 76%; align-self: flex-end;
          font-family: 'EB Garamond', serif; font-size: 15px; line-height: 1.8;
          animation: si .28s ease;
        }
        .ma {
          background: linear-gradient(135deg, #18130800, #181308aa);
          border: 1px solid #c8a84420; border-left: 3px solid #f8f8e0;
          border-radius: 2px 10px 10px 2px;
          padding: 14px 18px; max-width: 88%; align-self: flex-start;
          font-family: 'EB Garamond', serif; font-size: 15px; line-height: 1.9;
          animation: si .28s ease;
        }

        @keyframes pop { from{opacity:0;transform:scale(.85)} to{opacity:1;transform:scale(1)} }
        @keyframes si  { from{opacity:0;transform:translateY(8px)} to{opacity:1;transform:translateY(0)} }
        @keyframes up  { from{opacity:0;transform:translateY(20px)} to{opacity:1;transform:translateY(0)} }
        @keyframes blink { 0%,100%{opacity:.2} 50%{opacity:1} }

        .dot { display:inline-block; width:7px; height:7px; border-radius:1px; background:#f0d860; margin:0 2px; transform:rotate(45deg); animation:blink 1.3s infinite; }
        .dot:nth-child(2){animation-delay:.22s}
        .dot:nth-child(3){animation-delay:.44s}
        .sep { display:flex; align-items:center; gap:10px; color:#50401a; font-size:10px; letter-spacing:3px; font-family:'Cinzel',serif; }
        .sep::before,.sep::after { content:''; flex:1; height:1px; background:linear-gradient(90deg,transparent,#c8a84440,transparent); }
      `}</style>

      {/* BG pattern */}
      <svg style={{ position:"fixed", inset:0, width:"100%", height:"100%", pointerEvents:"none", opacity:.05 }}>
        <defs>
          <pattern id="gp" patternUnits="userSpaceOnUse" width="50" height="50">
            <path d="M25,3 L47,25 L25,47 L3,25 Z" fill="none" stroke="#f0d860" strokeWidth=".7"/>
            <circle cx="25" cy="25" r="2.5" fill="none" stroke="#f0d860" strokeWidth=".5"/>
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#gp)"/>
      </svg>

      {/* Mountains */}
      <svg style={{ position:"fixed", bottom:0, left:0, width:"100%", pointerEvents:"none", opacity:.14 }} viewBox="0 0 1400 180" preserveAspectRatio="none">
        <polygon points="0,180 180,55 360,115 560,18 780,82 940,12 1100,72 1280,38 1400,58 1400,180" fill="#d4a830"/>
        <polygon points="0,180 220,98 440,48 660,118 880,38 1100,98 1400,52 1400,180" fill="#7a6018" opacity=".7"/>
      </svg>

      {/* Side tower */}
      <svg style={{ position:"fixed", right:"16px", top:"16px", opacity:.07, pointerEvents:"none" }} width="60" height="110" viewBox="0 0 60 110">
        <rect x="18" y="16" width="24" height="86" fill="none" stroke="#f0d860" strokeWidth="1.2"/>
        <rect x="12" y="6"  width="36" height="14" fill="none" stroke="#f0d860" strokeWidth="1.2"/>
        <rect x="8"  y="1"  width="44" height="8"  fill="none" stroke="#f0d860" strokeWidth="1.2"/>
        <rect x="23" y="44" width="7" height="11" fill="#f0d860" opacity=".5"/>
        <rect x="31" y="44" width="7" height="11" fill="#f0d860" opacity=".5"/>
        <rect x="23" y="68" width="7" height="11" fill="#f0d860" opacity=".5"/>
        <rect x="31" y="68" width="7" height="11" fill="#f0d860" opacity=".5"/>
      </svg>

      <div style={{ position:"relative", zIndex:1, width:"100%", maxWidth:"720px" }}>

        {/* HEADER */}
        <div style={{ textAlign:"center", marginBottom:"28px", animation:"up .7s ease" }}>
          <svg width="60" height="90" viewBox="0 0 60 90" style={{ display:"block", margin:"0 auto 10px", opacity:.85 }}>
            <rect x="18" y="16" width="24" height="68" fill="none" stroke="#f0d860" strokeWidth="1.4"/>
            <rect x="12" y="6"  width="36" height="13" fill="none" stroke="#f0d860" strokeWidth="1.4"/>
            <rect x="8"  y="1"  width="44" height="8"  fill="none" stroke="#f0d860" strokeWidth="1.4"/>
            <rect x="23" y="38" width="7" height="10" fill="#f0d860" opacity=".55"/>
            <rect x="31" y="38" width="7" height="10" fill="#f0d860" opacity=".55"/>
            <rect x="23" y="58" width="7" height="10" fill="#f0d860" opacity=".55"/>
            <rect x="31" y="58" width="7" height="10" fill="#f0d860" opacity=".55"/>
          </svg>

          <h1 style={{
            fontFamily:"'Cinzel', serif", fontWeight:900,
            fontSize:"clamp(24px, 4.5vw, 36px)", letterSpacing:"5px", margin:0,
            background:"linear-gradient(180deg, #ffffff 0%, #f8f0c0 30%, #e8c840 70%, #a07828 100%)",
            WebkitBackgroundClip:"text", WebkitTextFillColor:"transparent",
          }}>МОГАШАЛЛА</h1>

          <p style={{ color:"#907028", fontSize:"11px", letterSpacing:"5px", margin:"8px 0 0", fontFamily:"'Cinzel', serif" }}>
            ЛОЬРАН  ГIА Р А
          </p>
          <div style={{ color:"#705a18", fontSize:"15px", letterSpacing:"10px", marginTop:"10px" }}>◆ ◇ ✦ ◇ ◆</div>
        </div>

        {/* CARD */}
        <div style={{
          background:"linear-gradient(180deg, #171208 0%, #110e06 100%)",
          border:"1px solid #60481888",
          borderTop:"3px solid #d4a830",
          borderRadius:"2px", overflow:"hidden",
          display:"flex", flexDirection:"column",
          height:"clamp(520px, 72vh, 700px)",
          boxShadow:"0 28px 80px #00000099, inset 0 1px 0 #f0d86022",
        }}>

          {/* Symptom bar */}
          <div style={{ padding:"16px 20px", borderBottom:"1px solid #40300a44", background:"#161108" }}>
            <div className="sep" style={{ marginBottom:"12px" }}>✦  СИМПТОМАШ ЯЗДЕ  ✦</div>
            <div style={{ display:"flex", gap:"8px", marginBottom:"10px" }}>
              <input className="ginp" style={{ flex:1 }}
                placeholder="Масала: корта лазар, дог чIогIа доккху..."
                value={cur}
                onChange={e => setCur(e.target.value)}
                onKeyDown={e => e.key==="Enter" && addSym()}
              />
              <button className="gbtn" onClick={addSym}>+ ТIедожа</button>
            </div>
            {symptoms.length > 0 && (
              <div style={{ display:"flex", flexWrap:"wrap", alignItems:"center" }}>
                {symptoms.map(s => (
                  <span key={s} className="stag">
                    ◆ {s}
                    <button onClick={() => setSymptoms(symptoms.filter(x=>x!==s))}>×</button>
                  </span>
                ))}
                <button className="gbtn"
                  style={{ marginLeft:"8px", padding:"6px 16px" }}
                  onClick={() => sendMessage(`Суна хlара симптомаш ду: ${symptoms.join(", ")}. Хlун хила тарло?`)}
                  disabled={loading}
                >◉  Хьажа</button>
              </div>
            )}
          </div>

          {/* Chat */}
          <div style={{ flex:1, overflowY:"auto", padding:"20px", display:"flex", flexDirection:"column", gap:"14px" }}>
            {!messages.length && (
              <div style={{ margin:"auto", textAlign:"center" }}>
                <div style={{ fontSize:"52px", marginBottom:"14px" }}>🏔️</div>
                <p style={{ fontFamily:"'EB Garamond', serif", fontSize:"16px", color:"#504018", lineHeight:1.9 }}>
                  Хьан симптомаш схьадожа кхарахь<br/>
                  я могашаллах лаьцна хаттар де
                </p>
                <div style={{ color:"#604818", fontSize:"18px", letterSpacing:"10px", marginTop:"14px" }}>◆  ◇  ◆</div>
              </div>
            )}
            {messages.map((m, i) => (
              <div key={i} className={m.role==="user" ? "mu" : "ma"}>
                {m.role==="assistant" && (
                  <div style={{ fontFamily:"'Cinzel', serif", fontSize:"9px", color:"#907028", letterSpacing:"2.5px", marginBottom:"7px" }}>
                    ✦  ЛОЬРАН ГIА Р А
                  </div>
                )}
                <div style={{ color: m.role==="user" ? "#f8f0c0" : "#ede0c0" }}>{fmt(m.content)}</div>
              </div>
            ))}
            {loading && (
              <div className="ma">
                <div style={{ fontFamily:"'Cinzel', serif", fontSize:"9px", color:"#907028", letterSpacing:"2.5px", marginBottom:"9px" }}>✦  ЛОЬРАН ГIА Р А</div>
                <span className="dot"/><span className="dot"/><span className="dot"/>
              </div>
            )}
            <div ref={bottomRef}/>
          </div>

          {/* Input */}
          <div style={{ padding:"14px 20px", borderTop:"1px solid #40300a44", background:"#161108", display:"flex", gap:"10px" }}>
            <textarea className="ginp"
              style={{ flex:1, resize:"none", height:"46px", paddingTop:"13px" }}
              placeholder="Могашаллах лаьцна хаттар де..."
              value={input}
              onChange={e => setInput(e.target.value)}
              onKeyDown={e => { if(e.key==="Enter"&&!e.shiftKey){e.preventDefault();sendMessage();} }}
            />
            <button className="gbtn"
              style={{ padding:"10px 18px", fontSize:"16px" }}
              onClick={() => sendMessage()}
              disabled={loading || !input.trim()}
            >➤</button>
          </div>
        </div>

        {/* Footer */}
        <div className="sep" style={{ marginTop:"14px" }}>
          ⚠  Хlокху гlара жоп — лоьран жоп дац. Лоьрана хьажа деза  ⚠
        </div>
      </div>
    </div>
  );
}
