import React, { useState } from 'react';
import { ArrowLeft, ArrowRight, Check, Eye, EyeOff } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { LOCAL_IMAGES } from '../data/localImages';
import { ActiveTab, AuthMode } from '../types';

interface AuthPageViewProps {
  setActiveTab: (tab: ActiveTab) => void;
}

const AuthPage: React.FC<AuthPageViewProps> = ({ setActiveTab }) => {
  const { login, userProfile } = useAuth();
  const [authMode, setAuthMode] = useState<AuthMode>('signin');
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);
  const [isAuthSubmitted, setIsAuthSubmitted] = useState(false);

  const handleAuthSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (authMode === 'signup' && !fullName.trim()) return;
    if (!email.trim() || !password) return;

    const derivedName =
      authMode === 'signup'
        ? fullName.trim()
        : email.trim().toLowerCase() === userProfile.email.toLowerCase()
        ? userProfile.name
        : email
            .split('@')[0]
            .replace(/[._-]+/g, ' ')
            .replace(/\b\w/g, (ch) => ch.toUpperCase());

    setIsAuthSubmitted(true);
    window.setTimeout(() => {
      login({
        name: derivedName || userProfile.name,
        email: email.trim()
      });
      setActiveTab('dashboard');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }, 550);
  };

  return (
    <div className="min-h-screen w-full bg-white flex flex-col">
      {/* DEDICATED AUTH TOP HEADER BAR — clean single-line layout at 390px */}
      <header className="w-full bg-white border-b border-gray-100 px-4 sm:px-10 py-3.5 flex items-center justify-between gap-2 shrink-0 shadow-2xs z-30">
        <button
          type="button"
          onClick={() => {
            setActiveTab('vault');
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          className="flex items-center gap-2.5 cursor-pointer group text-left min-w-0"
        >
          <img
            src={LOCAL_IMAGES.sepatukuLogo}
            alt="SEPATUku Crest"
            className="w-9 h-9 sm:w-10 sm:h-10 rounded-full object-cover bg-white group-hover:scale-105 transition-transform shrink-0 shadow-2xs"
          />
          <div className="min-w-0">
            <span className="font-bold text-sm sm:text-base text-[#111315] tracking-wider uppercase block leading-none whitespace-nowrap">
              SEPATU<span className="font-light text-[#747875]">ku</span>
            </span>
            <span className="text-[9px] sm:text-[10px] uppercase tracking-widest text-[#964400] font-bold block mt-0.5 whitespace-nowrap">
              Authentication Portal
            </span>
          </div>
        </button>

        <button
          type="button"
          onClick={() => {
            setActiveTab('vault');
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          className="flex items-center gap-1.5 px-3.5 sm:px-5 py-2 sm:py-2.5 rounded-full border border-gray-300 text-[10px] sm:text-xs font-bold uppercase tracking-wider text-gray-800 hover:bg-[#111315] hover:text-white hover:border-[#111315] transition-all cursor-pointer shadow-2xs whitespace-nowrap shrink-0"
        >
          <ArrowLeft className="w-3.5 h-3.5 shrink-0" />
          <span>Return to Store</span>
        </button>
      </header>

      {/* RESPONSIVE SPLIT-SCREEN CONTENT (no banner overlap on mobile/tablet) */}
      <div className="flex-1 w-full flex flex-col md:flex-row bg-white relative overflow-hidden">
        {/* EDITORIAL IMAGE PANEL */}
        <div
          className={`w-full md:w-1/2 relative bg-[#111315] h-60 sm:h-72 md:h-auto md:min-h-[calc(100vh-69px)] shrink-0 transition-transform duration-700 ease-in-out z-10 ${
            authMode === 'signup' ? 'md:translate-x-full' : 'md:translate-x-0'
          }`}
        >
          <img
            src={LOCAL_IMAGES.runnerStudio}
            alt="SEPATUku Maison Edition 2026"
            className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-700 ${
              authMode === 'signin' ? 'opacity-100' : 'opacity-0'
            }`}
          />
          <img
            src={LOCAL_IMAGES.craftPortoWorkshop}
            alt="Porto Workshop Master Cordwainers"
            className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-700 ${
              authMode === 'signup' ? 'opacity-100' : 'opacity-0'
            }`}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/45 to-black/20" />

          <div className="absolute inset-0 p-6 sm:p-12 lg:p-16 flex flex-col justify-end z-20 text-white space-y-2.5 sm:space-y-4">
            <span className="inline-block text-[10px] sm:text-xs uppercase tracking-widest text-[#E8DCC4] font-bold bg-white/10 backdrop-blur-md px-3.5 py-1 rounded-full border border-white/20 w-fit">
              {authMode === 'signin' ? 'Maison Edition 2026' : 'Porto Workshop'}
            </span>
            <h2 className="editorial-italic text-2xl sm:text-4xl lg:text-5xl text-white font-light leading-tight">
              {authMode === 'signin'
                ? 'Artisanal Craftsmanship & Timeless Silhouette'
                : 'Bespoke Motion — Handcrafted in Porto'}
            </h2>
            <p className="text-xs sm:text-sm text-gray-300 font-dmsans max-w-md leading-relaxed hidden sm:block">
              {authMode === 'signin'
                ? 'Sign in to access your collector tier, private vault allocations, and bespoke serial certificates.'
                : 'Join the SEPATUku Atelier Club for priority notifications and exclusive archival access.'}
            </p>
          </div>
        </div>

        {/* FORM PANEL CONTAINER */}
        <div
          className={`w-full md:w-1/2 bg-white flex flex-col justify-center px-6 py-8 sm:p-12 lg:p-16 transition-transform duration-700 ease-in-out z-20 ${
            authMode === 'signup' ? 'md:-translate-x-full' : 'md:translate-x-0'
          }`}
        >
          <div className="my-auto max-w-md w-full mx-auto">
            {/* Switcher Toggle Pill — generous top margin prevents any overlap */}
            <div className="inline-flex bg-[#f1edec] p-1.5 rounded-full mb-7 border border-[#e5e2e1]">
              <button
                type="button"
                onClick={() => {
                  setAuthMode('signin');
                  setIsAuthSubmitted(false);
                }}
                className={`px-5 sm:px-6 py-2 rounded-full text-xs font-bold uppercase tracking-wider transition-all cursor-pointer whitespace-nowrap ${
                  authMode === 'signin'
                    ? 'bg-[#111315] text-white shadow-xs'
                    : 'text-[#747875] hover:text-black'
                }`}
              >
                Sign In
              </button>
              <button
                type="button"
                onClick={() => {
                  setAuthMode('signup');
                  setIsAuthSubmitted(false);
                }}
                className={`px-5 sm:px-6 py-2 rounded-full text-xs font-bold uppercase tracking-wider transition-all cursor-pointer whitespace-nowrap ${
                  authMode === 'signup'
                    ? 'bg-[#111315] text-white shadow-xs'
                    : 'text-[#747875] hover:text-black'
                }`}
              >
                Create Account
              </button>
            </div>

            {isAuthSubmitted ? (
              <div className="text-left space-y-4">
                <div className="w-12 h-12 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center ring-4 ring-emerald-100">
                  <Check className="w-6 h-6" />
                </div>
                <h2 className="font-bold text-3xl text-gray-900">
                  {authMode === 'signin' ? 'Welcome Back' : 'Welcome to the Club'}
                </h2>
                <p className="font-dmsans text-xs text-gray-500">
                  Authenticated as {email}. Opening your Collector Dashboard...
                </p>
              </div>
            ) : authMode === 'signin' ? (
              <div>
                <h1 className="font-bold text-2xl sm:text-3xl text-[#111315] tracking-tight mb-2">
                  Welcome to <span className="font-extrabold">SEPATUku</span>
                </h1>
                <p className="font-dmsans text-xs text-[#4A4E57] mb-7">
                  Enter your collector credentials to access your private vault ledger.
                </p>

                <form onSubmit={handleAuthSubmit} className="space-y-4">
                  <div>
                    <label
                      htmlFor="signin-email"
                      className="block text-[10px] font-bold text-gray-700 uppercase tracking-wider mb-2"
                    >
                      Email Address
                    </label>
                    <input
                      id="signin-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="collector@sepatuku-vault.io"
                      className="w-full px-4 py-3 border border-gray-300 rounded-xl text-xs text-gray-900 focus:outline-none focus:border-[#111315]"
                    />
                  </div>

                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <label
                        htmlFor="signin-password"
                        className="block text-[10px] font-bold text-gray-700 uppercase tracking-wider"
                      >
                        Password
                      </label>
                    </div>
                    <div className="relative flex items-center">
                      <input
                        id="signin-password"
                        type={showPassword ? 'text' : 'password'}
                        required
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        placeholder="••••••••••••"
                        className="w-full px-4 py-3 border border-gray-300 rounded-xl text-xs text-gray-900 focus:outline-none focus:border-[#111315] pr-10"
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        aria-label={showPassword ? 'Hide password' : 'Show password'}
                        className="absolute right-3 text-gray-400 hover:text-gray-700 cursor-pointer"
                      >
                        {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                      </button>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 pt-1">
                    <input
                      type="checkbox"
                      id="remember"
                      checked={rememberMe}
                      onChange={(e) => setRememberMe(e.target.checked)}
                      className="rounded text-black"
                    />
                    <label htmlFor="remember" className="text-xs text-gray-600">
                      Persist session on this device
                    </label>
                  </div>

                  <button
                    type="submit"
                    className="w-full py-4 rounded-full bg-[#111315] text-white text-xs font-bold uppercase tracking-widest hover:bg-black transition-colors cursor-pointer flex items-center justify-center gap-2 shadow-md"
                  >
                    <span>Sign In to Collector Vault</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </form>

                <p className="text-xs text-gray-500 text-center mt-6">
                  New to SEPATUku?{' '}
                  <button
                    type="button"
                    onClick={() => setAuthMode('signup')}
                    className="font-bold text-[#111315] underline cursor-pointer"
                  >
                    Create an account
                  </button>
                </p>
              </div>
            ) : (
              <div>
                <h1 className="font-bold text-2xl sm:text-3xl text-[#111315] tracking-tight mb-2">
                  Join the SEPATUku <i className="editorial-italic font-normal">Club</i>
                </h1>
                <p className="font-dmsans text-xs text-[#4A4E57] mb-7">
                  Register your collector profile for private vault drops and serial certificates.
                </p>

                <form onSubmit={handleAuthSubmit} className="space-y-4">
                  <div>
                    <label
                      htmlFor="signup-name"
                      className="block text-[10px] font-bold text-gray-700 uppercase tracking-wider mb-2"
                    >
                      Full Name
                    </label>
                    <input
                      id="signup-name"
                      type="text"
                      required
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="Alessandro Vance"
                      className="w-full px-4 py-3 border border-gray-300 rounded-xl text-xs text-gray-900 focus:outline-none focus:border-[#111315]"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="signup-email"
                      className="block text-[10px] font-bold text-gray-700 uppercase tracking-wider mb-2"
                    >
                      Email Address
                    </label>
                    <input
                      id="signup-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="collector@domain.com"
                      className="w-full px-4 py-3 border border-gray-300 rounded-xl text-xs text-gray-900 focus:outline-none focus:border-[#111315]"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="signup-password"
                      className="block text-[10px] font-bold text-gray-700 uppercase tracking-wider mb-2"
                    >
                      Create Password
                    </label>
                    <input
                      id="signup-password"
                      type="password"
                      required
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="••••••••••••"
                      className="w-full px-4 py-3 border border-gray-300 rounded-xl text-xs text-gray-900 focus:outline-none focus:border-[#111315]"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-4 rounded-full bg-[#111315] text-white text-xs font-bold uppercase tracking-widest hover:bg-black transition-colors cursor-pointer flex items-center justify-center gap-2 shadow-md"
                  >
                    <span>Create Account &amp; Enter Dashboard</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </form>

                <p className="text-xs text-gray-500 text-center mt-6">
                  Already a member?{' '}
                  <button
                    type="button"
                    onClick={() => setAuthMode('signin')}
                    className="font-bold text-[#111315] underline cursor-pointer"
                  >
                    Sign in here
                  </button>
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AuthPage;
