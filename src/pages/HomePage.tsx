import React, { useState, useEffect } from 'react';
import { ArrowRight } from 'lucide-react';


interface HomePageProps {
  onNavigate?: (page: string) => void;
}

const HomePage: React.FC<HomePageProps> = ({ onNavigate }) => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);




  return (
    <div className="min-h-screen">
      {/* Hero Section Professionnelle */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Fond avec gradient professionnel */}
        <div className="absolute inset-0 z-0">
          <div className="w-full h-full bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900"></div>
          <div className="absolute inset-0 bg-gradient-to-t from-slate-900/90 via-transparent to-slate-900/50"></div>
          
          {/* Effets de profondeur subtils */}
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-gradient-to-br from-slate-800/20 to-slate-900/30 rounded-full blur-3xl"></div>
          <div className="absolute bottom-1/3 right-1/3 w-80 h-80 bg-gradient-to-tl from-slate-700/15 to-slate-800/25 rounded-full blur-3xl"></div>
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-gradient-to-r from-slate-600/10 to-slate-700/20 rounded-full blur-2xl"></div>
          
          {/* Lueurs douces */}
          <div className="absolute top-1/3 right-1/4 w-72 h-72 bg-gradient-to-br from-blue-500/5 to-transparent rounded-full blur-2xl animate-pulse" style={{ animationDelay: '3s' }}></div>
          <div className="absolute bottom-1/4 left-1/3 w-56 h-56 bg-gradient-to-tl from-cyan-500/5 to-transparent rounded-full blur-2xl animate-pulse" style={{ animationDelay: '6s' }}></div>
          
          {/* Effets de particules subtiles */}
          <div className="absolute inset-0">
            {[...Array(25)].map((_, i) => (
              <div
                key={i}
                className="absolute w-1 h-1 bg-blue-400/20 rounded-full animate-pulse"
                style={{
                  left: `${Math.random() * 100}%`,
                  top: `${Math.random() * 100}%`,
                  animationDelay: `${Math.random() * 4}s`,
                  animationDuration: `${3 + Math.random() * 2}s`
                }}
              />
            ))}
          </div>
        </div>

        {/* Bannière en plein écran avec flou */}
        <div className="absolute inset-0 z-0">
          <img 
            src="/images/baniere.png" 
            alt="E-Searis - L'art de proposer la victoire" 
            className="w-full h-full object-cover blur-sm"
          />
          {/* Overlay pour améliorer la lisibilité */}
          <div className="absolute inset-0 bg-black/20"></div>
        </div>

        {/* Contenu principal aligné à gauche */}
        <div className="relative z-10 flex items-center h-full">
          <div 
            className="container mx-auto px-8 sm:px-12 lg:px-16"
            style={{
              opacity: isVisible ? 1 : 0,
              transform: isVisible ? 'translateY(0)' : 'translateY(20px)',
              transition: 'all 1s cubic-bezier(0.25, 0.46, 0.45, 0.94)'
            }}
          >
            <div className="max-w-6xl text-left">
              {/* Logo et titre ensemble */}
              <div className="flex items-center mb-8">
                <svg width="120" height="120" viewBox="0 0 40 40" fill="none" className="text-white mr-8">
                  <path d="M24.2192 39.9998C24.1888 39.9822 24.16 39.962 24.1286 39.9468C23.5162 39.6483 22.9034 39.3505 22.291 39.0523C21.7054 38.7672 21.1202 38.481 20.5338 38.1976C20.4688 38.1663 20.43 38.1251 20.4026 38.0597C20.0522 37.2172 19.5572 36.4635 18.908 35.8076C17.9688 34.8587 16.8384 34.2264 15.5236 33.9014C15.1466 33.8082 14.7639 33.7488 14.3773 33.7125C14.3173 33.7069 14.2567 33.7065 14.1967 33.7023C14.1791 33.7011 14.1619 33.6947 14.1403 33.6895C14.1429 33.6695 14.1419 33.6549 14.1467 33.6423C14.5965 32.5052 15.047 31.3682 15.498 30.2289C15.5298 30.2273 15.5558 30.2231 15.581 30.2253C15.7612 30.2405 15.9422 30.2505 16.1212 30.2743C16.6336 30.3425 17.1346 30.4593 17.6256 30.6169C18.654 30.947 19.6034 31.422 20.4594 32.0675C20.8444 32.3576 21.1978 32.6804 21.518 33.0369C21.542 33.0637 21.5682 33.0885 21.6032 33.1245C21.6688 32.8908 21.7126 32.6664 21.767 32.4446C21.821 32.2247 21.8702 32.0037 21.9214 31.7831C21.9734 31.5589 22.0254 31.3348 22.0774 31.1106C22.1294 30.8864 22.1812 30.6623 22.2332 30.4381C22.2852 30.2139 22.3372 29.9898 22.3892 29.7656C22.4404 29.545 22.4918 29.3244 22.5432 29.1039C22.5954 28.8797 22.6478 28.6557 22.7002 28.4316C22.7526 28.2074 22.805 27.9834 22.8572 27.7593C22.9096 27.5353 22.9618 27.3111 23.0142 27.0871C23.0658 26.8666 23.1178 26.6462 23.1688 26.4256C23.2204 26.2023 23.2694 25.9781 23.326 25.7575C23.3712 25.7457 23.3982 25.7709 23.4266 25.7845C23.8578 25.9935 24.2884 26.2035 24.7192 26.4134C25.4933 26.7904 26.2675 27.1673 27.0415 27.5443C27.0713 27.5589 27.1003 27.5751 27.1347 27.5931C27.1169 27.6747 27.1007 27.7527 27.0827 27.8304C26.8269 28.9297 26.5713 30.0291 26.3149 31.1282C26.0619 32.2131 25.8075 33.2977 25.5547 34.3828C25.2715 35.5994 24.9896 36.8164 24.7066 38.0331C24.561 38.6592 24.4138 39.2849 24.268 39.911C24.263 39.9326 24.2622 39.955 24.261 39.9772L24.2194 40L24.2192 39.9998Z" fill="currentColor"/>
                  <path d="M15.7698 0.000199973C15.8016 0.0203972 15.8312 0.044394 15.8648 0.0607918C16.3728 0.308758 16.8812 0.555925 17.3894 0.803291C18.0794 1.13905 18.7688 1.4758 19.46 1.80956C19.5258 1.84135 19.5632 1.88415 19.59 1.94894C19.9378 2.78862 20.432 3.53832 21.077 4.19283C21.9836 5.11251 23.0738 5.73523 24.3388 6.07278C24.6662 6.16017 24.9989 6.22256 25.3353 6.26455C25.4885 6.28355 25.6429 6.29355 25.7967 6.30815C25.8149 6.30995 25.8329 6.31415 25.8511 6.31735C25.8303 6.41213 24.6166 9.49392 24.4904 9.77288C24.4658 9.77488 24.4368 9.77948 24.408 9.77888C24.2078 9.77568 24.0092 9.75288 23.8118 9.72449C23.1156 9.6247 22.443 9.44053 21.7904 9.18656C20.9422 8.8566 20.1548 8.42466 19.4412 7.86934C19.0936 7.59877 18.772 7.30181 18.4788 6.97606C18.4526 6.94686 18.4314 6.91087 18.392 6.89227C18.3554 6.98526 18.0512 8.27768 17.8086 9.34414C17.6222 10.1632 17.4294 10.9809 17.2388 11.7992C17.0484 12.6167 16.857 13.4338 16.6664 14.2497C16.617 14.2591 16.587 14.2327 16.5552 14.2173C16.0936 13.9937 15.6326 13.7691 15.1714 13.5446C14.6631 13.2972 14.1549 13.0496 13.6467 12.8021C13.4145 12.6889 13.1823 12.5757 12.9503 12.4623C12.9205 12.4477 12.8915 12.4315 12.8563 12.4131C12.8731 12.3359 12.8881 12.2615 12.9053 12.1876C13.1305 11.2199 13.3557 10.2522 13.5813 9.28475C13.8111 8.29948 14.0419 7.31421 14.2715 6.32895C14.4563 5.53565 14.6399 4.74216 14.8243 3.94887C14.9848 3.25876 15.1458 2.56865 15.3066 1.87835C15.4468 1.27723 15.587 0.676109 15.7276 0.0749899C15.733 0.052193 15.741 0.0301959 15.7482 0.00799892L15.7696 0L15.7698 0.000199973Z" fill="currentColor"/>
                  <path d="M10.6857 8.23409C11.4975 9.20436 12.2995 10.1628 13.1039 11.1239C13.0749 11.1679 13.0493 11.2083 13.0223 11.2475C12.7901 11.586 12.5259 11.9 12.2363 12.1936C11.3449 13.097 10.3111 13.8043 9.12469 14.2989C8.60409 14.516 8.06528 14.6774 7.50688 14.7748C7.49647 14.7766 7.48667 14.7816 7.47247 14.7866C7.47247 14.822 7.50228 14.8364 7.52248 14.8546C7.73808 15.0484 7.95448 15.2411 8.17048 15.4345C9.32049 16.4624 10.4703 17.49 11.6203 18.5179C12.1163 18.9612 12.6123 19.4046 13.1081 19.8481C13.1355 19.8725 13.1613 19.8985 13.1933 19.9287C13.0895 20.0101 12.9793 20.0713 12.8743 20.1395C12.7679 20.2087 12.6601 20.2759 12.5531 20.3439C12.4459 20.412 12.3391 20.4802 12.2319 20.5486C12.1249 20.6168 12.0179 20.6852 11.9107 20.7534C11.8037 20.8216 11.6965 20.8896 11.5893 20.9578C11.4791 21.028 11.3689 21.0982 11.2587 21.1683C11.1515 21.2365 11.0443 21.3043 10.9371 21.3723C10.8299 21.4405 10.7231 21.5087 10.6159 21.5771C10.5089 21.6453 10.4019 21.7135 10.2947 21.7817C10.1875 21.8499 10.0803 21.9176 9.9731 21.9856C9.8661 22.0536 9.7591 22.1218 9.6569 22.1868C9.6069 22.1844 9.5855 22.1506 9.5587 22.1266C9.24509 21.8473 8.93209 21.5673 8.61909 21.2873C7.67988 20.4476 6.74067 19.608 5.80126 18.7683C4.97285 18.0278 4.14404 17.2875 3.31563 16.547C2.27102 15.6133 1.22641 14.6796 0.181802 13.7457C0.121001 13.6914 0.0606006 13.6368 0 13.5822C0.00860009 13.535 0.0504005 13.5254 0.0794008 13.5068C0.437804 13.2774 0.797408 13.0494 1.15641 12.8209C1.91562 12.3379 2.67463 11.8546 3.43383 11.3717C3.44643 11.3637 3.46043 11.3571 3.47144 11.3475C3.51424 11.3109 3.56264 11.3049 3.61764 11.3117C3.74784 11.3279 3.87764 11.3459 4.00844 11.3569C4.28744 11.3805 4.56685 11.3999 4.84725 11.3855C5.01285 11.3769 5.17845 11.3681 5.34385 11.3575C5.62646 11.3395 5.90546 11.2961 6.18206 11.2393C7.16107 11.0381 8.05828 10.6562 8.86909 10.0868C9.5441 9.6127 10.1149 9.04018 10.5867 8.37467C10.6163 8.33288 10.6457 8.29108 10.6859 8.23409H10.6857Z" fill="currentColor"/>
                  <path d="M29.3089 31.7637C29.2155 31.6727 26.9373 28.9465 26.8929 28.8737C26.9157 28.8387 26.9389 28.8013 26.9637 28.7651C27.2165 28.3956 27.5073 28.0556 27.8267 27.7389C28.6493 26.9234 29.5919 26.2713 30.6619 25.7939C31.2011 25.5534 31.7607 25.373 32.3421 25.2562C32.3717 25.2502 32.4017 25.2468 32.4311 25.241C32.4605 25.2352 32.4895 25.2276 32.5187 25.2208C32.5229 25.183 32.4897 25.171 32.4693 25.1528C32.1901 24.902 31.9101 24.6521 31.6301 24.4019C30.4441 23.3418 29.2581 22.282 28.0721 21.2219C27.6731 20.8654 27.2741 20.5086 26.8751 20.1519C26.8507 20.1301 26.8275 20.1067 26.8037 20.0839C26.8189 20.0459 26.8523 20.0339 26.8793 20.0167C27.4713 19.6395 28.0637 19.263 28.6557 18.8861C29.1785 18.5533 29.7013 18.2203 30.2241 17.8874C30.2617 17.8634 30.3001 17.8404 30.3387 17.8166C30.3845 17.8254 30.4095 17.8598 30.4391 17.886C30.7721 18.1827 31.1043 18.4801 31.4369 18.7773C32.4761 19.7059 33.5151 20.6346 34.5543 21.5635C35.4744 22.3858 36.3942 23.2083 37.3142 24.0304C38.1622 24.7883 39.0102 25.546 39.858 26.3039C39.9044 26.3452 39.9536 26.3844 40 26.4386C39.9556 26.4684 39.9196 26.4936 39.8826 26.5172C39.133 26.9944 38.3832 27.4713 37.6334 27.9482C37.2838 28.1708 36.9344 28.3936 36.5848 28.6161C36.5564 28.6341 36.527 28.6507 36.4998 28.6703C36.4676 28.6933 36.4346 28.7003 36.394 28.6943C36.3084 28.6813 36.222 28.6743 36.136 28.6633C35.7948 28.6193 35.452 28.6133 35.1088 28.6211C34.2487 28.6409 33.4179 28.8029 32.6209 29.1165C31.2761 29.6454 30.2035 30.5013 29.3845 31.6587C29.3615 31.6913 29.3377 31.7235 29.3087 31.7635L29.3089 31.7637Z" fill="currentColor"/>
                  <path d="M23.219 10.2246C23.2354 10.217 23.248 10.2092 23.262 10.205C27.4105 8.95379 31.5591 7.70296 35.7078 6.45233C35.7182 6.44913 35.7298 6.45073 35.746 6.44973C35.75 6.46313 35.7564 6.47593 35.7572 6.48912C35.7724 6.72589 35.7868 6.96286 35.8016 7.19983C35.8136 7.393 35.8256 7.58618 35.8376 7.77935C35.8464 7.92153 35.8558 8.06351 35.864 8.20569C35.882 8.51925 35.8984 8.83281 35.917 9.14617C35.9354 9.45592 35.9564 9.76568 35.9754 10.0754C35.9852 10.2356 35.993 10.396 36.0018 10.5564C35.7854 10.8175 35.589 11.0895 35.413 11.3753C35.235 11.664 35.0784 11.9632 34.944 12.2731C34.811 12.5795 34.7015 12.8937 34.6147 13.2154C34.5277 13.5372 34.4661 13.8635 34.4287 14.1939C34.3913 14.5246 34.3833 14.8566 34.3949 15.1891C34.4065 15.5255 34.4475 15.8585 34.5111 16.189C34.5739 16.5158 34.6619 16.8361 34.7724 17.1509C34.8826 17.465 35.017 17.7696 35.1726 18.0722C35.1376 18.081 35.1132 18.0894 35.088 18.0932C33.8677 18.2805 32.6473 18.4673 31.4269 18.6539C31.4127 18.6561 31.3975 18.6527 31.3765 18.6517C31.3509 18.6041 31.3239 18.5567 31.2993 18.5079C31.0469 18.0074 30.8663 17.4824 30.7317 16.9417C30.6423 16.583 30.5749 16.2204 30.5327 15.8541C30.4751 15.3527 30.4519 14.8502 30.4789 14.3453C30.5129 13.7119 30.6127 13.0902 30.8001 12.4823C30.8313 12.3811 30.8673 12.2811 30.9007 12.1806C30.9085 12.1572 30.9145 12.1334 30.9203 12.1128C30.9119 12.1062 30.9095 12.1032 30.9063 12.102C30.9029 12.1008 30.8989 12.101 30.8951 12.101C30.8913 12.101 30.8875 12.101 30.8839 12.1022C30.8695 12.1066 30.8553 12.1114 30.8409 12.1158C28.3961 12.8527 25.9513 13.5894 23.5066 14.3263C23.503 14.3273 23.4994 14.3287 23.4958 14.3293C23.4922 14.3299 23.4882 14.3301 23.4846 14.3299C23.481 14.3297 23.4776 14.3287 23.4728 14.3277C23.4442 14.3077 23.451 14.2761 23.4492 14.2481C23.441 14.1279 23.434 14.0075 23.4272 13.8873C23.4094 13.5738 23.393 13.2602 23.3744 12.9469C23.356 12.6371 23.335 12.3273 23.3158 12.0176C23.3052 11.8462 23.2968 11.6748 23.2866 11.5036C23.2746 11.3033 23.2614 11.1027 23.2496 10.9023C23.2376 10.6982 23.2268 10.494 23.2162 10.2898C23.215 10.2684 23.218 10.2468 23.2192 10.2246H23.219Z" fill="currentColor"/>
                  <path d="M4.82445 21.9354C4.92985 21.9012 8.47949 21.3615 8.60489 21.3499C8.63669 21.3781 8.65129 21.4203 8.67129 21.4585C8.85449 21.8115 8.99929 22.1794 9.11749 22.557C9.25209 22.9871 9.35129 23.4246 9.41889 23.8696C9.4997 24.4019 9.5377 24.9368 9.5209 25.4746C9.4967 26.2485 9.37569 27.007 9.11929 27.7429C9.10489 27.7842 9.09009 27.8256 9.07609 27.8672C9.07389 27.8738 9.07509 27.8816 9.07469 27.8892C9.09749 27.9152 9.12349 27.8988 9.14669 27.8918C9.38789 27.82 9.6287 27.7473 9.8697 27.6747C11.4625 27.1943 13.0551 26.7138 14.6479 26.2335C15.2376 26.0557 15.8272 25.8779 16.417 25.7005C16.4518 25.6899 16.4878 25.6823 16.5294 25.6717C16.5342 25.7047 16.5392 25.7289 16.5408 25.7535C16.5624 26.1035 16.5842 26.4532 16.6048 26.8032C16.623 27.1131 16.6392 27.4231 16.6576 27.7329C16.6762 28.0464 16.6968 28.3598 16.7162 28.6731C16.7244 28.8043 16.7326 28.9355 16.7398 29.0669C16.752 29.2856 16.7638 29.5044 16.7752 29.7232C16.7762 29.741 16.7734 29.759 16.7726 29.7758C16.7606 29.784 16.7524 29.793 16.7424 29.7962C12.5895 31.0484 8.43648 32.3004 4.28344 33.5519C4.27324 33.5549 4.26124 33.5523 4.24364 33.5523C4.24004 33.5405 4.23364 33.5281 4.23264 33.5151C4.22544 33.4205 4.21824 33.3257 4.21284 33.2309C4.18724 32.7862 4.16244 32.3412 4.13664 31.8965C4.11464 31.5173 4.09164 31.1382 4.06864 30.7592C4.04324 30.3437 4.01824 29.9282 3.99024 29.5128C3.98664 29.459 4.01004 29.4234 4.04124 29.3854C4.30664 29.0613 4.53885 28.7161 4.74145 28.3522C5.10545 27.6983 5.35905 27.0062 5.49385 26.2751C5.58366 25.7885 5.61726 25.2978 5.59586 24.8029C5.55366 23.8258 5.30465 22.9011 4.86425 22.023C4.84985 21.9944 4.83805 21.9646 4.82485 21.935L4.82445 21.9354Z" fill="currentColor"/>
                </svg>
                
                {/* Titre principal agrandi */}
                <h1 className="text-8xl md:text-9xl font-extralight text-white leading-tight">
                  <span className="bg-gradient-to-r from-white via-blue-100 to-cyan-200 bg-clip-text text-transparent">
                    E-Searis
                </span>
              </h1>
            </div>

              {/* Sous-titre */}
              <p className="text-2xl md:text-3xl text-slate-200 font-light leading-relaxed mb-6">
                L'art de proposer la victoire
              </p>

              {/* Description de la marque */}
              <p className="text-lg text-slate-300 font-light leading-relaxed mb-8 max-w-2xl">
                E-Searis révolutionne l'expérience de vente en proposant des solutions innovantes 
                qui transforment chaque interaction client en opportunité de succès. Notre expertise 
                allie technologie de pointe et approche humaine pour maximiser vos performances commerciales.
              </p>

              {/* Boutons d'action */}
              <div className="flex flex-col sm:flex-row gap-6 max-w-4xl mx-auto">
                {/* Bouton Explorer les produits */}
                <div className="relative">
                  <button 
                    onClick={() => onNavigate ? onNavigate('products') : window.location.href = '/products'}
                    className="relative px-8 py-4 bg-white/10 backdrop-blur-xl border border-white/20 rounded-full text-white font-medium text-lg hover:bg-white/20 transition-all duration-300 group overflow-hidden"
                  >
                    {/* Effet liquid glass */}
                    <div className="absolute inset-0 bg-gradient-to-r from-blue-500/10 via-transparent to-cyan-500/10 backdrop-blur-sm rounded-full animate-pulse"></div>
                    <div className="absolute inset-0 bg-gradient-to-br from-white/5 via-transparent to-transparent backdrop-blur-xl rounded-full"></div>
                    
                    {/* Contenu du bouton */}
                    <span className="relative z-10 flex items-center space-x-3">
                      <span>Explorer nos produits</span>
                      <svg className="w-5 h-5 transform group-hover:translate-x-1 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                      </svg>
                    </span>
                    
                    {/* Effet de brillance au survol */}
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent transform -skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-700"></div>
                  </button>
                </div>

                {/* Bouton Explorer nos configs gaming */}
                <div className="relative">
                  <button 
                    onClick={() => onNavigate ? onNavigate('configs') : window.location.href = '/configs'}
                    className="relative px-8 py-4 bg-gradient-to-r from-cyan-500/20 to-blue-500/20 backdrop-blur-xl border border-cyan-500/30 rounded-full text-white font-medium text-lg hover:from-cyan-500/30 hover:to-blue-500/30 transition-all duration-300 group overflow-hidden"
                  >
                    {/* Effet liquid glass */}
                    <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/10 via-transparent to-blue-500/10 backdrop-blur-sm rounded-full animate-pulse"></div>
                    <div className="absolute inset-0 bg-gradient-to-br from-white/5 via-transparent to-transparent backdrop-blur-xl rounded-full"></div>
                    
                    {/* Contenu du bouton */}
                    <span className="relative z-10 flex items-center space-x-3">
                      <span>Explorer nos configs gaming</span>
                      <svg className="w-5 h-5 transform group-hover:translate-x-1 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                      </svg>
                    </span>
                    
                    {/* Effet de brillance au survol */}
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent transform -skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-700"></div>
                  </button>
                </div>
              </div>

            </div>
          </div>
        </div>

        {/* Indicateur de scroll avec souris alignée */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-10">
          <div className="flex flex-col items-center space-y-2">
            {/* Souris avec molette alignée */}
            <div className="w-8 h-12 bg-white/10 backdrop-blur-xl border border-white/20 rounded-full p-1 liquid-bubble">
              {/* Molette de la souris alignée avec l'animation */}
              <div className="w-1 h-2 bg-blue-400 rounded-full animate-bounce mx-auto"></div>
            </div>
            <span className="text-xs text-white font-medium">Découvrir</span>
          </div>
        </div>
      </section>

      {/* Section Arguments de Vente */}
      <section className="relative py-24 bg-slate-900/30 overflow-hidden">
        {/* Effets de profondeur subtils */}
        <div className="absolute top-0 left-0 w-full h-full">
          <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-gradient-to-br from-slate-800/10 to-slate-900/15 rounded-full blur-3xl"></div>
          <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-gradient-to-tl from-slate-700/8 to-slate-800/12 rounded-full blur-3xl"></div>
          <div className="absolute top-1/2 right-1/3 w-48 h-48 bg-gradient-to-br from-blue-500/3 to-transparent rounded-full blur-2xl animate-pulse" style={{ animationDelay: '4s' }}></div>
        </div>
        
        <div className="container mx-auto px-6 relative z-10">
          {/* Titre de section */}
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-light text-white mb-4">
              Pourquoi choisir <span className="bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">E-Searis</span> ?
            </h2>
            <p className="text-xl text-slate-300 font-light max-w-3xl mx-auto">
              Découvrez les avantages qui font d'E-Searis votre partenaire de confiance
            </p>
          </div>

          {/* Grille des arguments */}
          <div className="grid md:grid-cols-3 gap-16 max-w-7xl mx-auto">
            {/* Qualité des Produits */}
            <div 
              className="group relative"
              style={{
                opacity: isVisible ? 1 : 0,
                transform: isVisible ? 'translateY(0)' : 'translateY(30px)',
                transition: 'all 0.8s cubic-bezier(0.25, 0.46, 0.45, 0.94) 0.2s'
              }}
            >
              <div className="relative overflow-hidden rounded-2xl bg-white/5 backdrop-blur-xl border border-white/10 p-8 h-full">
                {/* Effet liquid glass */}
                <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 via-transparent to-cyan-500/5 rounded-2xl"></div>
                
                {/* Image */}
                <div className="relative mb-6 overflow-hidden rounded-xl">
                  <img 
                    src="/images/materiel.jpg" 
                    alt="Matériel haute gamme" 
                    className="w-full h-48 object-cover group-hover:scale-102 transition-transform duration-700 ease-out"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
                </div>
                
                {/* Contenu */}
                <div className="relative z-10">
                  <h3 className="text-2xl font-semibold text-white mb-4">Qualité Premium</h3>
                  <p className="text-slate-300 leading-relaxed mb-6">
                    Nos produits sont sélectionnés parmi les meilleures marques du marché. 
                    Chaque composant est testé pour garantir une performance optimale et une durabilité exceptionnelle.
                  </p>
                  <div className="flex items-center text-blue-400 font-medium">
                    <span>Découvrir nos produits</span>
                    <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              </div>
            </div>

            {/* Service de Réparation */}
            <div 
              className="group relative"
              style={{
                opacity: isVisible ? 1 : 0,
                transform: isVisible ? 'translateY(0)' : 'translateY(30px)',
                transition: 'all 0.8s cubic-bezier(0.25, 0.46, 0.45, 0.94) 0.4s'
              }}
            >
              <div className="relative overflow-hidden rounded-2xl bg-white/5 backdrop-blur-xl border border-white/10 p-8 h-full">
                {/* Effet liquid glass */}
                <div className="absolute inset-0 bg-gradient-to-br from-green-500/5 via-transparent to-emerald-500/5 rounded-2xl"></div>
                
                {/* Image */}
                <div className="relative mb-6 overflow-hidden rounded-xl">
                  <img 
                    src="/images/reparation.jpg" 
                    alt="Service de réparation" 
                    className="w-full h-48 object-cover group-hover:scale-102 transition-transform duration-700 ease-out"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
                </div>
                
                {/* Contenu */}
                <div className="relative z-10">
                  <h3 className="text-2xl font-semibold text-white mb-4">Service à l'Écoute</h3>
                  <p className="text-slate-300 leading-relaxed mb-6">
                    Notre équipe d'experts vous accompagne avec un service de réparation personnalisé. 
                    Diagnostic précis, réparations rapides et conseils avisés pour prolonger la vie de vos équipements.
                  </p>
                  <div className="flex items-center text-green-400 font-medium">
                    <span>Nos services</span>
                    <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              </div>
            </div>

            {/* Livraison Rapide */}
            <div 
              className="group relative"
                  style={{
                    opacity: isVisible ? 1 : 0,
                transform: isVisible ? 'translateY(0)' : 'translateY(30px)',
                transition: 'all 0.8s cubic-bezier(0.25, 0.46, 0.45, 0.94) 0.6s'
              }}
            >
              <div className="relative overflow-hidden rounded-2xl bg-white/5 backdrop-blur-xl border border-white/10 p-8 h-full">
                {/* Effet liquid glass */}
                <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 via-transparent to-cyan-500/5 rounded-2xl"></div>
                
                {/* Image */}
                <div className="relative mb-6 overflow-hidden rounded-xl">
                  <img 
                    src="/images/livraison.jpg" 
                    alt="Livraison rapide" 
                    className="w-full h-48 object-cover group-hover:scale-102 transition-transform duration-700 ease-out"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
                </div>
                
                {/* Contenu */}
                <div className="relative z-10">
                  <h3 className="text-2xl font-semibold text-white mb-4">Livraison Express</h3>
                  <p className="text-slate-300 leading-relaxed mb-6">
                    Recevez vos commandes en 24-48h partout en France. 
                    Suivi en temps réel, emballage sécurisé et livraison à domicile ou en point relais selon vos préférences.
                  </p>
                  <div className="flex items-center text-blue-400 font-medium">
                    <span>Livraison rapide</span>
                    <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section Gaming Universe */}
      <section className="py-24 bg-gradient-to-br from-slate-900/50 to-slate-800/40 relative overflow-hidden">
        {/* Effets de profondeur gaming */}
        <div className="absolute top-0 left-0 w-full h-full">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-gradient-to-br from-blue-600/8 to-cyan-600/6 rounded-full blur-3xl"></div>
          <div className="absolute bottom-1/4 right-1/4 w-72 h-72 bg-gradient-to-tl from-cyan-500/6 to-blue-500/4 rounded-full blur-3xl"></div>
          <div className="absolute top-1/2 right-1/2 transform -translate-x-1/2 -translate-y-1/2 w-48 h-48 bg-gradient-to-tl from-blue-500/4 to-transparent rounded-full blur-2xl animate-pulse" style={{ animationDelay: '2s' }}></div>
        </div>
        
        <div className="container mx-auto px-6 relative z-10">
          <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-light text-white mb-8">
                L'univers <span className="bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">Gaming</span> à portée de main
            </h2>
              <p className="text-xl text-slate-300 leading-relaxed max-w-3xl mx-auto">
                Plongez dans l'univers du gaming avec E-Searis. Nous comprenons que chaque joueur a des besoins uniques, 
                c'est pourquoi nous sélectionnons rigoureusement chaque composant pour vous offrir une expérience gaming exceptionnelle.
            </p>
          </div>

            <div className="grid md:grid-cols-2 gap-16 items-center">
              {/* Contenu texte */}
              <div className="space-y-8">
                <div className="space-y-6">
                  <div className="flex items-start space-x-4">
                    <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-xl flex items-center justify-center flex-shrink-0">
                      <span className="text-white font-bold text-lg">🎮</span>
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold text-white mb-3">Performance Gaming</h3>
                      <p className="text-slate-300 leading-relaxed">
                        Des cartes graphiques RTX aux processeurs haute performance, chaque composant est choisi 
                        pour maximiser vos FPS et réduire la latence. Dominez vos adversaires avec une fluidité parfaite.
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-4">
                    <div className="w-12 h-12 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-xl flex items-center justify-center flex-shrink-0">
                      <span className="text-white font-bold text-lg">⚡</span>
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold text-white mb-3">Technologie de Pointe</h3>
                      <p className="text-slate-300 leading-relaxed">
                        Ray tracing, DLSS, technologies de refroidissement avancées... Nous intégrons les dernières 
                        innovations pour vous offrir une expérience gaming immersive et réaliste.
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-4">
                    <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-xl flex items-center justify-center flex-shrink-0">
                      <span className="text-white font-bold text-lg">🏆</span>
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold text-white mb-3">Compétition Esport</h3>
                      <p className="text-slate-300 leading-relaxed">
                        Que vous soyez joueur occasionnel ou compétiteur esport, nos configurations sont optimisées 
                        pour tous les niveaux. De la casual gaming à la compétition professionnelle.
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Statistiques gaming */}
              <div className="space-y-8">
                <div className="grid grid-cols-2 gap-8">
                  <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-6 text-center">
                    <div className="text-3xl font-light text-blue-400 mb-2">144+</div>
                    <div className="text-sm text-slate-400">FPS Garantis</div>
                  </div>
                  <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-6 text-center">
                    <div className="text-3xl font-light text-blue-400 mb-2">4K</div>
                    <div className="text-sm text-slate-400">Gaming Ultra</div>
                  </div>
                  <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-6 text-center">
                    <div className="text-3xl font-light text-cyan-400 mb-2">1ms</div>
                    <div className="text-sm text-slate-400">Latence</div>
                  </div>
                  <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-6 text-center">
                    <div className="text-3xl font-light text-pink-400 mb-2">RTX</div>
                    <div className="text-sm text-slate-400">Ray Tracing</div>
                  </div>
                </div>

                <div className="bg-gradient-to-r from-blue-600/10 to-cyan-600/10 backdrop-blur-xl border border-blue-500/20 rounded-2xl p-6">
                  <h4 className="text-lg font-semibold text-white mb-3">Notre Promesse Gaming</h4>
                  <p className="text-slate-300 text-sm leading-relaxed">
                    "Chez E-Searis, nous ne vendons pas seulement du matériel, nous créons des expériences. 
                    Chaque configuration est pensée pour vous faire vivre des moments de gaming inoubliables."
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section Gaming Performance */}
      <section className="py-24 bg-gradient-to-br from-slate-800/40 to-slate-900/50 relative overflow-hidden">
        {/* Effets de profondeur performance */}
        <div className="absolute top-0 left-0 w-full h-full">
          <div className="absolute top-1/3 right-1/3 w-96 h-96 bg-gradient-to-br from-cyan-600/6 to-blue-600/8 rounded-full blur-3xl"></div>
          <div className="absolute bottom-1/3 left-1/3 w-72 h-72 bg-gradient-to-tl from-blue-500/4 to-cyan-500/6 rounded-full blur-3xl"></div>
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-48 h-48 bg-gradient-to-tl from-blue-500/3 to-transparent rounded-full blur-2xl animate-pulse" style={{ animationDelay: '4s' }}></div>
        </div>
        
        <div className="container mx-auto px-6 relative z-10">
          <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-light text-white mb-8">
                Performance <span className="bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">Extrême</span>
            </h2>
              <p className="text-xl text-slate-300 leading-relaxed max-w-3xl mx-auto">
                Découvrez comment E-Searis optimise chaque aspect de votre setup gaming pour des performances maximales. 
                De l'overclocking sécurisé aux configurations multi-GPU, nous poussons les limites du possible.
            </p>
          </div>

            <div className="grid lg:grid-cols-3 gap-10">
              {/* Optimisation Système */}
              <div className="group relative">
                <div className="relative overflow-hidden rounded-2xl bg-white/5 backdrop-blur-xl border border-white/10 p-8 h-full">
                  <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 via-transparent to-cyan-500/5 rounded-2xl"></div>
                  
                  <div className="relative z-10">
                    <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-2xl flex items-center justify-center mb-6">
                      <span className="text-white font-bold text-2xl">⚙️</span>
                    </div>
                    
                    <h3 className="text-2xl font-semibold text-white mb-4">Optimisation Système</h3>
                    <p className="text-slate-300 leading-relaxed mb-6">
                      Configuration BIOS optimisée, gestion thermique avancée et overclocking sécurisé. 
                      Nous maximisons les performances de votre hardware sans compromettre la stabilité.
                    </p>
                    
                    <div className="space-y-3">
                      <div className="flex justify-between text-sm">
                        <span className="text-slate-400">CPU Boost</span>
                        <span className="text-blue-400">+15%</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-slate-400">GPU Performance</span>
                        <span className="text-cyan-400">+20%</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-slate-400">RAM Latency</span>
                        <span className="text-blue-400">-12%</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Refroidissement Avancé */}
              <div className="group relative">
                <div className="relative overflow-hidden rounded-2xl bg-white/5 backdrop-blur-xl border border-white/10 p-8 h-full">
                  <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 via-transparent to-cyan-500/5 rounded-2xl"></div>
                  
                  <div className="relative z-10">
                    <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-2xl flex items-center justify-center mb-6">
                      <span className="text-white font-bold text-2xl">❄️</span>
                    </div>
                    
                    <h3 className="text-2xl font-semibold text-white mb-4">Refroidissement Avancé</h3>
                    <p className="text-slate-300 leading-relaxed mb-6">
                      Watercooling custom, ventilateurs haute performance et gestion thermique intelligente. 
                      Maintenez des températures optimales même lors des sessions gaming intensives.
                    </p>
                    
                    <div className="space-y-3">
                      <div className="flex justify-between text-sm">
                        <span className="text-slate-400">Température CPU</span>
                        <span className="text-blue-400">-25°C</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-slate-400">Bruit</span>
                        <span className="text-pink-400">-40%</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-slate-400">Durée de vie</span>
                        <span className="text-green-400">+30%</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Gaming Immersif */}
              <div className="group relative">
                <div className="relative overflow-hidden rounded-2xl bg-white/5 backdrop-blur-xl border border-white/10 p-8 h-full">
                  <div className="absolute inset-0 bg-gradient-to-br from-green-500/5 via-transparent to-emerald-500/5 rounded-2xl"></div>
                  
                  <div className="relative z-10">
                    <div className="w-16 h-16 bg-gradient-to-r from-green-500 to-emerald-500 rounded-2xl flex items-center justify-center mb-6">
                      <span className="text-white font-bold text-2xl">🎯</span>
                    </div>
                    
                    <h3 className="text-2xl font-semibold text-white mb-4">Gaming Immersif</h3>
                    <p className="text-slate-300 leading-relaxed mb-6">
                      Ray tracing, HDR, audio spatial 3D et technologies de synchronisation. 
                      Plongez dans des mondes virtuels d'une réalisme et d'une immersion inégalés.
                    </p>
                    
                    <div className="space-y-3">
                      <div className="flex justify-between text-sm">
                        <span className="text-slate-400">Ray Tracing</span>
                        <span className="text-green-400">Activé</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-slate-400">HDR 10+</span>
                        <span className="text-emerald-400">Supporté</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-slate-400">Audio 3D</span>
                        <span className="text-blue-400">7.1</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Call to Action Gaming */}
            <div className="text-center mt-16">
              <div className="bg-gradient-to-r from-blue-600/10 to-cyan-600/10 backdrop-blur-xl border border-blue-500/20 rounded-2xl p-8 max-w-4xl mx-auto">
                <h3 className="text-2xl font-semibold text-white mb-4">
                  Prêt à dominer vos jeux favoris ?
                </h3>
                <p className="text-slate-300 mb-6 leading-relaxed">
                  Découvrez nos configurations gaming optimisées et trouvez la setup parfaite pour votre style de jeu. 
                  De la casual gaming à l'esport professionnel, nous avons la solution qu'il vous faut.
                </p>
                <div className="flex flex-col sm:flex-row gap-6 justify-center max-w-5xl mx-auto">
                  <button
                    onClick={() => onNavigate ? onNavigate('configs') : window.location.href = '/configs'}
                    className="relative px-8 py-4 bg-gradient-to-r from-blue-600/20 to-cyan-600/20 backdrop-blur-xl border border-blue-500/30 rounded-full text-white font-medium text-lg hover:from-blue-600/30 hover:to-cyan-600/30 transition-all duration-500 ease-out group overflow-hidden"
                  >
                    <span className="relative z-10 flex items-center space-x-3">
                      <span>Explorer nos configs gaming</span>
                      <ArrowRight className="w-5 h-5 transform group-hover:translate-x-1 transition-transform duration-300" />
                    </span>
                  </button>
                  
                  <button
                    onClick={() => onNavigate ? onNavigate('pc-builder') : window.location.href = '/pc-builder'}
                    className="relative px-8 py-4 bg-gradient-to-r from-cyan-600/20 to-blue-600/20 backdrop-blur-xl border border-cyan-500/30 rounded-full text-white font-medium text-lg hover:from-cyan-600/30 hover:to-blue-600/30 transition-all duration-500 ease-out group overflow-hidden"
                  >
                    <span className="relative z-10 flex items-center space-x-3">
                      <span>Construire mon PC</span>
                      <ArrowRight className="w-5 h-5 transform group-hover:translate-x-1 transition-transform duration-300" />
                    </span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section PC Builder */}
      <section className="py-24 bg-gradient-to-br from-slate-800/50 to-slate-900/60 relative overflow-hidden">
        {/* Effets de profondeur PC Builder */}
        <div className="absolute top-0 left-0 w-full h-full">
          <div className="absolute top-1/3 left-1/3 w-96 h-96 bg-gradient-to-br from-cyan-600/8 to-blue-600/6 rounded-full blur-3xl"></div>
          <div className="absolute bottom-1/3 right-1/3 w-72 h-72 bg-gradient-to-tl from-blue-500/6 to-cyan-500/8 rounded-full blur-3xl"></div>
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-48 h-48 bg-gradient-to-tl from-blue-500/4 to-transparent rounded-full blur-2xl animate-pulse" style={{ animationDelay: '6s' }}></div>
        </div>
        
        <div className="container mx-auto px-6 relative z-10">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-light text-white mb-8">
                Construisez votre <span className="bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">PC sur mesure</span>
              </h2>
              <p className="text-xl text-slate-300 leading-relaxed max-w-4xl mx-auto mb-12">
                Prenez le contrôle total de votre configuration avec notre PC Builder interactif. 
                Sélectionnez chaque composant selon vos besoins et votre budget, visualisez votre PC en temps réel, 
                et obtenez une estimation de prix précise. L'art de créer votre propre victoire commence ici.
              </p>
            </div>

            <div className="grid lg:grid-cols-2 gap-12 items-center">
              {/* Contenu texte */}
              <div className="space-y-8">
                <div className="space-y-6">
                  <div className="flex items-start space-x-4">
                    <div className="w-12 h-12 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-xl flex items-center justify-center flex-shrink-0">
                      <span className="text-white font-bold text-lg">🎯</span>
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold text-white mb-3">Sélection Interactive</h3>
                      <p className="text-slate-300 leading-relaxed">
                        Cliquez directement sur les zones du PC pour choisir vos composants. 
                        Interface intuitive qui vous guide dans la construction de votre machine idéale.
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-4">
                    <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-xl flex items-center justify-center flex-shrink-0">
                      <span className="text-white font-bold text-lg">💰</span>
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold text-white mb-3">Calcul de Prix en Temps Réel</h3>
                      <p className="text-slate-300 leading-relaxed">
                        Visualisez instantanément le coût total de votre configuration. 
                        Ajustez votre budget et trouvez le parfait équilibre performance/prix.
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-4">
                    <div className="w-12 h-12 bg-gradient-to-r from-green-500 to-emerald-500 rounded-xl flex items-center justify-center flex-shrink-0">
                      <span className="text-white font-bold text-lg">⚡</span>
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold text-white mb-3">Compatibilité Garantie</h3>
                      <p className="text-slate-300 leading-relaxed">
                        Notre système vérifie automatiquement la compatibilité entre composants. 
                        Plus de mauvaises surprises, que des configurations qui fonctionnent parfaitement.
                      </p>
                    </div>
                  </div>
                </div>

                <div className="bg-gradient-to-r from-cyan-600/10 to-blue-600/10 backdrop-blur-xl border border-cyan-500/20 rounded-2xl p-6">
                  <h4 className="text-lg font-semibold text-white mb-3">Pourquoi construire son PC ?</h4>
                  <p className="text-slate-300 text-sm leading-relaxed">
                    Construire son propre PC gaming, c'est plus qu'un achat, c'est une expérience. 
                    Vous choisissez chaque composant selon vos besoins spécifiques, vous apprenez 
                    le fonctionnement de votre machine, et vous obtenez exactement ce dont vous avez besoin, 
                    sans payer pour des composants inutiles. C'est l'art de la personnalisation totale.
                  </p>
                </div>
              </div>

              {/* CTA PC Builder */}
              <div className="space-y-8">
                <div className="bg-gradient-to-r from-cyan-600/10 to-blue-600/10 backdrop-blur-xl border border-cyan-500/20 rounded-2xl p-8 text-center">
                  <div className="w-20 h-20 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-2xl flex items-center justify-center mx-auto mb-6">
                    <span className="text-white font-bold text-3xl">🖥️</span>
                  </div>
                  
                  <h3 className="text-2xl font-semibold text-white mb-4">
                    Lancez-vous dans l'aventure
                  </h3>
                  
                  <p className="text-slate-300 mb-6 leading-relaxed">
                    Découvrez notre PC Builder interactif et créez la configuration de vos rêves. 
                    De l'entrée de gamme au setup ultra-performant, tout est possible.
                  </p>
                  
                  <button
                    onClick={() => onNavigate ? onNavigate('pc-builder') : window.location.href = '/pc-builder'}
                    className="relative px-8 py-4 bg-gradient-to-r from-cyan-600/20 to-blue-600/20 backdrop-blur-xl border border-cyan-500/30 rounded-full text-white font-medium text-lg hover:from-cyan-600/30 hover:to-blue-600/30 transition-all duration-500 ease-out group overflow-hidden w-full"
                  >
                    <span className="relative z-10 flex items-center justify-center space-x-3">
                      <span>Commencer à construire</span>
                      <ArrowRight className="w-5 h-5 transform group-hover:translate-x-1 transition-transform duration-300" />
                    </span>
                  </button>
                </div>

                <div className="grid grid-cols-2 gap-6">
                  <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-xl p-4 text-center">
                    <div className="text-2xl font-light text-cyan-400 mb-1">100%</div>
                    <div className="text-xs text-slate-400">Personnalisable</div>
                  </div>
                  <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-xl p-4 text-center">
                    <div className="text-2xl font-light text-blue-400 mb-1">0€</div>
                    <div className="text-xs text-slate-400">Frais de config</div>
                  </div>
                  <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-xl p-4 text-center">
                    <div className="text-2xl font-light text-blue-400 mb-1">24h</div>
                    <div className="text-xs text-slate-400">Livraison</div>
                  </div>
                  <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-xl p-4 text-center">
                    <div className="text-2xl font-light text-pink-400 mb-1">5★</div>
                    <div className="text-xs text-slate-400">Support</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section Finale - Engagement */}
      <section className="py-24 bg-gradient-to-br from-slate-900/40 to-slate-800/30 relative overflow-hidden">
        {/* Effets de profondeur subtils */}
        <div className="absolute top-0 left-0 w-full h-full">
          <div className="absolute top-1/3 left-1/3 w-96 h-96 bg-gradient-to-br from-slate-800/5 to-slate-900/8 rounded-full blur-3xl"></div>
          <div className="absolute bottom-1/3 right-1/3 w-72 h-72 bg-gradient-to-tl from-slate-700/4 to-slate-800/6 rounded-full blur-3xl"></div>
          <div className="absolute top-1/2 right-1/2 transform -translate-x-1/2 -translate-y-1/2 w-48 h-48 bg-gradient-to-tl from-cyan-500/3 to-transparent rounded-full blur-2xl animate-pulse" style={{ animationDelay: '7s' }}></div>
        </div>
        
        <div className="container mx-auto px-6 relative z-10">
          <div className="text-center max-w-4xl mx-auto">
            <h2 className="text-4xl md:text-5xl font-light text-white mb-8">
              Votre succès, <span className="bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">notre engagement</span>
            </h2>
            <p className="text-xl text-slate-300 mb-12 leading-relaxed">
              Chez E-Searis, nous croyons que chaque client mérite l'excellence. 
              C'est pourquoi nous nous engageons à vous fournir les meilleurs produits, 
              les services les plus performants et une expérience client exceptionnelle.
            </p>
            
            {/* Statistiques de confiance */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-10 mb-12">
              <div className="text-center">
                <div className="text-3xl font-light text-white mb-2">10K+</div>
                <div className="text-sm text-slate-400">Clients satisfaits</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-light text-white mb-2">99%</div>
                <div className="text-sm text-slate-400">Taux de satisfaction</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-light text-white mb-2">24h</div>
                <div className="text-sm text-slate-400">Livraison express</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-light text-white mb-2">5★</div>
                <div className="text-sm text-slate-400">Service premium</div>
              </div>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-6 justify-center">
              <button
                onClick={() => onNavigate ? onNavigate('products') : window.location.href = '/products'}
                className="relative px-8 py-4 bg-white/10 backdrop-blur-xl border border-white/20 rounded-full text-white font-medium text-lg hover:bg-white/20 transition-all duration-300 group overflow-hidden"
              >
                {/* Effet liquid glass */}
                <div className="absolute inset-0 bg-gradient-to-r from-blue-500/10 via-transparent to-cyan-500/10 backdrop-blur-sm rounded-full animate-pulse"></div>
                <div className="absolute inset-0 bg-gradient-to-br from-white/5 via-transparent to-transparent backdrop-blur-xl rounded-full"></div>
                
                <span className="relative z-10 flex items-center space-x-3">
                  <span>Découvrir nos produits</span>
                  <ArrowRight className="w-5 h-5 transform group-hover:translate-x-1 transition-transform duration-300" />
                </span>
              </button>
              
              <button
                onClick={() => onNavigate ? onNavigate('contact') : window.location.href = '/contact'}
                className="relative px-8 py-4 bg-gradient-to-r from-blue-600/20 to-cyan-600/20 backdrop-blur-xl border border-blue-500/30 rounded-full text-white font-medium text-lg hover:from-blue-600/30 hover:to-cyan-600/30 transition-all duration-300 group overflow-hidden"
              >
                <span className="relative z-10">Nous contacter</span>
              </button>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
};

export default HomePage;