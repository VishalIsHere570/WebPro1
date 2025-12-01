
import React from 'react';
import { Link } from 'react-router-dom';
import Breadcrumb from '../components/Breadcrumb';

const FeatureTable: React.FC = () => {
    const features = [
        { name: 'All Bundles', description: 'From legendary to mythic outfits unlocked' },
        { name: 'Unlimited Diamonds', description: 'Get diamonds and coins for free' },
        { name: 'Emotes', description: 'Use all emotes anytime' },
        { name: 'Weapon Skins', description: 'Rare & upgraded guns available' },
        { name: 'No Root', description: 'Fully works without rooting your Android' },
        { name: 'Anti-Ban', description: "Doesn't touch official servers – safe to use" },
        { name: 'No Login', description: 'Play as guest with full access' },
    ];
    return (
        <div className="my-8">
            <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-4 flex items-center gap-2"><i className="fas fa-gamepad text-indigo-400"></i>Key Features of Astute Free Fire Proxy</h2>
            <div className="overflow-x-auto rounded-lg ring-1 ring-slate-900/5 shadow-lg">
                <table className="w-full text-left table-auto">
                    <thead className="bg-slate-50 dark:bg-slate-800/50">
                        <tr><th className="p-4 font-semibold text-slate-800 dark:text-white w-2/5">Feature</th><th className="p-4 font-semibold text-slate-800 dark:text-white w-3/5">Description</th></tr>
                    </thead>
                    <tbody className="bg-white dark:bg-slate-900/50">
                        {features.map((feature, index) => (
                            <tr key={index} className="border-b border-slate-200 dark:border-slate-700 last:border-b-0">
                                <td className="p-4 font-medium text-slate-900 dark:text-white">{feature.name}</td>
                                <td className="p-4 text-slate-700 dark:text-slate-300">{feature.description}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};


const OverviewPage: React.FC = () => {
  const breadcrumbItems = [
    { label: 'Home', path: '/' },
    { label: 'Free Fire', path: '/' },
    { label: 'Astute Proxy Server Download' },
  ];
  return (
    <>
      <Breadcrumb items={breadcrumbItems} />
      <article className="max-w-4xl mx-auto bg-white dark:bg-slate-900/70 shadow-xl ring-1 ring-slate-900/5 rounded-xl p-6 md:p-10 my-8">
        <h1 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white mb-6">Astute Free Fire Proxy Server: Download Information</h1>
        <div className="mb-6 relative overflow-hidden rounded-lg"><img src="https://files.manuscdn.com/user_upload_by_module/session_file/310519663232785318/sIumySaDIKHZQBBa.jpg" alt="Anime character with sunglasses" className="w-full rounded-lg shadow-lg shadow-indigo-500/20" /></div>

        <div className="prose dark:prose-invert prose-lg max-w-none text-slate-700 dark:text-slate-300 space-y-6">
            <p>Welcome! This page provides all the details you need about the <strong className="text-slate-900 dark:text-white">Astute Free Fire Proxy Server</strong>. We believe in transparency, so you can understand exactly what you're downloading and how it enhances your gaming experience.</p>
            
            <h2 className="text-2xl font-bold text-slate-900 dark:text-white flex items-center gap-2"><i className="fas fa-question-circle text-indigo-400"></i>What is the Astute Free Fire Proxy Server?</h2>
            <p>The <strong className="text-slate-900 dark:text-white">Astute Proxy Server</strong> is a custom-built private environment for Free Fire enthusiasts. It's not a hack or a cheat, but rather a sandboxed server that lets you experience the game with everything unlocked. Think of it as a VIP pass to explore all the premium items and features Garena has to offer, without any impact on your official game account.</p>
            
            <h2 className="text-2xl font-bold text-slate-900 dark:text-white flex items-center gap-2"><i className="fas fa-star text-yellow-400"></i>Why Do People Download It?</h2>
            <p>Players love the Astute Proxy Server for several reasons:</p>
            <ul className="space-y-4">
                <li className="flex items-start"><i className="fas fa-infinity text-cyan-400 mr-3 w-5 text-center flex-shrink-0 pt-1"></i><span><strong>Total Freedom:</strong> Instantly access every skin, bundle, emote, and weapon in the game. It's the ultimate way to customize your character and find your perfect style.</span></li>
                <li className="flex items-start"><i className="fas fa-shield-alt text-green-400 mr-3 w-5 text-center flex-shrink-0 pt-1"></i><span><strong>Safe Exploration:</strong> Because it operates on a separate server, your main account is never at risk. You can experiment freely without fear of bans or penalties.</span></li>
                <li className="flex items-start"><i className="fas fa-lightbulb text-purple-400 mr-3 w-5 text-center flex-shrink-0 pt-1"></i><span><strong>Strategic Advantage:</strong> Test out different character skills and weapon attachments to discover powerful combinations you can apply in the official game.</span></li>
            </ul>

            <FeatureTable />

            <div className="my-8"><img src="https://files.manuscdn.com/user_upload_by_module/session_file/310519663232785318/SJxbOeeVCkhJZikt.jpg" alt="Game character" className="w-full rounded-lg shadow-lg shadow-indigo-500/20"/><p className="text-center text-slate-500 dark:text-slate-400 mt-2 italic">Unlock your full potential.</p></div>

            <h2 className="text-2xl font-bold text-slate-900 dark:text-white flex items-center gap-2"><i className="fas fa-info-circle text-sky-400"></i>Version Details & User Benefits</h2>
            <p>This download is for the latest version, fully compatible with the <strong className="text-amber-400">OB51 Update</strong>. We regularly update the server to ensure a smooth, bug-free experience. By using this proxy, you benefit from:</p>
            <ul className="space-y-4">
                <li className="flex items-start"><i className="fas fa-rocket text-red-400 mr-3 w-5 text-center flex-shrink-0 pt-1"></i><span><strong>Instant Access:</strong> No waiting, no grinding. Everything is unlocked the moment you log in.</span></li>
                <li className="flex items-start"><i className="fas fa-user-friends text-blue-400 mr-3 w-5 text-center flex-shrink-0 pt-1"></i><span><strong>Guest Login:</strong> No need to use your personal credentials. The proxy works perfectly with a guest account.</span></li>
                <li className="flex items-start"><i className="fas fa-mobile-alt text-slate-400 mr-3 w-5 text-center flex-shrink-0 pt-1"></i><span><strong>Android Optimized:</strong> The app is lightweight and designed to run smoothly on a wide range of Android devices without rooting.</span></li>
            </ul>

            <h2 className="text-2xl font-bold text-slate-900 dark:text-white flex items-center gap-2"><i className="fas fa-question text-orange-400"></i>Frequently Asked Questions (FAQ)</h2>
            <dl className="space-y-4">
              <div>
                <dt className="font-semibold text-slate-900 dark:text-white">Is this safe for my device?</dt>
                <dd>Absolutely. The file is scanned for viruses and is 100% clean. It does not require special permissions that could compromise your device.</dd>
              </div>
              <div>
                <dt className="font-semibold text-slate-900 dark:text-white">Will I get banned on my main Free Fire account?</dt>
                <dd>No. The proxy server is completely separate from the official Garena servers. Your activity here has no connection to your main account.</dd>
              </div>
              <div>
                <dt className="font-semibold text-slate-900 dark:text-white">Does this cost money?</dt>
                <dd>No, this tool is provided completely free of charge. We support the project through non-intrusive ads on this website.</dd>
              </div>
            </dl>
            
            <div className="flex justify-center pt-8">
              <Link to="/instructions" className="w-full max-w-md text-center bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-bold py-4 px-8 rounded-lg hover:from-indigo-700 hover:to-purple-700 transition-all hover:scale-105 duration-300 flex items-center justify-center space-x-2 text-xl shadow-lg shadow-indigo-500/30">
                <span>Continue to Next Step</span>
                <i className="fas fa-arrow-right"></i>
              </Link>
            </div>
        </div>
      </article>
    </>
  );
};

export default OverviewPage;
