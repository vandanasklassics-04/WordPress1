// import React, { useState } from 'react';
// import TopNavbar from './components/TopNavbar';
// import LeftSidebar from './components/LeftSidebar';
// import RightSettingsPanel from './components/RightSettingsPanel';
// import CenterCanvas from './components/CenterCanvas';
// import LivePreview from './components/LivePreview';
// import { 
//   X, 
//   CheckCircle2, 
//   Copy, 
//   ExternalLink,
//   Globe,
//   Loader2,
//   Sparkles,
//   Monitor,
//   Tablet,
//   Smartphone
// } from 'lucide-react';

// const DEFAULT_SETTINGS = {
//   typography: {
//     fontFamily: 'sans',
//     fontSize: 'base',
//     headingWeight: 'bold',
//   },
//   colors: {
//     accentColor: 'purple',
//     themeMode: 'light',
//   },
//   spacing: {
//     padding: 'standard',
//     gap: 'standard',
//   },
//   buttons: {
//     shape: 'rounded',
//     style: 'solid',
//   },
//   images: {
//     category: 'tech',
//     aspectRatio: 'video',
//   }
// };

// export default function App() {
//   const [projectName, setProjectName] = useState('My SaaS Platform');
//   const [device, setDevice] = useState('desktop');
//   const [activeSection, setActiveSection] = useState('hero');
//   const [settings, setSettings] = useState(DEFAULT_SETTINGS);
  
//   // Modals state
//   const [isPreviewOpen, setIsPreviewOpen] = useState(false);
//   const [isPublishing, setIsPublishing] = useState(false);
//   const [isPublishSuccessOpen, setIsPublishSuccessOpen] = useState(false);
//   const [copied, setCopied] = useState(false);

//   const handlePublish = () => {
//     setIsPublishing(true);
//     // Simulate a build and publish delay
//     setTimeout(() => {
//       setIsPublishing(false);
//       setIsPublishSuccessOpen(true);
//     }, 2000);
//   };

//   const copyUrl = () => {
//     const slug = projectName.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
//     navigator.clipboard.writeText(`https://${slug || 'site'}.flexscaffold.io`);
//     setCopied(true);
//     setTimeout(() => setCopied(false), 2000);
//   };

//   const getAccentClass = () => {
//     const accents = {
//       purple: 'bg-purple-600 hover:bg-purple-700 text-white',
//       blue: 'bg-blue-600 hover:bg-blue-700 text-white',
//       emerald: 'bg-emerald-600 hover:bg-emerald-700 text-white',
//       rose: 'bg-rose-600 hover:bg-rose-700 text-white',
//       amber: 'bg-amber-500 hover:bg-amber-600 text-white'
//     };
//     return accents[settings.colors.accentColor] || accents.purple;
//   };

//   return (
//     <div className="h-screen flex flex-col bg-slate-50 overflow-hidden text-slate-700 font-sans selection:bg-purple-100 antialiased">
//       {/* 1. TOP NAVBAR */}
//       <TopNavbar 
//         projectName={projectName} 
//         setProjectName={setProjectName}
//         device={device}
//         setDevice={setDevice}
//         onPreviewClick={() => setIsPreviewOpen(true)}
//         onPublishClick={handlePublish}
//       />

//       {/* 2. BODY LAYOUT */}
//       <div className="flex-1 flex overflow-hidden w-full relative">
//         {/* Left Sidebar */}
//         <LeftSidebar 
//           activeSection={activeSection} 
//           onSectionClick={(id) => setActiveSection(id)} 
//         />

//         {/* Center Live Canvas */}
//         <CenterCanvas device={device}>
//           <LivePreview 
//             settings={settings} 
//             activeSection={activeSection}
//             onSectionSelect={(id) => setActiveSection(id)}
//           />
//         </CenterCanvas>

//         {/* Right Settings Panel */}
//         <RightSettingsPanel 
//           settings={settings} 
//           onChange={setSettings} 
//         />
//       </div>

//       {/* 3. FULL-SCREEN STANDALONE PREVIEW MODAL */}
//       {isPreviewOpen && (
//         <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex flex-col animate-fade-in select-none">
//           {/* Modal Header */}
//           <div className="bg-white border-b border-slate-200 px-6 py-3 flex items-center justify-between shadow-sm">
//             <div className="flex items-center gap-2">
//               <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
//               <span className="text-xs font-semibold text-slate-800">
//                 Standalone Preview Mode: {projectName}
//               </span>
//             </div>
            
