import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Breadcrumb from '../components/Breadcrumb';

const PreparationPage: React.FC = () => {
  const breadcrumbItems = [
    { label: 'Home', path: '/' },
    { label: 'Instructions', path: '/instructions' },
    { label: 'Preparation' },
  ];

  const [progress, setProgress] = useState(0);
  const [statusText, setStatusText] = useState('Initializing...');
  const [animationComplete, setAnimationComplete] = useState(false);
  
  useEffect(() => {
      const totalDuration = 7000; // 7 seconds
      const intervalTime = 70; // Update every 70ms for smooth animation
      const increment = (intervalTime / totalDuration) * 100;

      setStatusText('Processing...');
      const interval = setInterval(() => {
          setProgress(prev => {
              const newProgress = prev + increment;
              if (newProgress >= 100) {
                  clearInterval(interval);
                  setStatusText('Secure Link Generated');
                  setAnimationComplete(true);
                  return 100;
              }

              if (newProgress > 75) {
                  setStatusText('Generating...');
              } else if (newProgress > 30) {
                  setStatusText('Creating Link...');
              }
              
              return newProgress;
          });
      }, intervalTime);

      return () => clearInterval(interval);
  }, []);

  return (
    <>
      <Breadcrumb items={breadcrumbItems} />
      <article className="max-w-4xl mx-auto bg-white dark:bg-slate-900/70 shadow-xl ring-1 ring-slate-900/5 rounded-xl p-6 md:p-10 my-8">
        <h1 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white mb-6">Final Preparation</h1>
        
        <div className="prose dark:prose-invert prose-lg max-w-none text-slate-700 dark:text-slate-300 space-y-6">
            <p>Your download is almost ready. This final page provides detailed file information, compatibility checks, and what other users are saying. We want you to be completely confident in your download.</p>
            
            <h2 className="text-2xl font-bold text-slate-900 dark:text-white flex items-center gap-2"><i className="fas fa-file-archive text-indigo-400"></i>File Details</h2>
            <div className="space-y-4">
              <div className="bg-slate-50 dark:bg-slate-800/50 p-4 rounded-lg ring-1 ring-slate-900/5">
                  <p className="font-semibold text-indigo-500 dark:text-indigo-400 mb-2">Option 1: Auto OBB</p>
                  <ul className="space-y-2">
                      <li><strong className="text-slate-900 dark:text-white w-32 inline-block">File Name:</strong> Astute_Proxy_AutoObb_OB51.apk</li>
                      <li><strong className="text-slate-900 dark:text-white w-32 inline-block">Size:</strong> 160 MB</li>
                      <li><strong className="text-slate-900 dark:text-white w-32 inline-block">Update:</strong> Obb51 (Latest)</li>
                      <li><strong className="text-slate-900 dark:text-white w-32 inline-block">Scan Status:</strong> <span className="text-green-500 font-semibold">Safe</span></li>
                  </ul>
              </div>
              <div className="bg-slate-50 dark:bg-slate-800/50 p-4 rounded-lg ring-1 ring-slate-900/5">
                  <p className="font-semibold text-indigo-500 dark:text-indigo-400 mb-2">Option 2: Direct Install</p>
                  <ul className="space-y-2">
                      <li><strong className="text-slate-900 dark:text-white w-32 inline-block">File Name:</strong> Astute_Proxy_OB51.apk</li>
                      <li><strong className="text-slate-900 dark:text-white w-32 inline-block">Size:</strong> 430 MB</li>
                      <li><strong className="text-slate-900 dark:text-white w-32 inline-block">Update:</strong> Obb51 (Latest)</li>
                      <li><strong className="text-slate-900 dark:text-white w-32 inline-block">Scan Status:</strong> <span className="text-green-500 font-semibold">Safe</span></li>
                  </ul>
              </div>
            </div>

            <h2 className="text-2xl font-bold text-slate-900 dark:text-white flex items-center gap-2"><i className="fas fa-mobile-alt text-sky-400"></i>Compatibility Information</h2>
            <p>The Astute Proxy Server is designed for broad compatibility. Please ensure your device meets these minimum requirements for optimal performance:</p>
            <ul className="list-disc list-inside">
                <li><strong className="text-slate-900 dark:text-white">Android Version:</strong> 5.0 (Lollipop) or higher.</li>
                <li><strong className="text-slate-900 dark:text-white">RAM:</strong> 2 GB minimum.</li>
                <li><strong className="text-slate-900 dark:text-white">Storage:</strong> At least 200 MB of free space.</li>
            </ul>

            <h2 className="text-2xl font-bold text-slate-900 dark:text-white flex items-center gap-2"><i className="fas fa-chart-line text-green-400"></i>What's New in This Version? (Changelog)</h2>
            <p>We're constantly improving the experience. Here’s what’s new in the latest update:</p>
            <ul className="list-disc list-inside">
                <li>Updated to support the latest <strong className="text-amber-400">Free Fire OB51 patch</strong>.</li>
                <li>Added all new bundles and weapon skins from the recent update.</li>
                <li>Improved server stability and reduced latency.</li>
                <li>Fixed minor bugs related to emote animations.</li>
            </ul>

            <h2 className="text-2xl font-bold text-slate-900 dark:text-white flex items-center gap-2"><i className="fas fa-star text-yellow-400"></i>User Reviews</h2>
            <div className="space-y-4">
                <div className="bg-slate-50 dark:bg-slate-800/50 p-4 rounded-lg ring-1 ring-slate-900/5">
                    <div className="flex items-center mb-1">
                        <span className="font-semibold text-slate-900 dark:text-white">MahiFFQueen143</span>
                        <div className="ml-auto text-yellow-400"><i className="fas fa-star"></i><i className="fas fa-star"></i><i className="fas fa-star"></i><i className="fas fa-star"></i><i className="fas fa-star"></i></div>
                    </div>
                    <p className="italic">"This is amazing! I can finally try out all the cool skins I could never afford. Works perfectly on my device. Highly recommend!"</p>
                </div>
                <div className="bg-slate-50 dark:bg-slate-800/50 p-4 rounded-lg ring-1 ring-slate-900/5">
                    <div className="flex items-center mb-1">
                        <span className="font-semibold text-slate-900 dark:text-white">FF_KingGamer07</span>
                        <div className="ml-auto text-yellow-400"><i className="fas fa-star"></i><i className="fas fa-star"></i><i className="fas fa-star"></i><i className="fas fa-star"></i><i className="far fa-star"></i></div>
                    </div>
                    <p className="italic">"Really good tool for checking out new items. The download was fast and installation was easy. A bit of lag sometimes but overall great."</p>
                </div>
            </div>

            <h2 className="text-2xl font-bold text-slate-900 dark:text-white flex items-center gap-2"><i className="fas fa-tasks text-purple-400"></i>Your Download Progress</h2>
            <p>We've prepared everything to ensure a smooth and secure download. Your request has been processed, and the file is ready on our high-speed server.</p>
            
            <div className="w-full bg-gray-200 rounded-full dark:bg-gray-700 my-4">
                <div 
                  className="bg-indigo-600 text-xs font-medium text-blue-100 text-center p-1 leading-none rounded-full transition-width duration-100 ease-linear" 
                  style={{ width: `${progress}%` }}>
                    {statusText}
                </div>
            </div>
            
            <p>The next page contains your unique download link. Click the button below to proceed and get your file.</p>
            
            <div className="flex justify-center pt-8 min-h-[88px]">
              {animationComplete && (
                <Link to="/download" className="w-full max-w-md text-center bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-bold py-4 px-8 rounded-lg hover:from-indigo-700 hover:to-purple-700 transition-all hover:scale-105 duration-300 flex items-center justify-center space-x-2 text-xl shadow-lg shadow-indigo-500/30 fade-in">
                  <span>Continue to Download Page</span>
                  <i className="fas fa-arrow-right"></i>
                </Link>
              )}
            </div>
        </div>
      </article>
    </>
  );
};

export default PreparationPage;