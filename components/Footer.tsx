
import React from 'react';

const Footer: React.FC = () => {
  const openInNewTab = (url: string) => {
    if (url && url !== '#') {
      window.open(url, '_blank', 'noopener,noreferrer');
    }
  };

  const SocialButton: React.FC<{ icon: string; name: string; baseColor: string; hoverColor: string; href: string }> = ({ icon, name, baseColor, hoverColor, href }) => (
    <button onClick={() => openInNewTab(href)} className={`flex-1 text-center py-3 px-4 rounded-lg text-white font-semibold transition-colors duration-300 ${baseColor} ${hoverColor}`}>
      <i className={`${icon} mr-2`}></i>{name}
    </button>
  );

  return (
    <footer className="bg-white dark:bg-slate-900/70 text-slate-600 dark:text-slate-400 mt-12 pt-10 transition-colors duration-300 ring-1 ring-slate-900/5">
      <div className="max-w-4xl mx-auto px-4">
        <div className="mb-10">
          <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2 flex items-center">Social Plugin <span className="w-2 h-2 bg-indigo-500 rounded-full ml-2"></span></h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            <SocialButton icon="fab fa-facebook-f" name="Facebook" baseColor="bg-blue-600" hoverColor="hover:bg-blue-700" href="#" />
            <SocialButton icon="fab fa-telegram-plane" name="Telegram" baseColor="bg-sky-500" hoverColor="hover:bg-sky-600" href="#" />
            <SocialButton icon="fab fa-instagram" name="Instagram" baseColor="bg-pink-500" hoverColor="hover:bg-pink-600" href="#" />
            <SocialButton icon="fab fa-youtube" name="Youtube" baseColor="bg-red-600" hoverColor="hover:bg-red-700" href="#" />
          </div>
        </div>
        <div className="text-center py-8">
          <h2 className="text-4xl font-extrabold mb-2">
            <span className="text-indigo-600 dark:text-indigo-500">ProxeeX</span>
            <span className="text-slate-900 dark:text-white">Zone</span>
          </h2>
          <p className="max-w-md mx-auto mb-6">Explore gaming tips & tricks, resources and more right here!</p>
          <div className="flex justify-center space-x-4 text-xl">
            <button onClick={() => openInNewTab('#')} className="hover:text-indigo-500"><i className="fab fa-facebook-f"></i></button>
            <button onClick={() => openInNewTab('#')} className="hover:text-indigo-500"><i className="fab fa-youtube"></i></button>
            <button onClick={() => openInNewTab('#')} className="hover:text-indigo-500"><i className="fab fa-instagram"></i></button>
            <button onClick={() => openInNewTab('#')} className="hover:text-indigo-500"><i className="fab fa-telegram-plane"></i></button>
          </div>
        </div>
      </div>
      <div className="bg-slate-200 dark:bg-black py-4 transition-colors duration-300">
        <div className="max-w-4xl mx-auto px-4 text-center md:flex md:justify-between items-center text-sm">
          <div className="flex justify-center space-x-4 mb-2 md:mb-0">
            <a href="#" onClick={(e) => e.preventDefault()} className="hover:text-slate-900 dark:hover:text-white">Home</a>
            <a href="#" onClick={(e) => e.preventDefault()} className="hover:text-slate-900 dark:hover:text-white">About</a>
            <a href="#" onClick={(e) => e.preventDefault()} className="hover:text-slate-900 dark:hover:text-white">Contact us</a>
            <a href="#" onClick={(e) => e.preventDefault()} className="hover:text-slate-900 dark:hover:text-white">Privacy Policy</a>
          </div>
          <p>&copy; All Right Reserved Copyright &copy; ProxeeXZone</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