//             {/* Quick mini-controls in preview */}
//             <div className="flex items-center gap-2 bg-slate-100 p-0.5 rounded-md border border-slate-200">
//               <button
//                 onClick={() => setDevice('desktop')}
//                 className={`p-1.5 rounded transition-all ${device === 'desktop' ? 'bg-white text-purple-600 shadow-sm' : 'text-slate-500 hover:text-slate-800'}`}
//                 title="Desktop"
//               >
//                 <Monitor className="h-3.5 w-3.5" />
//               </button>
//               <button
//                 onClick={() => setDevice('tablet')}
//                 className={`p-1.5 rounded transition-all ${device === 'tablet' ? 'bg-white text-purple-600 shadow-sm' : 'text-slate-500 hover:text-slate-800'}`}
//                 title="Tablet"
//               >
//                 <Tablet className="h-3.5 w-3.5" />
//               </button>
//               <button
//                 onClick={() => setDevice('mobile')}
//                 className={`p-1.5 rounded transition-all ${device === 'mobile' ? 'bg-white text-purple-600 shadow-sm' : 'text-slate-500 hover:text-slate-800'}`}
//                 title="Mobile"
//               >
//                 <Smartphone className="h-3.5 w-3.5" />
//               </button>
//             </div>

//             <button
//               onClick={() => setIsPreviewOpen(false)}
//               className="flex items-center gap-1.5 px-3 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg text-xs font-semibold shadow-sm transition-all"
//             >
//               <X className="h-3.5 w-3.5" />
//               <span>Exit Preview</span>
//             </button>
//           </div>

//           {/* Canvas Wrapper */}
//           <div className="flex-1 overflow-y-auto p-4 sm:p-8 flex justify-center bg-slate-100">
//             <div 
//               className={`bg-white transition-all duration-300 shadow-xl overflow-hidden h-fit ${
//                 device === 'desktop' 
//                   ? 'w-full max-w-5xl rounded-xl border border-slate-200' 
//                   : device === 'tablet'
//                     ? 'w-[768px] rounded-xl border border-slate-200'
//                     : 'w-[375px] rounded-3xl border border-slate-200'
//               }`}
//             >
//               <LivePreview 
//                 settings={settings} 
//                 activeSection="" // disable highlight frame in full preview
//                 onSectionSelect={() => {}} 
//               />
//             </div>
//           </div>
//         </div>
//       )}

//       {/* 4. PUBLISHING LOADING STATE OVERLAY */}
//       {isPublishing && (
//         <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-xs z-50 flex items-center justify-center">
//           <div className="bg-white p-6 rounded-2xl shadow-xl flex flex-col items-center gap-4 text-center border border-slate-100 max-w-xs animate-scale-up select-none">
//             <div className="h-12 w-12 rounded-full bg-purple-50 flex items-center justify-center text-purple-600 border border-purple-100 shadow-inner">
//               <Loader2 className="h-6 w-6 animate-spin" />
//             </div>
//             <div>
//               <h3 className="text-sm font-bold text-slate-800">Compiling Assets</h3>
//               <p className="text-xs text-slate-500 mt-1 leading-relaxed">
//                 We are configuring scripts, bundling Tailwind directives, and uploading static pages to CDN...
//               </p>
//             </div>
//           </div>
//         </div>
//       )}

//       {/* 5. PUBLISH SUCCESS DIALOG MODAL */}
//       {isPublishSuccessOpen && (
//         <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
//           <div className="bg-white rounded-2xl shadow-2xl border border-slate-100 max-w-md w-full overflow-hidden animate-scale-up select-none">
//             {/* Header Banner */}
//             <div className="bg-slate-50 border-b border-slate-100 px-6 py-5 flex items-center gap-3">
//               <div className="h-10 w-10 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center border border-emerald-100 shrink-0">
//                 <CheckCircle2 className="h-5 w-5" />
//               </div>
//               <div>
//                 <h3 className="text-sm font-bold text-slate-800">
//                   Congratulations!
//                 </h3>
//                 <p className="text-xs text-slate-500 leading-normal">
//                   Your project is now live on the internet!
//                 </p>
//               </div>
//             </div>

//             {/* Link details */}
//             <div className="p-6 space-y-5">
//               <div className="flex flex-col gap-2">
//                 <span className="text-[10px] uppercase font-bold tracking-wider text-slate-400">
//                   Production URL
//                 </span>
//                 <div className="flex items-center gap-2 bg-slate-50 border border-slate-200 p-2.5 rounded-lg">
//                   <Globe className="h-4 w-4 text-slate-400 shrink-0" />
//                   <span className="text-xs text-slate-700 font-semibold truncate flex-1">
//                     https://{projectName.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '') || 'site'}.flexscaffold.io
//                   </span>
                  
//                   <button 
//                     onClick={copyUrl}
//                     className={`px-3 py-1.5 rounded-md text-xs font-semibold transition-all ${
//                       copied 
//                         ? 'bg-emerald-500 text-white shadow-sm' 
//                         : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-100 hover:text-slate-800'
//                     }`}
//                   >
//                     {copied ? 'Copied!' : <Copy className="h-3.5 w-3.5" />}
//                   </button>
//                 </div>
//               </div>

