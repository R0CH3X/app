import React, { useState } from 'react';
import {
  Bot,
  Globe,
  Headphones,
  RefreshCw,
  CheckCircle2,
  ArrowRight,
  DollarSign,
  PhoneCall,
  TrendingUp,
  Clock,
  Sparkles,
  ShieldCheck,
  Zap,
  MessageSquareText,
  Play,
  ChevronRight
} from 'lucide-react';

const AgencyLanding = () => {
  const [formData, setFormData] = useState({
    name: '',
    business_name: '',
    email: '',
    phone: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  // Interactive ROI Calculator State
  const [missedCallsPerWeek, setMissedCallsPerWeek] = useState(10);
  const [avgCustomerValue, setAvgCustomerValue] = useState(250);

  // Simulated AI Receptionist Interactive Demo State
  const [chatMessages, setChatMessages] = useState([
    { sender: 'bot', text: '¡Hola! Bienvenid@ a Dental Premier. Soy la Recepcionista de IA 24/7. ¿En qué te puedo ayudar hoy? (Hi! Welcome to Dental Premier. I am your 24/7 AI Receptionist. How can I assist you today?)' }
  ]);
  const [userMsg, setUserMsg] = useState('');
  const [isAiReplying, setIsAiReplying] = useState(false);

  const monthlyLostRevenue = Math.round(missedCallsPerWeek * 4 * avgCustomerValue * 0.35); // assuming 35% conversion

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmitLead = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setErrorMsg('');
    try {
      const response = await fetch('/api/leads', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });
      if (response.ok) {
        setSubmitted(true);
      } else {
        const data = await response.json().catch(() => ({}));
        setErrorMsg(data.detail || 'Hubo un error al enviar tu solicitud. Intenta nuevamente.');
      }
    } catch (err) {
      setErrorMsg('Error de conexión. Intenta nuevamente.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleSendChatMessage = (e) => {
    e.preventDefault();
    if (!userMsg.trim()) return;

    const newMessages = [...chatMessages, { sender: 'user', text: userMsg }];
    setChatMessages(newMessages);
    const input = userMsg.toLowerCase();
    setUserMsg('');
    setIsAiReplying(true);

    setTimeout(() => {
      let replyText = "¡Con gusto! Puedo agendar tu cita de inmediato o enviarte la información completa por WhatsApp. ¿Qué horario te queda mejor, mañana por la mañana o por la tarde?";
      if (input.includes('precio') || input.includes('costo') || input.includes('cost')) {
        replyText = "Nuestra consulta inicial tiene una valoración gratuita y los tratamientos comienzan desde $150. ¿Te gustaría agendar una evaluación sin compromiso?";
      } else if (input.includes('ingles') || input.includes('english')) {
        replyText = "Yes, absolutely! I am 100% bilingual (English/Spanish). How can I help you schedule your visit today?";
      }

      setChatMessages([...newMessages, { sender: 'bot', text: replyText }]);
      setIsAiReplying(false);
    }, 1200);
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans selection:bg-purple-500 selection:text-white">
      {/* Top Banner Notice */}
      <div className="bg-gradient-to-r from-purple-700 via-indigo-600 to-pink-600 px-4 py-2 text-center text-xs sm:text-sm font-medium tracking-wide">
        🔥 <span className="font-bold">Programa Especial de Socios Fundadores:</span> Solo 2 cupos disponibles este mes a <span className="underline font-bold">$697/mes</span> (Valor de Mercado $2,600+/mes).
      </div>

      {/* Header / Nav */}
      <nav className="max-w-7xl mx-auto px-6 py-6 flex justify-between items-center border-b border-slate-800/80">
        <div className="flex items-center gap-3">
          <div className="p-2.5 bg-gradient-to-tr from-purple-600 to-indigo-500 rounded-xl shadow-lg shadow-purple-500/20">
            <Bot className="w-6 h-6 text-white" />
          </div>
          <div>
            <span className="font-extrabold text-xl tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-white via-purple-200 to-slate-400">
              AGENCIA IA PREMIER
            </span>
            <span className="block text-[10px] text-purple-400 font-mono tracking-widest uppercase">Automations & AI Growth</span>
          </div>
        </div>

        <a
          href="#solicitar"
          className="hidden md:inline-flex items-center gap-2 px-5 py-2.5 bg-slate-800 hover:bg-slate-700 border border-slate-700 rounded-xl text-sm font-semibold transition-all hover:scale-105"
        >
          Reserva Tu Cupo
          <ChevronRight className="w-4 h-4 text-purple-400" />
        </a>
      </nav>

      {/* HERO SECTION */}
      <section className="max-w-6xl mx-auto px-6 pt-16 pb-20 text-center relative">
        {/* Glow Effects */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[300px] bg-purple-600/20 blur-[120px] rounded-full pointer-events-none" />

        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-purple-950/80 border border-purple-500/30 text-purple-300 text-xs sm:text-sm font-medium mb-8">
          <Sparkles className="w-4 h-4 text-purple-400 animate-pulse" />
          <span>Sin Llamadas En Frío • Sistema de Captación Automático de Clientes</span>
        </div>

        <h1 className="text-4xl sm:text-6xl font-extrabold text-white tracking-tight leading-[1.15] max-w-4xl mx-auto mb-6">
          Convierte Cada Llamada Perdida en un <span className="bg-clip-text text-transparent bg-gradient-to-r from-purple-400 via-pink-400 to-indigo-300">Cliente Recurrente</span> 24/7 con IA
        </h1>

        <p className="text-lg sm:text-xl text-slate-300 max-w-2xl mx-auto mb-10 leading-relaxed font-light">
          Obtén una <strong className="text-white font-semibold">Web de Máxima Conversión</strong> + una <strong className="text-white font-semibold">Recepcionista de IA Bilingüe 24/7</strong> que atiende, califica y agenda clientes automáticamente mientras duermes.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center max-w-md mx-auto mb-12">
          <a
            href="#solicitar"
            className="w-full sm:w-auto px-8 py-4 bg-gradient-to-r from-purple-600 via-indigo-600 to-purple-600 hover:opacity-90 rounded-xl font-bold text-white shadow-xl shadow-purple-600/30 flex items-center justify-center gap-2 transition-all transform hover:-translate-y-0.5"
          >
            Empieza Hoy por $697/mes
            <ArrowRight className="w-5 h-5" />
          </a>
          <a
            href="#demo"
            className="w-full sm:w-auto px-6 py-4 bg-slate-900 border border-slate-800 hover:border-slate-700 rounded-xl font-medium text-slate-300 flex items-center justify-center gap-2 transition-all"
          >
            <Play className="w-4 h-4 text-purple-400 fill-purple-400" />
            Probar Demo Interactiva
          </a>
        </div>

        {/* Guarantees Badges */}
        <div className="pt-6 border-t border-slate-800/60 max-w-3xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-4 text-xs text-slate-400">
          <div className="flex items-center justify-center gap-1.5">
            <ShieldCheck className="w-4 h-4 text-purple-400" /> 6 Meses Iniciales
          </div>
          <div className="flex items-center justify-center gap-1.5">
            <CheckCircle2 className="w-4 h-4 text-purple-400" /> Sin Costos Ocultos
          </div>
          <div className="flex items-center justify-center gap-1.5">
            <Zap className="w-4 h-4 text-purple-400" /> Implementación en 72h
          </div>
          <div className="flex items-center justify-center gap-1.5">
            <Clock className="w-4 h-4 text-purple-400" /> Soporte Continuo
          </div>
        </div>
      </section>

      {/* OFFER COMPARISON & VALUE BREAKDOWN */}
      <section className="max-w-5xl mx-auto px-6 py-16 bg-slate-900/60 rounded-3xl border border-slate-800 my-8 backdrop-blur-sm">
        <div className="text-center mb-12">
          <h2 className="text-2xl sm:text-4xl font-bold text-white mb-3">
            Valor de Mercado vs Tu Inversión Exclusiva
          </h2>
          <p className="text-slate-400 max-w-xl mx-auto">
            Recibes un paquete integral de infraestructura digital y automatización con IA por una fracción de su valor comercial.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 items-stretch">
          {/* Market Value Table */}
          <div className="bg-slate-950/80 p-8 rounded-2xl border border-slate-800/80 flex flex-col justify-between">
            <div>
              <h3 className="text-lg font-bold text-slate-300 mb-6 flex items-center justify-between border-b border-slate-800 pb-3">
                <span>Desglose de Servicios</span>
                <span className="text-xs uppercase tracking-wider text-slate-500 font-normal">Precio Regular</span>
              </h3>

              <div className="space-y-4">
                <div className="flex justify-between items-center text-sm">
                  <div className="flex items-center gap-3">
                    <Globe className="w-5 h-5 text-purple-400" />
                    <span>Website (Conversion Machine)</span>
                  </div>
                  <span className="font-semibold text-slate-300">$1,500</span>
                </div>

                <div className="flex justify-between items-center text-sm">
                  <div className="flex items-center gap-3">
                    <Bot className="w-5 h-5 text-indigo-400" />
                    <span>Recepcionista IA Bilingüe 24/7</span>
                  </div>
                  <span className="font-semibold text-slate-300">$800/mes</span>
                </div>

                <div className="flex justify-between items-center text-sm">
                  <div className="flex items-center gap-3">
                    <Headphones className="w-5 h-5 text-pink-400" />
                    <span>Hosting + Soporte Especializado</span>
                  </div>
                  <span className="font-semibold text-slate-300">$150/mes</span>
                </div>

                <div className="flex justify-between items-center text-sm">
                  <div className="flex items-center gap-3">
                    <RefreshCw className="w-5 h-5 text-emerald-400" />
                    <span>Actualizaciones & Cambios Mensuales</span>
                  </div>
                  <span className="font-semibold text-slate-300">$150/mes</span>
                </div>
              </div>
            </div>

            <div className="mt-8 pt-4 border-t border-slate-800 flex justify-between items-center">
              <span className="text-slate-400 font-medium">Valor Total de Mercado:</span>
              <span className="text-2xl font-extrabold text-slate-400 line-through">$2,600+/mes</span>
            </div>
          </div>

          {/* Your Special Price Card */}
          <div className="bg-gradient-to-b from-purple-900/40 via-slate-900 to-indigo-950/40 p-8 rounded-2xl border-2 border-purple-500/50 relative shadow-2xl shadow-purple-950/50 flex flex-col justify-between">
            <div className="absolute -top-3.5 right-6 bg-gradient-to-r from-purple-500 to-pink-500 text-white text-[11px] uppercase font-bold tracking-widest px-3 py-1 rounded-full shadow-md">
              Oferta Especial
            </div>

            <div>
              <h3 className="text-xl font-bold text-white mb-2">Todo Incluido por Solo</h3>
              <div className="flex items-baseline gap-2 mb-4">
                <span className="text-5xl font-black text-white">$697</span>
                <span className="text-purple-300 font-medium">/ mes</span>
              </div>
              <p className="text-xs text-purple-200/80 mb-6 bg-purple-950/60 p-3 rounded-lg border border-purple-800/40">
                Cobro mensual. Plazo inicial de 6 meses. Luego mes a mes. Cancela tras el término inicial con 30 días de notificación escrita.
              </p>

              <ul className="space-y-3 text-sm text-slate-200 mb-8">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-purple-400 shrink-0" />
                  <span>Sin contratar personal ni pagar cargas sociales</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-purple-400 shrink-0" />
                  <span>Atención Bilingüe automática 24/7/365</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-purple-400 shrink-0" />
                  <span>Configuración completa e integración a tu negocio</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-purple-400 shrink-0" />
                  <span>Mantenimiento, hosting y soporte continuo</span>
                </li>
              </ul>
            </div>

            <a
              href="#solicitar"
              className="w-full py-3.5 bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white text-center font-bold rounded-xl shadow-lg shadow-purple-600/30 transition-all"
            >
              Asegurar Mi Precio de $697/mes
            </a>
          </div>
        </div>
      </section>

      {/* INTERACTIVE DEMO OF BILINGUAL AI RECEPTIONIST */}
      <section id="demo" className="max-w-5xl mx-auto px-6 py-16">
        <div className="text-center mb-10">
          <span className="text-xs font-bold uppercase tracking-widest text-purple-400 bg-purple-950/60 px-3 py-1 rounded-full border border-purple-800/40">
            Prueba En Vivo
          </span>
          <h2 className="text-3xl font-bold text-white mt-3">
            Experimenta la Recepcionista IA Bilingüe
          </h2>
          <p className="text-slate-400 max-w-lg mx-auto text-sm mt-2">
            Simula interactuar con la asistente virtual tal como lo harían tus clientes reales a cualquier hora del día o noche.
          </p>
        </div>

        <div className="max-w-xl mx-auto bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden shadow-2xl">
          {/* Chat Header */}
          <div className="bg-slate-800 px-5 py-3.5 border-b border-slate-700 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="relative">
                <div className="w-9 h-9 bg-purple-600 rounded-full flex items-center justify-center font-bold text-white text-sm">
                  IA
                </div>
                <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-emerald-500 border-2 border-slate-800 rounded-full"></span>
              </div>
              <div>
                <p className="font-semibold text-sm text-white">Recepcionista IA Bilingüe</p>
                <p className="text-[11px] text-emerald-400 font-mono">En línea 24/7 • Respuestas instantáneas</p>
              </div>
            </div>
            <span className="text-xs bg-slate-700/60 text-slate-300 px-2.5 py-1 rounded-full border border-slate-600/40">
              ES / EN
            </span>
          </div>

          {/* Chat Messages */}
          <div className="p-4 h-72 overflow-y-auto space-y-3 bg-slate-950/50 text-sm">
            {chatMessages.map((msg, idx) => (
              <div key={idx} className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[80%] rounded-2xl px-4 py-2.5 ${
                  msg.sender === 'user'
                    ? 'bg-purple-600 text-white rounded-br-none'
                    : 'bg-slate-800 text-slate-200 border border-slate-700/70 rounded-bl-none'
                }`}>
                  {msg.text}
                </div>
              </div>
            ))}
            {isAiReplying && (
              <div className="flex justify-start">
                <div className="bg-slate-800 text-slate-400 rounded-2xl rounded-bl-none px-4 py-2 text-xs flex items-center gap-2 border border-slate-700/70">
                  <div className="w-2 h-2 bg-purple-400 rounded-full animate-bounce"></div>
                  <div className="w-2 h-2 bg-purple-400 rounded-full animate-bounce [animation-delay:0.2s]"></div>
                  <div className="w-2 h-2 bg-purple-400 rounded-full animate-bounce [animation-delay:0.4s]"></div>
                  <span>Escribiendo respuesta...</span>
                </div>
              </div>
            )}
          </div>

          {/* Chat Input */}
          <form onSubmit={handleSendChatMessage} className="p-3 bg-slate-900 border-t border-slate-800 flex gap-2">
            <input
              type="text"
              value={userMsg}
              onChange={(e) => setUserMsg(e.target.value)}
              placeholder="Escribe un mensaje ej: '¿Cuáles son sus horarios?' o 'Price?'"
              className="flex-1 bg-slate-950 border border-slate-800 rounded-xl px-4 py-2 text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:border-purple-500"
            />
            <button
              type="submit"
              className="px-4 py-2 bg-purple-600 hover:bg-purple-500 text-white text-sm font-semibold rounded-xl transition-all"
            >
              Enviar
            </button>
          </form>
        </div>
      </section>

      {/* ROI CALCULATOR SECTION */}
      <section className="max-w-4xl mx-auto px-6 py-16 bg-slate-900/40 border border-slate-800/80 rounded-3xl my-10">
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-indigo-950 text-indigo-300 rounded-full text-xs font-semibold mb-2 border border-indigo-800/50">
            <TrendingUp className="w-3.5 h-3.5" />
            Calculadora de Ingresos Perdidos
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold text-white">
            ¿Cuánto Dinero Estás Perdiendo por Llamadas/Mensajes No Contestados?
          </h2>
        </div>

        <div className="grid md:grid-cols-2 gap-8 items-center">
          <div className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">
                Llamadas o Consultas Perdidas a la Semana: <span className="font-bold text-purple-400 text-lg">{missedCallsPerWeek}</span>
              </label>
              <input
                type="range"
                min="2"
                max="50"
                value={missedCallsPerWeek}
                onChange={(e) => setMissedCallsPerWeek(Number(e.target.value))}
                className="w-full accent-purple-500 h-2 bg-slate-800 rounded-lg cursor-pointer"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">
                Valor Promedio por Cliente/Servicio ($): <span className="font-bold text-purple-400 text-lg">${avgCustomerValue}</span>
              </label>
              <input
                type="range"
                min="50"
                max="2000"
                step="25"
                value={avgCustomerValue}
                onChange={(e) => setAvgCustomerValue(Number(e.target.value))}
                className="w-full accent-purple-500 h-2 bg-slate-800 rounded-lg cursor-pointer"
              />
            </div>
          </div>

          <div className="bg-slate-950 p-6 rounded-2xl border border-slate-800 text-center">
            <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">
              Ingreso Estimado Perdido Cada Mes
            </p>
            <p className="text-4xl font-black text-rose-400 mb-4">
              ${monthlyLostRevenue.toLocaleString()} <span className="text-xs text-slate-500 font-normal">/mes</span>
            </p>

            <p className="text-xs text-slate-400 leading-relaxed border-t border-slate-800/80 pt-4">
              Con nuestro plan de <strong className="text-white">$697/mes</strong>, recuperar solo 3 de esas ventas al mes cubre el 100% de la inversión y genera ganancia limpia para tu negocio.
            </p>
          </div>
        </div>
      </section>

      {/* LEAD CAPTURE FORM SECTION */}
      <section id="solicitar" className="max-w-3xl mx-auto px-6 py-16">
        <div className="bg-gradient-to-b from-slate-900 to-slate-950 p-8 sm:p-10 rounded-3xl border border-slate-800 shadow-2xl relative">
          <div className="text-center mb-8">
            <span className="text-xs font-bold uppercase tracking-widest text-purple-400 bg-purple-950/80 px-3 py-1 rounded-full border border-purple-800/40">
              Solicitud Inmediata
            </span>
            <h2 className="text-3xl font-extrabold text-white mt-3">
              Reserva Tu Cupo de Socio Fundador
            </h2>
            <p className="text-slate-400 text-sm mt-2">
              Completa el formulario para verificar disponibilidad de tu industria en tu zona y asegurar la tarifa fija de $697/mes.
            </p>
          </div>

          {submitted ? (
            <div className="bg-purple-950/60 border border-purple-500/50 p-8 rounded-2xl text-center space-y-4">
              <CheckCircle2 className="w-12 h-12 text-emerald-400 mx-auto" />
              <h3 className="text-2xl font-bold text-white">¡Solicitud Recibida con Éxito!</h3>
              <p className="text-slate-300 text-sm max-w-md mx-auto">
                Hemos registrado tus datos. Un especialista de nuestro equipo se pondrá en contacto contigo en menos de 2 horas para presentarte la propuesta personalizada.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmitLead} className="space-y-4">
              {errorMsg && (
                <div className="p-3 bg-rose-950/80 border border-rose-500/50 text-rose-200 text-xs rounded-xl">
                  {errorMsg}
                </div>
              )}

              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">Nombre Completo *</label>
                  <input
                    type="text"
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleInputChange}
                    placeholder="Ej. Carlos Mendoza"
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-sm text-slate-100 focus:outline-none focus:border-purple-500"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">Nombre de tu Empresa / Negocio *</label>
                  <input
                    type="text"
                    name="business_name"
                    required
                    value={formData.business_name}
                    onChange={handleInputChange}
                    placeholder="Ej. Clínica Dental Sonrisas"
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-sm text-slate-100 focus:outline-none focus:border-purple-500"
                  />
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">Correo Electrónico *</label>
                  <input
                    type="email"
                    name="email"
                    required
                    value={formData.email}
                    onChange={handleInputChange}
                    placeholder="carlos@empresa.com"
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-sm text-slate-100 focus:outline-none focus:border-purple-500"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">Teléfono / WhatsApp *</label>
                  <input
                    type="tel"
                    name="phone"
                    required
                    value={formData.phone}
                    onChange={handleInputChange}
                    placeholder="+1 (555) 000-0000"
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-sm text-slate-100 focus:outline-none focus:border-purple-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">¿Qué tipo de servicios o productos vendes? (Opcional)</label>
                <textarea
                  name="message"
                  rows="3"
                  value={formData.message}
                  onChange={handleInputChange}
                  placeholder="Cuéntanos brevemente sobre tu negocio y cómo gestionas actualmente las llamadas de clientes..."
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-sm text-slate-100 focus:outline-none focus:border-purple-500"
                ></textarea>
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-4 bg-gradient-to-r from-purple-600 via-indigo-600 to-purple-600 hover:opacity-90 font-bold text-white text-base rounded-xl shadow-xl shadow-purple-600/30 transition-all flex items-center justify-center gap-2"
              >
                {isSubmitting ? 'Procesando Solicitud...' : 'Solicitar Plan de $697/mes Ahora'}
                {!isSubmitting && <ArrowRight className="w-5 h-5" />}
              </button>

              <p className="text-[11px] text-slate-500 text-center pt-2">
                🔒 Tus datos están protegidos. Sin cargos automáticos hasta confirmar viabilidad del proyecto.
              </p>
            </form>
          )}
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-slate-800 py-8 text-center text-xs text-slate-500">
        <p>© {new Date().getFullYear()} Agencia IA Premier. Todos los derechos reservados.</p>
        <p className="mt-1">Sistema de Automatización de Ventas y Recepción con Inteligencia Artificial.</p>
      </footer>
    </div>
  );
};

export default AgencyLanding;
