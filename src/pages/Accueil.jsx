import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination, Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";
import axiosInstance from "../api/axiosConfig";
import { SearchIcon, UsersIcon, ShieldCheckIcon, RocketIcon } from "../components/Icons";
import TechBackgroundSlider from "../components/TechBackgroundSlider";

export default function Accueil() {
  const [offerCount, setOfferCount] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    axiosInstance
      .get("/offer")
      .then((res) => {
        setOfferCount(res.data.total); 
        setIsLoading(false);
        console.log(res.data);
      })
      .catch((err) => {
        console.error("Erreur lors de la récupération des offres:", err.message);
        setIsLoading(false);
      });
  }, []);

  const features = [
    {
      icon: <SearchIcon className="w-8 h-8" />,
      title: "Recherche intelligente",
      description: "Trouvez rapidement les opportunités qui correspondent à vos compétences et aspirations partout dans le monde"
    },
    {
      icon: <UsersIcon className="w-8 h-8" />,
      title: "Réseau mondial",
      description: "Connectez-vous avec des professionnels du secteur technologique du monde entier"
    },
    {
      icon: <ShieldCheckIcon className="w-8 h-8" />,
      title: "Opportunités vérifiées",
      description: "Toutes nos offres sont validées et mises à jour régulièrement dans le monde entier"
    }
  ];

  const testimonials = [
    {
      text: "TechOpportunités m'a permis de trouver mon poste de développeur Fullstack à Lagos en seulement 2 semaines !",
      author: "Fatoumata Diallo",
      role: "Développeuse Fullstack",
      company: "TechCorp Africa"
    },
    {
      text: "Une plateforme exceptionnelle pour découvrir les meilleures opportunités dans la tech africaine et internationale.",
      author: "Kofi Mensah",
      role: "Lead Developer",
      company: "InnovTech Ghana"
    },
    {
      text: "L'interface est intuitive et les offres sont de qualité. Je recommande vivement pour tous les développeurs africains !",
      author: "Aisha Okechukwu",
      role: "Data Scientist",
      company: "DataFlow Nigeria"
    }
  ];

  return (
    <TechBackgroundSlider>
      <div className="min-h-screen flex flex-col">
        {/* Contenu principal */}
        <main className="flex-1">
          {/* Section Hero */}
          <section className="py-20">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
              <div className="max-w-4xl mx-auto">
                <h1 className="text-5xl md:text-6xl font-bold text-gray-900 dark:text-gray-100 mb-6 leading-tight">
                  Rendre la recherche d'opportunités dans la tech
                  <span className="text-red-500 dark:text-red-400 block">plus facile, plus rapide et plus intelligente.</span>
                </h1>
                
                <p className="text-xl text-gray-600 dark:text-gray-300 mb-8 leading-relaxed">
                  {isLoading ? (
                    <span className="inline-flex items-center">
                      <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-red-500" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                      </svg>
                      Chargement des opportunités...
                    </span>
                  ) : (
                    <span className="font-semibold text-red-600 dark:text-red-400">
                      {offerCount} opportunités tech disponibles aujourd'hui
                    </span>
                  )}
                </p>

                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Link to="/categorie" className="inline-flex items-center justify-center bg-red-500 text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-red-600 transition-colors shadow-lg hover:shadow-xl transform hover:-translate-y-1">
                    <RocketIcon className="w-5 h-5 mr-2" />
                    Explorer les opportunités
                  </Link>
                  <Link to="/register" className="inline-flex items-center justify-center bg-white/90 dark:bg-gray-800/90 backdrop-blur-sm text-red-500 dark:text-red-400 px-8 py-4 rounded-lg text-lg font-semibold border-2 border-red-500 dark:border-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors shadow-lg hover:shadow-xl transform hover:-translate-y-1">
                    <UsersIcon className="w-5 h-5 mr-2" />
                    Créer mon compte
                  </Link>
                </div>
              </div>
            </div>
          </section>

          {/* Section Carousel */}
          <section className="py-16">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
              <Swiper
                modules={[Autoplay, Pagination, Navigation]}
                autoplay={{ delay: 4000, disableOnInteraction: false }}
                loop={true}
                speed={1000}
                effect="fade"
                slidesPerView={1}
                pagination={{ clickable: true }}
                navigation={true}
                className="swiper-container"
              >
                {[
                  "Trouve ton futur dans la tech mondiale",
                  "Les opportunités t'attendent partout",
                  "Construis ta carrière internationale avec nous"
                ].map((text, index) => (
                  <SwiperSlide key={index}>
                    <div className="bg-gradient-to-r from-red-500 to-red-600 text-white rounded-2xl p-16 text-center shadow-2xl backdrop-blur-sm">
                      <p className="text-3xl font-bold">{text}</p>
                    </div>
                  </SwiperSlide>
                ))}
              </Swiper>
            </div>
          </section>

          {/* Section Fonctionnalités */}
          <section className="py-20">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="text-center mb-16">
                <h2 className="text-4xl font-bold text-gray-900 dark:text-gray-100 mb-4">
                  Pourquoi choisir TechOpportunités ?
                </h2>
                <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
                  Une plateforme internationale conçue pour simplifier votre recherche d'emploi dans le secteur technologique mondial
                </p>
              </div>

              <div className="grid md:grid-cols-3 gap-8">
                {features.map((feature, index) => (
                  <div key={index} className="bg-white/90 dark:bg-gray-800/90 backdrop-blur-lg p-8 rounded-xl shadow-lg hover:shadow-xl transition-shadow text-center border border-gray-200/50 dark:border-gray-700/50">
                    <div className="w-16 h-16 bg-red-100 dark:bg-red-900/20 rounded-full flex items-center justify-center mx-auto mb-6 text-red-600 dark:text-red-400">
                      {feature.icon}
                    </div>
                    <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-4">{feature.title}</h3>
                    <p className="text-gray-600 dark:text-gray-400 leading-relaxed">{feature.description}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Section Témoignages */}
          <section className="py-20">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="text-center mb-16">
                <h2 className="text-4xl font-bold text-gray-900 dark:text-gray-100 mb-4">
                  Ce que disent nos utilisateurs
                </h2>
                <p className="text-xl text-gray-600 dark:text-gray-300">
                  Découvrez les témoignages de professionnels africains qui ont trouvé leur voie grâce à TechOpportunités
                </p>
              </div>

              <div className="grid md:grid-cols-3 gap-8">
                {testimonials.map((testimonial, index) => (
                  <div key={index} className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm p-8 rounded-xl border border-gray-200/50 dark:border-gray-700/50">
                    <div className="mb-6">
                      <svg className="w-8 h-8 text-red-500 dark:text-red-400 mb-4" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z"/>
                      </svg>
                      <p className="text-gray-700 dark:text-gray-300 italic leading-relaxed">"{testimonial.text}"</p>
                    </div>
                    <div className="border-t border-gray-200 dark:border-gray-600 pt-4">
                      <p className="font-semibold text-gray-900 dark:text-gray-100">{testimonial.author}</p>
                      <p className="text-sm text-gray-600 dark:text-gray-400">{testimonial.role} chez {testimonial.company}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Section CTA */}
          <section className="py-20 bg-gradient-to-r from-red-500/90 to-red-600/90 backdrop-blur-sm">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
              <h2 className="text-4xl font-bold text-white mb-6">
                Prêt à transformer votre carrière ?
              </h2>
              <p className="text-xl text-red-100 mb-8">
                Rejoignez des milliers de professionnels africains et internationaux qui ont déjà trouvé leur opportunité
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link to="/register" className="inline-flex items-center justify-center bg-white text-red-600 px-8 py-4 rounded-lg text-lg font-semibold hover:bg-gray-100 transition-colors shadow-lg hover:shadow-xl transform hover:-translate-y-1">
                  <RocketIcon className="w-5 h-5 mr-2" />
                  Commencer maintenant
                </Link>
                <Link to="/categorie" className="inline-flex items-center justify-center bg-transparent text-white px-8 py-4 rounded-lg text-lg font-semibold border-2 border-white hover:bg-white hover:text-red-600 transition-colors shadow-lg hover:shadow-xl transform hover:-translate-y-1">
                  <SearchIcon className="w-5 h-5 mr-2" />
                  Voir les offres
                </Link>
              </div>
            </div>
          </section>
        </main>
      </div>
    </TechBackgroundSlider>
  );
}
