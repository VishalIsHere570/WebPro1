
import React from 'react';
import { Link } from 'react-router-dom';
import Breadcrumb from '../components/Breadcrumb';

const InstructionsPage: React.FC = () => {
  const breadcrumbItems = [
    { label: 'Home', path: '/' },
    { label: 'Instructions' },
  ];
  return (
    <>
      <Breadcrumb items={breadcrumbItems} />
      <article className="max-w-4xl mx-auto bg-white dark:bg-slate-900/70 shadow-xl ring-1 ring-slate-900/5 rounded-xl p-6 md:p-10 my-8">
        <h1 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white mb-6">Installation Guide & Verification</h1>
        
        <div className="prose dark:prose-invert prose-lg max-w-none text-slate-700 dark:text-slate-300 space-y-6">
            <p>You're one step closer to an enhanced gaming experience! This page provides essential instructions for a successful installation and explains our verification process, which helps us keep the service free and secure.</p>
            
            <div className="bg-blue-50 dark:bg-blue-900/30 border-l-4 border-blue-500 p-4 rounded-md my-6">
                <p className="font-semibold text-blue-800 dark:text-blue-300">Please read these instructions carefully to ensure the proxy server works correctly on your device.</p>
            </div>

            <h2 className="text-2xl font-bold text-slate-900 dark:text-white flex items-center gap-2"><i className="fas fa-cogs text-indigo-400"></i>How to Install the Astute Proxy APK</h2>
            <p>Follow this simple, step-by-step process to get started:</p>
            <ol className="list-decimal list-inside space-y-3">
                <li><strong className="text-slate-900 dark:text-white">Enable Unknown Sources:</strong> Before you can install the APK, you need to allow your device to install apps from outside the Google Play Store.
                    <ul className="list-disc list-inside ml-6 mt-2 text-base">
                        <li>Go to your device's <strong className="text-slate-900 dark:text-white">Settings</strong>.</li>
                        <li>Navigate to <strong className="text-slate-900 dark:text-white">Security</strong> or <strong className="text-slate-900 dark:text-white">Privacy</strong>.</li>
                        <li>Find the option labeled "Install unknown apps" or "Unknown sources" and enable it for your browser or file manager.</li>
                    </ul>
                </li>
                <li><strong className="text-slate-900 dark:text-white">Download the APK File:</strong> Proceed to the final page using the button at the bottom to get the download link.</li>
                <li><strong className="text-slate-900 dark:text-white">Install the Application:</strong> Once downloaded, open the APK file from your notifications or file manager. Tap "Install" and wait for the process to complete.</li>
                <li><strong className="text-slate-900 dark:text-white">Launch and Play:</strong> Open the app. You will land directly inside a modded Free Fire lobby with everything unlocked. No login is required—just play and enjoy!</li>
            </ol>

            <h2 className="text-2xl font-bold text-slate-900 dark:text-white flex items-center gap-2"><i className="fas fa-shield-check text-green-500"></i>Why is Verification Needed?</h2>
            <p>We implement a quick verification step to protect our download links from harmful bots and automated scripts. This ensures that only real users can access the files, which helps us:</p>
            <ul className="space-y-4">
                <li className="flex items-start"><i className="fas fa-server text-sky-400 mr-3 w-5 text-center flex-shrink-0 pt-1"></i><span>Keep our servers online and available for everyone.</span></li>
                <li className="flex items-start"><i className="fas fa-file-alt text-purple-400 mr-3 w-5 text-center flex-shrink-0 pt-1"></i><span>Ensure the integrity of the file you download.</span></li>
                <li className="flex items-start"><i className="fas fa-ad text-yellow-500 mr-3 w-5 text-center flex-shrink-0 pt-1"></i><span>Support the project through our ad partners, allowing us to keep this service 100% free.</span></li>
            </ul>
            <p>The verification is simple, free, and only takes a moment. We appreciate your understanding and support!</p>

            <div className="bg-yellow-50 dark:bg-yellow-900/30 border-l-4 border-yellow-500 p-4 rounded-md my-6">
                <h3 className="font-semibold text-yellow-800 dark:text-yellow-300 flex items-center gap-2"><i className="fas fa-exclamation-triangle"></i>Important Tips & Warnings</h3>
                <ul className="list-disc list-inside mt-2 text-yellow-700 dark:text-yellow-200">
                    <li><strong className="text-yellow-800 dark:text-yellow-100">Do not</strong> use your main account credentials. Always use the guest login option.</li>
                    <li>This proxy is for fun and experimentation. It is not intended for competitive play.</li>
                    <li>Ensure you have a stable internet connection for the best experience.</li>
                </ul>
            </div>

            <h2 className="text-2xl font-bold text-slate-900 dark:text-white flex items-center gap-2"><i className="fas fa-question text-orange-400"></i>Installation FAQs</h2>
            <dl className="space-y-4">
              <div>
                <dt className="font-semibold text-slate-900 dark:text-white">The app is not installing. What should I do?</dt>
                <dd>Make sure you have enabled "Install unknown apps" in your Android settings. Also, ensure you have enough storage space on your device.</dd>
              </div>
              <div>
                <dt className="font-semibold text-slate-900 dark:text-white">Is rooting my device necessary?</dt>
                <dd>No, not at all. The Astute Proxy Server is designed to work on all Android devices without needing root access.</dd>
              </div>
              <div>
                <dt className="font-semibold text-slate-900 dark:text-white">Can I install this alongside the original Free Fire app?</dt>
                <dd>Yes, the proxy app has a different package name, so it can be installed on the same device as the official game without any conflicts.</dd>
              </div>
            </dl>
            
            <div className="flex justify-center pt-8">
              <Link to="/prepare" className="w-full max-w-md text-center bg-gradient-to-r from-green-500 to-cyan-500 text-white font-bold py-4 px-8 rounded-lg hover:from-green-600 hover:to-cyan-600 transition-all hover:scale-105 duration-300 flex items-center justify-center space-x-2 text-xl shadow-lg shadow-green-500/30">
                <span>Proceed</span>
                <i className="fas fa-arrow-right"></i>
              </Link>
            </div>
        </div>
      </article>
    </>
  );
};

export default InstructionsPage;
