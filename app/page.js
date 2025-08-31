// 'use client';

// import { useState } from 'react';

// export default function Home() {
//   const [quote, setQuote] = useState('');
//   const [isLoading, setIsLoading] = useState(false);
//   const [prompt, setPrompt] = useState('');
//   const [fade, setFade] = useState(false);
//   const [history, setHistory] = useState([]);

//   // Predefined prompt suggestions
//   const promptSuggestions = [
//     "Success", 
//     "Love", 
//     "Wisdom", 
//     "Technology"
//   ];

//   const generateQuote = async () => {
//     setIsLoading(true);
//     setFade(false);
    
//     try {
//       const response = await fetch('/api/generate', {
//         method: 'POST',
//         headers: {
//           'Content-Type': 'application/json',
//         },
//         body: JSON.stringify({ prompt }),
//       });

//       const data = await response.json();
      
//       if (data.error) {
//         setQuote(Error: ${data.error});
//       } else {
//         // Add to history if we have previous quotes
//         if (quote) {
//           setHistory(prev => [...prev.slice(-3), quote]);
//         }
        
//         setQuote(data.quote);
//         setFade(true);
//       }
//     } catch (error) {
//       setQuote('Failed to generate quote. Please try again.');
//     } finally {
//       setIsLoading(false);
//     }
//   };

//   const selectSuggestion = (suggestion) => {
//     setPrompt(suggestion);
//   };

//   const copyToClipboard = () => {
//     navigator.clipboard.writeText(quote);
//   };

//   return (
//     <div className="min-h-screen flex flex-col items-center justify-center p-4 bg-white">
//       <div className="max-w-md w-full elegant-card">
//         {/* Header */}
//         <div className="p-6 text-center border-b border-gray-100">
//           <h1 className="text-2xl font-medium text-gray-900 mb-1">Quote Generator</h1>
//           <p className="text-sm text-gray-500">Get inspired with AI-powered quotes</p>
//         </div>
        
//         {/* Main Content */}
//         <div className="p-6">
//           <div className="mb-6">
//             <label htmlFor="prompt" className="block text-sm font-normal text-gray-700 mb-2">
//               Topic (optional)
//             </label>
//             <input
//               type="text"
//               id="prompt"
//               value={prompt}
//               onChange={(e) => setPrompt(e.target.value)}
//               placeholder="e.g., Success, Love, Wisdom..."
//               className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-1 focus:ring-gray-300 focus:border-gray-300 transition-all text-gray-900 placeholder-gray-400"
//               onKeyPress={(e) => e.key === 'Enter' && generateQuote()}
//             />
            
//             {/* Prompt Suggestions */}
//             <div className="mt-3">
//               <p className="text-xs text-gray-500 mb-2">Suggestions:</p>
//               <div className="flex flex-wrap gap-2">
//                 {promptSuggestions.map((suggestion, index) => (
//                   <button
//                     key={index}
//                     onClick={() => selectSuggestion(suggestion)}
//                     className="text-xs bg-gray-100 text-gray-700 px-3 py-1.5 rounded-md hover:bg-gray-200 transition-colors"
//                   >
//                     {suggestion}
//                   </button>
//                 ))}
//               </div>
//             </div>
//           </div>
          
//           <button
//             onClick={generateQuote}
//             disabled={isLoading}
//             className="w-full professional-btn py-3 px-4 rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-800 focus:ring-offset-2 disabled:opacity-70 transition-all flex items-center justify-center"
//           >
//             {isLoading ? (
//               <>
//                 <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
//                   <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
//                   <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
//                 </svg>
//                 Generating...
//               </>
//             ) : (
//               <>
//                 <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
//                   <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
//                 </svg>
//                 Generate Quote
//               </>
//             )}
//           </button>
          
//           {/* Quote Display */}
//           {quote && (
//             <div className={mt-8 p-5 quote-container rounded-lg transition-opacity duration-500 ${fade ? 'opacity-100' : 'opacity-0'}}>
//               <div className="relative">
//                 <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-gray-300 absolute -left-2 -top-2" fill="currentColor" viewBox="0 0 24 24">
//                   <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
//                 </svg>
//                 <p className="text-gray-800 text-center leading-relaxed">"{quote}"</p>
//                 <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-gray-300 absolute -right-2 -bottom-2 rotate-180" fill="currentColor" viewBox="0 0 24 24">
//                   <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
//                 </svg>
//               </div>
              
//               {/* Copy button */}
//               <div className="flex justify-center mt-4">
//                 <button
//                   onClick={copyToClipboard}
//                   className="flex items-center text-sm text-gray-500 hover:text-gray-700 transition-colors"
//                 >
//                   <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
//                     <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
//                   </svg>
//                   Copy
//                 </button>
//               </div>
//             </div>
//           )}
          
//           {/* History Section */}
//           {history.length > 0 && (
//             <div className="mt-8">
//               <h3 className="text-sm font-normal text-gray-700 mb-3 border-b pb-2">Recent quotes</h3>
//               <div className="space-y-3">
//                 {history.map((oldQuote, index) => (
//                   <div key={index} className="history-item p-3 rounded">
//                     <p className="text-gray-600 text-sm">"{oldQuote.length > 80 ? oldQuote.substring(0, 80) + '...' : oldQuote}"</p>
//                   </div>
//                 ))}
//               </div>
//             </div>
//           )}
//         </div>
        