//               <div className="flex flex-col gap-2 p-4 bg-purple-50/50 rounded-xl border border-purple-100/50">
//                 <div className="flex items-center gap-1.5 text-purple-700 font-bold text-xs">
//                   <Sparkles className="h-4 w-4" />
//                   <span>Deployment Stats</span>
//                 </div>
//                 <div className="grid grid-cols-3 gap-2 mt-2 text-[10px] text-slate-500">
//                   <div>
//                     <span className="block font-bold text-slate-700">CDN Nodes</span>
//                     <span>14 Global Edge</span>
//                   </div>
//                   <div>
//                     <span className="block font-bold text-slate-700">Response</span>
//                     <span>18ms (Blazing)</span>
//                   </div>
//                   <div>
//                     <span className="block font-bold text-slate-700">SEO Score</span>
//                     <span>100% Perfect</span>
//                   </div>
//                 </div>
//               </div>
//             </div>

//             {/* Footer buttons */}
//             <div className="px-6 py-4 bg-slate-50 border-t border-slate-100 flex items-center justify-end gap-2.5">
//               <button
//                 onClick={() => setIsPublishSuccessOpen(false)}
//                 className="px-4 py-2 border border-slate-200 hover:bg-slate-100 text-slate-700 rounded-lg text-xs font-semibold shadow-sm transition-all"
//               >
//                 Close
//               </button>
//               <a
//                 href={`https://${projectName.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '') || 'site'}.flexscaffold.io`}
//                 target="_blank"
//                 rel="noreferrer"
//                 onClick={(e) => {
//                   e.preventDefault();
//                   alert("Opening production preview link: " + e.currentTarget.href);
//                 }}
//                 className={`flex items-center gap-1.5 px-4.5 py-2 rounded-lg text-xs font-semibold shadow-sm transition-all ${getAccentClass()}`}
//               >
//                 <span>Visit Website</span>
//                 <ExternalLink className="h-3.5 w-3.5" />
//               </a>
//             </div>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }
// import LeftSidebar from "./components/LeftSidebar";
// import CenterCanvas from "./components/CenterCanvas";
// import RightSettingsPanel from "./components/RightSettingsPanel";

// function App() {

//   return (
//     <div className="flex h-screen">

//       <LeftSidebar />

//       <CenterCanvas />

//       <RightSettingsPanel />

//     </div>
//   );
// }

// export default App;
// import TopNavbar from "./components/TopNavbar";
// import LeftSidebar from "./components/LeftSidebar";
// import CenterCanvas from "./components/CenterCanvas";
// import RightSettingsPanel from "./components/RightSettingsPanel";

// function App() {
//   return (
//     <div className="h-screen flex flex-col">

//       <TopNavbar />

//       <div className="flex flex-1 overflow-hidden">

// //         <LeftSidebar />

// //         <CenterCanvas />

// //         <RightSettingsPanel />

// //       </div>

// //     </div>
// //   );
// // }

// // export default App;
// import { useState } from "react";

// import TopNavbar from "./components/TopNavbar";
// import LeftSidebar from "./components/LeftSidebar";
// import CenterCanvas from "./components/CenterCanvas";
// import RightSettingsPanel from "./components/RightSettingsPanel";

// function App() {

//   const [activeSection, setActiveSection] =
//     useState("hero");

//   return (
//     <div className="h-screen flex flex-col">

//       <TopNavbar />

//       <div className="flex flex-1 overflow-hidden">

//         <LeftSidebar
//           activeSection={activeSection}
//           onSectionClick={setActiveSection}
//         />

//         <CenterCanvas
//   activeSection={activeSection}
// />

//         <RightSettingsPanel />

//       </div>

//     </div>
//   );
// }

// export default App;
import TopNavbar from "./components/TopNavbar";
import LeftSidebar from "./components/LeftSidebar";
import CenterCanvas from "./components/CenterCanvas";
import RightSettingsPanel from "./components/RightSettingsPanel";

import useWebsiteStore from "./store/useWebsiteStore";

function App() {

  const {
    activeSection,
    setActiveSection,
  } = useWebsiteStore();

  return (
    <div className="h-screen flex flex-col">

      {/* TOP BAR */}
      <TopNavbar />

      {/* MAIN AREA */}
      <div className="flex flex-1 overflow-hidden">

        <LeftSidebar
          activeSection={activeSection}
          onSectionClick={setActiveSection}
        />

        <div className="flex-1 overflow-auto">
          <CenterCanvas />
        </div>

        <RightSettingsPanel />

      </div>

    </div>
  );
}

export default App;