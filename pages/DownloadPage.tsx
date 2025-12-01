import React from 'react';
import Breadcrumb from '../components/Breadcrumb';

const DownloadSection: React.FC = () => {
    const openInNewTab = (url: string) => { window.open(url, '_blank', 'noopener,noreferrer'); };
    return (
        <div className="bg-slate-100 dark:bg-slate-900/50 p-6 rounded-lg my-8 text-center space-y-4 ring-1 ring-slate-900/5">
            <h3 className="text-3xl font-bold text-slate-900 dark:text-white">Astute Proxy Server</h3>
            <div className="space-y-3 flex flex-col items-center">
                <p className="text-indigo-500 dark:text-indigo-400 font-semibold">Proxy App (Direct Download)</p>
                <button onClick={() => openInNewTab('https://www.mediafire.com/file/ftcv0jwzb0awia7/Astute+Beta+Vip+Proxy.apk/file')} className="w-full max-w-sm bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-bold py-3 px-6 rounded-lg hover:from-indigo-700 hover:to-purple-700 transition-all hover:scale-105 duration-300 flex items-center justify-center space-x-2 text-lg shadow-lg shadow-indigo-500/30">
                    <span>Astute Beta App (Auto Obb)</span>
                </button>
                <button onClick={() => openInNewTab('https://www.mediafire.com/file/i61c0y83jleokxt/Astute+Beta.apk.zip/file?dkey=mppeh91n24b&r=1346')} className="w-full max-w-sm bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-bold py-3 px-6 rounded-lg hover:from-indigo-700 hover:to-purple-700 transition-all hover:scale-105 duration-300 flex items-center justify-center space-x-2 text-lg shadow-lg shadow-indigo-500/30">
                    <span>Astute Beta App (Direct Install)</span>
                </button>
                <p className="text-indigo-500 dark:text-indigo-400 font-semibold pt-2">Watch Apply Process</p>
                <button onClick={() => openInNewTab('https://www.youtube.com/watch?v=BAvnDkK8Gjs&t=234s')} className="w-full max-w-sm bg-gradient-to-r from-red-600 to-red-700 text-white font-bold py-3 px-6 rounded-lg hover:from-red-700 hover:to-red-800 transition-all hover:scale-105 duration-300 flex items-center justify-center space-x-2 text-lg shadow-lg shadow-red-500/30">
                    <span>Watch Now ▶️</span>
                </button>
            </div>
        </div>
    );
};

const DownloadPage: React.FC = () => {
  const breadcrumbItems = [
    { label: 'Home', path: '/' },
    { label: 'Instructions', path: '/instructions' },
    { label: 'Preparation', path: '/prepare' },
    { label: 'Download' },
  ];
  return (
    <>
      <Breadcrumb items={breadcrumbItems} />
      <article className="max-w-4xl mx-auto bg-white dark:bg-slate-900/70 shadow-xl ring-1 ring-slate-900/5 rounded-xl p-6 md:p-10 my-8">
        <h1 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white mb-6">Your Download is Ready!</h1>
        
        <div className="prose dark:prose-invert prose-lg max-w-none text-slate-700 dark:text-slate-300 space-y-6">
            <p>Thank you for completing the previous steps. Your secure download link for the <strong className="text-slate-900 dark:text-white">Astute Free Fire Proxy Server</strong> has been generated and is available below. We appreciate your patience and support, which allows us to continue providing these tools for free.</p>
            
            <h2 className="text-2xl font-bold text-slate-900 dark:text-white flex items-center gap-2"><i className="fas fa-list-check text-indigo-400"></i>Final Instructions & Summary</h2>
            <p>Here is a quick recap of the installation process. Please follow these steps after downloading the file to ensure everything works correctly:</p>
            <ol className="list-decimal list-inside space-y-2">
                <li>Make sure "Install from Unknown Sources" is enabled in your device settings.</li>
                <li>Tap the downloaded APK file to begin the installation.</li>
                <li>Once installed, open the application and use the guest login option.</li>
                <li>Enjoy unlimited access to all in-game items!</li>
            </ol>
            
            <h2 className="text-2xl font-bold text-slate-900 dark:text-white flex items-center gap-2"><i className="fas fa-lightbulb text-yellow-400"></i>Last-Minute Tips</h2>
            <p>To make your experience even better, consider these final tips:</p>
            <ul className="list-disc list-inside">
                <li><strong>Restart Your Device:</strong> If you experience any lag or performance issues after installation, a simple device restart can often resolve them.</li>
                <li><strong>Clear Cache:</strong> Regularly clearing the app's cache from your device settings can help maintain smooth performance.</li>
                <li><strong>Join our Community:</strong> For updates, support, and to connect with other players, consider joining our Telegram channel (link available in the app).</li>
            </ul>

            <h2 className="text-2xl font-bold text-slate-900 dark:text-white flex items-center gap-2"><i className="fas fa-question text-orange-400"></i>Final FAQs</h2>
            <dl className="space-y-4">
              <div>
                <dt className="font-semibold text-slate-900 dark:text-white">What if the download link doesn't work?</dt>
                <dd>Our links are hosted on reliable servers like MediaFire. If you encounter an issue, please try refreshing the page or using a different browser. If the problem persists, the link may be temporarily down for an update.</dd>
              </div>
              <div>
                <dt className="font-semibold text-slate-900 dark:text-white">How will I get future updates?</dt>
                <dd>We recommend bookmarking our website. When a new version of the proxy server is released, you can download it from here by following the same process.</dd>
              </div>
            </dl>
            
            <p className="text-center pt-4">Click the button below to start your download. Thank you for visiting ProxeeXZone!</p>

            <DownloadSection />

        </div>
      </article>
    </>
  );
};

export default DownloadPage;