//         {/* Footer */}
//         <div className="bg-gray-50 p-4 text-center text-xs text-gray-500 border-t border-gray-100">
//           Powered by Next.js and Groq API
//         </div>
//       </div>
//     </div>
//   );
// }

"use client";

import { useState } from "react";

export default function Home() {
  const [quote, setQuote] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [prompt, setPrompt] = useState("");
  const [fade, setFade] = useState(false);
  const [history, setHistory] = useState([]);

  // Predefined prompt suggestions
  const promptSuggestions = ["Success", "Love", "Wisdom", "Technology"];

  const generateQuote = async () => {
    setIsLoading(true);
    setFade(false);

    try {
      const response = await fetch("/api/generate", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ prompt }),
      });

      const data = await response.json();

      if (data.error) {
        setQuote(`Error: ${data.error}`);
      } else {
        // Add to history if we have previous quotes
        if (quote) {
          setHistory((prev) => [...prev.slice(-3), quote]);
        }

        setQuote(data.quote);
        setFade(true);
      }
    } catch (error) {
      setQuote("Failed to generate quote. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  const selectSuggestion = (suggestion) => {
    setPrompt(suggestion);
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(quote);
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-4 bg-white">
      <div className="max-w-md w-full elegant-card">
        {/* Header */}
        <div className="p-6 text-center border-b border-gray-100">
          <h1 className="text-2xl font-medium text-gray-900 mb-1">
            Quote Generator
          </h1>
          <p className="text-sm text-gray-500">
            Get inspired with AI-powered quotes
          </p>
        </div>

        {/* Main Content */}
        <div className="p-6">
          <div className="mb-6">
            <label
              htmlFor="prompt"
              className="block text-sm font-normal text-gray-700 mb-2"
            >
              Topic (optional)
            </label>
            <input
              type="text"
              id="prompt"
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder="e.g., Success, Love, Wisdom..."
              className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-1 focus:ring-gray-300 focus:border-gray-300 transition-all text-gray-900 placeholder-gray-400"
              onKeyPress={(e) => e.key === "Enter" && generateQuote()}
            />

            {/* Prompt Suggestions */}
            <div className="mt-3">
              <p className="text-xs text-gray-500 mb-2">Suggestions:</p>
              <div className="flex flex-wrap gap-2">
                {promptSuggestions.map((suggestion, index) => (
                  <button
                    key={index}
                    onClick={() => selectSuggestion(suggestion)}
                    className="text-xs bg-gray-100 text-gray-700 px-3 py-1.5 rounded-md hover:bg-gray-200 transition-colors"
                  >
                    {suggestion}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <button
            onClick={generateQuote}
            disabled={isLoading}
            className="w-full professional-btn py-3 px-4 rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-800 focus:ring-offset-2 disabled:opacity-70 transition-all flex items-center justify-center"
          >
            {isLoading ? (
              <>
                <svg
                  className="animate-spin -ml-1 mr-3 h-5 w-5 text-white"
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                >
                  <circle
                    className="opacity-25"
                    cx="12"
                    cy="12"
                    r="10"
                    stroke="currentColor"
                    strokeWidth="4"
                  ></circle>
                  <path
                    className="opacity-75"
                    fill="currentColor"
                    d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                  ></path>
                </svg>
                Generating...
              </>
            ) : (
              <>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-5 w-5 mr-2"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M13 10V3L4 14h7v7l9-11h-7z"
                  />
                </svg>
                Generate Quote
              </>
            )}
          </button>

          {/* Quote Display */}
          {quote && (
            <div
              className={`mt-8 p-5 quote-container rounded-lg transition-opacity duration-500 ${
                fade ? "opacity-100" : "opacity-0"
              }`}
            >
              <div className="relative">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-6 w-6 text-gray-300 absolute -left-2 -top-2"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
                </svg>
                <p className="text-gray-800 text-center leading-relaxed">
                  "{quote}"
                </p>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-6 w-6 text-gray-300 absolute -right-2 -bottom-2 rotate-180"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
                </svg>
              </div>

              {/* Copy button */}
              <div className="flex justify-center mt-4">
                <button
                  onClick={copyToClipboard}
                  className="flex items-center text-sm text-gray-500 hover:text-gray-700 transition-colors"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-4 w-4 mr-1"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z"
                    />
                  </svg>
                  Copy
                </button>
              </div>
            </div>
          )}

          {/* History Section */}
          {history.length > 0 && (
            <div className="mt-8">
              <h3 className="text-sm font-normal text-gray-700 mb-3 border-b pb-2">
                Recent quotes
              </h3>
              <div className="space-y-3">
                {history.map((oldQuote, index) => (
                  <div key={index} className="history-item p-3 rounded">
                    <p className="text-gray-600 text-sm">
                      "
                      {oldQuote.length > 80
                        ? oldQuote.substring(0, 80) + "..."
                        : oldQuote}
                      "
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="bg-gray-50 p-4 text-center text-xs text-gray-500 border-t border-gray-100">
          Powered by Next.js and Groq API
        </div>
      </div>
    </div>
  );
}
