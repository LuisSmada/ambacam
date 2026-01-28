import {
  Calendar,
  ChevronRight,
  FileText,
  Globe,
  Info,
  MapPin,
  Phone,
  ShieldCheck,
} from "lucide-react";

export const HomePage = () => {
  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-800">
      {/* --- HEADER --- */}
      <header className="bg-white shadow-sm sticky top-0 z-50 border-b border-slate-200">
        <div className="container mx-auto px-6 py-4 flex justify-between items-center">
          <div className="flex items-center gap-4">
            {/* --- MODIFICATION ICI : ARMOIRIES OFFICIELLES --- */}
            <img
              src="https://upload.wikimedia.org/wikipedia/commons/thumb/b/b5/Coat_of_arms_of_Cameroon.svg/240px-Coat_of_arms_of_Cameroon.svg.png"
              alt="Armoiries du Cameroun"
              className="h-16 w-auto drop-shadow-sm" // Ajusté à h-16 pour une meilleure visibilité
            />
            <div>
              <h1 className="text-xl font-extrabold text-slate-900 leading-none">
                AMBASSADE DU CAMEROUN
              </h1>
              <div className="flex items-center gap-2 mt-1">
                <div className="h-0.5 w-6 bg-cam-green"></div>
                <div className="h-0.5 w-6 bg-cam-red"></div>
                <div className="h-0.5 w-6 bg-cam-yellow"></div>
              </div>
              <p className="text-xs text-slate-500 uppercase tracking-widest font-semibold mt-1">
                En France
              </p>
            </div>
          </div>

          <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-600">
            <a href="#" className="hover:text-cam-green transition-colors">
              Accueil
            </a>
            <a href="#" className="hover:text-cam-green transition-colors">
              Services Consulaires
            </a>
            <a href="#" className="hover:text-cam-green transition-colors">
              Actualités
            </a>
            <a href="#" className="hover:text-cam-green transition-colors">
              Contact
            </a>
            {/* Bouton E-Services en Rouge Cameroun */}
            <button className="bg-cam-red hover:bg-red-700 text-white px-5 py-2 rounded-lg transition-colors shadow-sm font-semibold">
              E-Services
            </button>
          </nav>
        </div>
      </header>

      {/* --- HERO SECTION --- */}
      <section className="relative h-[550px] flex items-center justify-center bg-slate-900 text-white overflow-hidden">
        {/* Fond dégradé subtil Vert Cameroun vers Sombre */}
        <div className="absolute inset-0 bg-gradient-to-br from-green-900 via-slate-900 to-slate-900"></div>

        {/* Motif décoratif optionnel */}
        <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]"></div>

        <div className="relative container mx-auto px-6 text-center z-10">
          <span className="inline-block py-1 px-4 rounded-full bg-cam-yellow/10 text-cam-yellow text-xs font-bold mb-6 border border-cam-yellow/20 backdrop-blur-sm">
            PORTAIL OFFICIEL
          </span>
          <h2 className="text-4xl md:text-6xl font-extrabold mb-6 tracking-tight">
            Diplomatie & <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-slate-300">
              Services aux Citoyens
            </span>
          </h2>
          <p className="text-lg text-slate-300 mb-10 max-w-2xl mx-auto leading-relaxed">
            Bienvenue sur le nouveau portail numérique. Simplifiez vos démarches
            : demandes de visas, passeports biométriques et assistance
            consulaire.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            {/* Bouton Jaune Cameroun */}
            <button className="bg-cam-yellow hover:bg-yellow-400 text-slate-900 font-bold px-8 py-3.5 rounded-lg shadow-lg hover:shadow-yellow-400/20 transition-all flex items-center justify-center gap-2 transform hover:-translate-y-1">
              <FileText size={20} />
              Demander un Visa
            </button>
            <button className="bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/20 text-white font-medium px-8 py-3.5 rounded-lg transition-all flex items-center justify-center gap-2">
              <ShieldCheck size={20} />
              Suivre mon dossier
            </button>
          </div>
        </div>
      </section>

      {/* --- SERVICES RAPIDES --- */}
      <section className="py-20 container mx-auto px-6 -mt-24 relative z-20">
        <div className="grid md:grid-cols-3 gap-8">
          {[
            {
              title: "Passeports Biométriques",
              icon: <Globe size={28} className="text-cam-green" />,
              desc: "Procédure de renouvellement, pièces requises et enrôlement physique.",
              color: "group-hover:border-cam-green",
            },
            {
              title: "Demande de Visa",
              icon: <FileText size={28} className="text-cam-red" />,
              desc: "Formulaires officiels et prise de rendez-vous en ligne obligatoire.",
              color: "group-hover:border-cam-red",
            },
            {
              title: "État Civil",
              icon: <Calendar size={28} className="text-yellow-600" />,
              desc: "Actes de naissance, mariages, légalisations et certificats de coutume.",
              color: "group-hover:border-yellow-500",
            },
          ].map((service, index) => (
            <div
              key={index}
              className={`bg-white p-8 rounded-2xl shadow-xl shadow-slate-200/50 border border-slate-100 transition-all duration-300 group cursor-pointer hover:-translate-y-1 ${service.color} hover:border-t-4`}
            >
              <div className="w-14 h-14 bg-slate-50 rounded-xl flex items-center justify-center mb-6 group-hover:bg-slate-100 transition-colors">
                {service.icon}
              </div>
              <h3 className="text-xl font-bold text-slate-800 mb-3">
                {service.title}
              </h3>
              <p className="text-slate-500 mb-6 leading-relaxed text-sm">
                {service.desc}
              </p>
              <div className="flex items-center text-slate-900 font-semibold text-sm group-hover:text-cam-green transition-colors">
                Accéder au service <ChevronRight size={16} className="ml-1" />
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* --- STATS / INFO --- */}
      <section className="py-16 bg-white border-t border-slate-100">
        <div className="container mx-auto px-6 flex flex-col md:flex-row items-center gap-16">
          <div className="flex-1">
            <h3 className="text-3xl font-bold text-slate-900 mb-6">
              Une administration plus proche et réactive
            </h3>
            <p className="text-slate-600 mb-8 leading-relaxed text-lg">
              Le Consulat Général s'engage dans une démarche de modernisation.
              Notre plateforme E-Service vous permet de traiter vos dossiers à
              distance, réduisant ainsi les temps d'attente.
            </p>
            <ul className="space-y-4">
              {[
                "Prise de rendez-vous en ligne 24/7",
                "Système de suivi de dossier en temps réel",
                "Support usagers via messagerie sécurisée",
              ].map((item, i) => (
                <li
                  key={i}
                  className="flex items-center gap-3 text-slate-700 font-medium"
                >
                  <div className="w-6 h-6 rounded-full bg-green-100 flex items-center justify-center text-cam-green shrink-0">
                    <svg
                      className="w-3.5 h-3.5"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="3"
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                  </div>
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="flex-1 w-full">
            <div className="bg-slate-50 rounded-2xl p-8 border border-slate-200 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-24 h-24 bg-blue-100 rounded-bl-full -mr-4 -mt-4 opacity-50"></div>
              <div className="flex items-start gap-5 relative z-10">
                <Info className="text-blue-600 shrink-0 mt-1 w-8 h-8" />
                <div>
                  <h4 className="font-bold text-slate-900 text-lg mb-2">
                    Note d'information
                  </h4>
                  <p className="text-slate-600 leading-relaxed">
                    Les horaires d'ouverture du service des visas ont été
                    aménagés. Le retrait des passeports s'effectue désormais
                    uniquement sur rendez-vous les mardis et jeudis de 14h à
                    16h30.
                  </p>
                  <button className="mt-4 text-blue-700 font-semibold text-sm hover:underline">
                    Lire le communiqué complet
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* --- FOOTER --- */}
      <footer className="bg-slate-900 text-slate-400 py-16">
        <div className="container mx-auto px-6 grid md:grid-cols-4 gap-10 text-sm">
          <div>
            <h5 className="text-white font-bold mb-6 text-lg">Contact</h5>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin size={18} className="text-cam-yellow shrink-0" /> 73 rue
                d'Auteuil, <br />
                75016 Paris, France
              </li>
              <li className="flex items-center gap-3">
                <Phone size={18} className="text-cam-yellow shrink-0" /> 01 46
                51 89 00
              </li>
            </ul>
          </div>
          <div>
            <h5 className="text-white font-bold mb-6 text-lg">Liens Rapides</h5>
            <ul className="space-y-3">
              <li>
                <a href="#" className="hover:text-white transition-colors">
                  Ministère des Relations Extérieures
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition-colors">
                  Présidence de la République
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition-colors">
                  Portail touristique
                </a>
              </li>
            </ul>
          </div>
          <div className="md:col-span-2">
            <div className="bg-slate-800/50 p-6 rounded-xl border border-slate-700">
              <p className="text-xs text-cam-green font-bold mb-2 tracking-wider">
                OFFICIEL
              </p>
              <p className="mb-4">
                Ce site est le portail technique du Consulat Général de la
                République du Cameroun à Paris. Il ne remplace pas le site
                diplomatique pour les affaires politiques.
              </p>
              <p className="text-xs text-slate-500">
                © 2025 Consulat Général du Cameroun. Tous droits réservés.
              </p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};
