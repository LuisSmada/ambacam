import {
  ArrowRight,
  Calendar,
  ChevronRight,
  FileText,
  Globe,
  Info,
  MapPin,
  Phone,
  ShieldCheck,
  Users,
  Lock,
} from "lucide-react";
import { useState, useEffect } from "react";

export const HomePage2 = () => {
  const [onlineUsers, setOnlineUsers] = useState(42);

  // Effet pour faire varier le nombre aléatoirement (Simulation)
  useEffect(() => {
    const interval = setInterval(() => {
      setOnlineUsers((prev) => {
        const change = Math.floor(Math.random() * 5) - 2; // -2 à +2
        return Math.max(15, prev + change); // Ne descend jamais sous 15
      });
    }, 3000); // Change toutes les 3 secondes
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-800 relative">
      {/* --- BANDE TRICOLORE --- */}
      <div className="h-2 w-full flex">
        <div className="h-full w-1/3 bg-cam-green"></div>
        <div className="h-full w-1/3 bg-cam-red flex justify-center items-center">
          <div className="text-cam-yellow text-[8px]">★</div>
        </div>
        <div className="h-full w-1/3 bg-cam-yellow"></div>
      </div>

      {/* --- HEADER --- */}
      <header className="bg-white shadow-sm sticky top-0 z-50 border-b border-slate-200">
        <div className="container mx-auto px-6 py-3 flex justify-between items-center">
          <div className="flex items-center gap-4">
            {/* Armoiries */}
            <img
              src="https://upload.wikimedia.org/wikipedia/commons/thumb/b/b5/Coat_of_arms_of_Cameroon.svg/240px-Coat_of_arms_of_Cameroon.svg.png"
              alt="Armoiries du Cameroun"
              className="h-14 w-auto drop-shadow-sm"
            />
            <div>
              <h1 className="text-lg md:text-xl font-extrabold text-slate-900 leading-none">
                AMBASSADE DU CAMEROUN
              </h1>
              <p className="text-xs text-slate-500 uppercase tracking-widest font-semibold mt-1">
                République du Cameroun - Paris
              </p>
            </div>
          </div>

          <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-600">
            <a
              href="#"
              className="hover:text-cam-green transition-colors py-2 border-b-2 border-transparent hover:border-cam-green"
            >
              Accueil
            </a>
            <a
              href="#"
              className="hover:text-cam-green transition-colors py-2 border-b-2 border-transparent hover:border-cam-green"
            >
              Services
            </a>
            <a
              href="#"
              className="hover:text-cam-green transition-colors py-2 border-b-2 border-transparent hover:border-cam-green"
            >
              Actualités
            </a>

            <button className="bg-cam-red hover:bg-red-700 text-white px-5 py-2.5 rounded-lg transition-colors shadow-md font-semibold flex items-center gap-2 group">
              <span className="text-cam-yellow">★</span> E-Services
            </button>
          </nav>
        </div>
      </header>

      {/* --- HERO SECTION --- */}
      <section className="relative h-[650px] flex items-center bg-slate-900 text-white overflow-hidden">
        {/* ARRIÈRE-PLAN: DÉGRADÉ VERT */}
        <div className="absolute inset-0 bg-gradient-to-br from-green-950 via-slate-900 to-slate-950"></div>

        {/* CARTE FILIGRANE */}
        <div className="absolute right-[-10%] md:right-[5%] top-[10%] pointer-events-none">
          <img
            src="https://upload.wikimedia.org/wikipedia/commons/thumb/7/76/Cameroon_location_map.svg/640px-Cameroon_location_map.svg.png"
            alt="Carte du Cameroun"
            className="h-[500px] md:h-[650px] w-auto opacity-10 mix-blend-overlay grayscale invert"
          />
        </div>

        <div className="relative container mx-auto px-6 z-10 grid md:grid-cols-2 gap-12 items-center">
          {/* Contenu Texte */}
          <div className="space-y-8">
            <div className="inline-flex items-center gap-3 py-1 px-4 rounded-full bg-white/5 border border-white/10 backdrop-blur-md">
              <div className="w-2 h-2 rounded-full bg-cam-green"></div>
              <div className="w-2 h-2 rounded-full bg-cam-red"></div>
              <div className="w-2 h-2 rounded-full bg-cam-yellow"></div>
              <span className="text-slate-300 text-xs font-bold uppercase tracking-wider">
                Portail Officiel
              </span>
            </div>

            <h2 className="text-5xl md:text-7xl font-bold leading-tight">
              Bienvenue au <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-cam-yellow to-yellow-200">
                Cameroun
              </span>
            </h2>

            <p className="text-lg text-slate-300 leading-relaxed max-w-lg border-l-4 border-cam-red pl-6">
              Consulat Général de Paris. Nous facilitons vos démarches
              administratives et renforçons les liens entre le Cameroun et la
              France.
            </p>

            <div className="flex flex-wrap gap-4 pt-4">
              <button className="bg-cam-yellow text-slate-900 font-bold px-8 py-4 rounded-lg shadow-[0_0_20px_rgba(252,209,22,0.4)] hover:shadow-[0_0_30px_rgba(252,209,22,0.6)] transition-all flex items-center gap-3 hover:-translate-y-1">
                <FileText size={20} />
                Demander un Visa
              </button>
              <button className="bg-transparent border border-white/30 text-white font-medium px-8 py-4 rounded-lg hover:bg-white/10 transition-all flex items-center gap-3">
                Prendre Rendez-vous <ArrowRight size={18} />
              </button>
            </div>
          </div>

          {/* --- WIDGET LIVE USERS --- */}
          <div className="hidden md:block relative">
            <div className="bg-white/10 backdrop-blur-md p-6 rounded-2xl border border-white/20 max-w-xs ml-auto shadow-2xl">
              {/* En-tête du Widget */}
              <div className="flex items-center gap-4 mb-6 border-b border-white/10 pb-4">
                <img
                  src="https://upload.wikimedia.org/wikipedia/commons/thumb/4/4f/Flag_of_Cameroon.svg/320px-Flag_of_Cameroon.svg.png"
                  className="w-12 h-auto rounded shadow-sm"
                  alt="Drapeau"
                />
                <div>
                  <p className="font-bold text-white text-sm">
                    Portail Consulaire
                  </p>
                  <div className="flex items-center gap-2 mt-1">
                    <span className="w-2 h-2 rounded-full bg-cam-green"></span>
                    <p className="text-xs text-slate-300">Services ouverts</p>
                  </div>
                </div>
              </div>

              {/* COMPTEUR LIVE */}
              <div className="bg-slate-900/60 p-5 rounded-xl border border-slate-700/50">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2">
                    {/* Point vert qui pulse */}
                    <span className="relative flex h-3 w-3">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-3 w-3 bg-green-500"></span>
                    </span>
                    <span className="text-slate-300 text-sm font-semibold uppercase tracking-wide">
                      En ce moment
                    </span>
                  </div>
                  <Users size={16} className="text-slate-400" />
                </div>

                <div className="flex items-end gap-2">
                  {/* Le chiffre changeant */}
                  <span className="text-4xl font-mono font-bold text-white tracking-tighter">
                    {onlineUsers}
                  </span>
                  <span className="text-slate-400 text-sm mb-1">
                    citoyens connectés
                  </span>
                </div>
              </div>

              <div className="mt-4 flex items-center justify-center gap-2 text-[10px] text-slate-400 opacity-70">
                <Lock size={10} /> Connexion sécurisée SSL/TLS
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* --- SERVICES --- */}
      <section className="py-24 bg-slate-50 relative z-20">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h3 className="text-3xl font-bold text-slate-900">
              Vos démarches en ligne
            </h3>
            <div className="w-24 h-1 bg-gradient-to-r from-cam-green via-cam-red to-cam-yellow mx-auto mt-4 rounded-full"></div>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: "Passeport Biométrique",
                icon: <Globe size={32} />,
                color: "text-cam-green",
                bg: "bg-green-50",
                border: "hover:border-cam-green",
              },
              {
                title: "Demande de Visa",
                icon: <FileText size={32} />,
                color: "text-cam-red",
                bg: "bg-red-50",
                border: "hover:border-cam-red",
              },
              {
                title: "Légalisation & État Civil",
                icon: <ShieldCheck size={32} />,
                color: "text-yellow-600",
                bg: "bg-yellow-50",
                border: "hover:border-cam-yellow",
              },
            ].map((service, index) => (
              <div
                key={index}
                className={`bg-white p-10 rounded-2xl shadow-lg border-2 border-transparent transition-all duration-300 group cursor-pointer hover:-translate-y-2 ${service.border}`}
              >
                <div
                  className={`w-16 h-16 ${service.bg} ${service.color} rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}
                >
                  {service.icon}
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-3">
                  {service.title}
                </h3>
                <p className="text-slate-500 mb-6 leading-relaxed">
                  Accédez au formulaire officiel, consultez la liste des pièces
                  requises et prenez rendez-vous.
                </p>
                <div
                  className={`flex items-center font-bold text-sm ${service.color}`}
                >
                  COMMENCER <ChevronRight size={16} className="ml-1" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* --- FOOTER --- */}
      <footer className="bg-slate-900 text-slate-400 py-16 border-t-4 border-cam-yellow">
        <div className="container mx-auto px-6 grid md:grid-cols-4 gap-12 text-sm">
          <div>
            <div className="flex items-center gap-3 mb-6">
              <div className="w-8 h-8 bg-gradient-to-br from-cam-green to-green-900 rounded-full flex items-center justify-center text-white font-bold border border-cam-yellow">
                CM
              </div>
              <span className="text-white font-bold text-lg">
                Cameroun France
              </span>
            </div>
            <p className="mb-6 leading-relaxed">
              Représentation diplomatique officielle du Cameroun auprès de la
              République Française.
            </p>
          </div>
          <div>
            <h5 className="text-white font-bold mb-6 text-base border-l-4 border-cam-green pl-3">
              Contact
            </h5>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin size={18} className="text-cam-red shrink-0" /> 73 rue
                d'Auteuil, <br />
                75016 Paris
              </li>
              <li className="flex items-center gap-3">
                <Phone size={18} className="text-cam-red shrink-0" /> 01 46 51
                89 00
              </li>
            </ul>
          </div>
          <div>
            <h5 className="text-white font-bold mb-6 text-base border-l-4 border-cam-yellow pl-3">
              Liens Utiles
            </h5>
            <ul className="space-y-3">
              <li>
                <a href="#" className="hover:text-cam-yellow transition-colors">
                  Présidence de la République
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-cam-yellow transition-colors">
                  Services du Premier Ministre
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-cam-yellow transition-colors">
                  Ministère du Tourisme
                </a>
              </li>
            </ul>
          </div>
          <div>
            <div className="bg-slate-800 p-4 rounded-lg border border-slate-700 text-center">
              <img
                src="https://upload.wikimedia.org/wikipedia/commons/thumb/4/4f/Flag_of_Cameroon.svg/320px-Flag_of_Cameroon.svg.png"
                className="w-full h-auto rounded opacity-80 mb-3"
                alt="Drapeau"
              />
              <p className="text-xs">Paix - Travail - Patrie</p>
            </div>
          </div>
        </div>
        <div className="text-center pt-8 mt-8 border-t border-slate-800 text-xs">
          &copy; 2025 Ambassade du Cameroun en France. Tous droits réservés.
        </div>
      </footer>
    </div>
  );
};
