
import React, { useState, useCallback } from 'react';
import { FormData, TrafficTemperature, OutputType } from './types';
import { TRAFFIC_SOURCES, AUDIENCE_TEMPERATURES, OUTPUT_TYPES } from './constants';
import { generateAsset } from './services/geminiService';
import StepIndicator from './components/StepIndicator';
import Loader from './components/Loader';
import OutputDisplay from './components/OutputDisplay';

const App: React.FC = () => {
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState<FormData>({
    niche: '',
    painPoint: '',
    price: '',
    trafficSource: TRAFFIC_SOURCES[0],
    temperature: TrafficTemperature.COLD,
    outputType: OutputType.OFFER_STACK,
  });
  const [isLoading, setIsLoading] = useState(false);
  const [output, setOutput] = useState('');
  const [error, setError] = useState<string | null>(null);

  const handleInputChange = useCallback((e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  }, []);

  const nextStep = () => setCurrentStep(prev => Math.min(prev + 1, 4));
  const prevStep = () => setCurrentStep(prev => Math.max(prev - 1, 1));
  
  const handleGenerate = async () => {
    if (Object.values(formData).some(val => val === '')) {
      setError('Please fill out all fields before generating.');
      return;
    }
    setError(null);
    setIsLoading(true);
    setOutput('');
    try {
      const result = await generateAsset(formData);
      setOutput(result);
    } catch (err) {
      setError('Failed to generate asset. Please try again.');
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };
  
  const resetForm = () => {
    setCurrentStep(1);
    setFormData({
      niche: '',
      painPoint: '',
      price: '',
      trafficSource: TRAFFIC_SOURCES[0],
      temperature: TrafficTemperature.COLD,
      outputType: OutputType.OFFER_STACK,
    });
    setOutput('');
    setError(null);
  }

  const renderStep = () => {
    switch (currentStep) {
      case 1:
        return (
          <>
            <h2 className="text-2xl font-bold mb-6 text-center">Step 1: The Who & The Pain</h2>
            <div className="space-y-6">
              <div>
                <label htmlFor="niche" className="block text-sm font-medium text-gray-300 mb-2">Niche (e.g., "B2B SaaS Consulting")</label>
                <input type="text" name="niche" value={formData.niche} onChange={handleInputChange} className="w-full bg-gray-700 border border-gray-600 rounded-lg px-4 py-3 focus:ring-2 focus:ring-indigo-500 focus:outline-none"/>
              </div>
              <div>
                <label htmlFor="painPoint" className="block text-sm font-medium text-gray-300 mb-2">Client's Single Biggest Financial Pain</label>
                <textarea name="painPoint" value={formData.painPoint} onChange={handleInputChange} rows={3} className="w-full bg-gray-700 border border-gray-600 rounded-lg px-4 py-3 focus:ring-2 focus:ring-indigo-500 focus:outline-none" placeholder="e.g., Leads cost $500 but LTV is only $800"></textarea>
              </div>
            </div>
          </>
        );
      case 2:
        return (
          <>
            <h2 className="text-2xl font-bold mb-6 text-center">Step 2: The What</h2>
            <div>
              <label htmlFor="price" className="block text-sm font-medium text-gray-300 mb-2">Core Solution / Service Price</label>
              <input type="text" name="price" value={formData.price} onChange={handleInputChange} className="w-full bg-gray-700 border border-gray-600 rounded-lg px-4 py-3 focus:ring-2 focus:ring-indigo-500 focus:outline-none" placeholder="e.g., $3,000 upfront"/>
            </div>
          </>
        );
      case 3:
        return (
          <>
            <h2 className="text-2xl font-bold mb-6 text-center">Step 3: The Where</h2>
            <div className="space-y-6">
              <div>
                <label htmlFor="trafficSource" className="block text-sm font-medium text-gray-300 mb-2">Primary Traffic Channel</label>
                <select name="trafficSource" value={formData.trafficSource} onChange={handleInputChange} className="w-full bg-gray-700 border border-gray-600 rounded-lg px-4 py-3 focus:ring-2 focus:ring-indigo-500 focus:outline-none">
                  {TRAFFIC_SOURCES.map(source => <option key={source} value={source}>{source}</option>)}
                </select>
              </div>
              <div>
                <label htmlFor="temperature" className="block text-sm font-medium text-gray-300 mb-2">Audience Temperature</label>
                <select name="temperature" value={formData.temperature} onChange={handleInputChange} className="w-full bg-gray-700 border border-gray-600 rounded-lg px-4 py-3 focus:ring-2 focus:ring-indigo-500 focus:outline-none">
                  {AUDIENCE_TEMPERATURES.map(temp => <option key={temp} value={temp}>{temp}</option>)}
                </select>
              </div>
            </div>
          </>
        );
      case 4:
        return (
          <>
            <h2 className="text-2xl font-bold mb-6 text-center">Step 4: Desired Output</h2>
            <div>
              <label htmlFor="outputType" className="block text-sm font-medium text-gray-300 mb-2">Select Marketing Asset to Generate</label>
              <select name="outputType" value={formData.outputType} onChange={handleInputChange} className="w-full bg-gray-700 border border-gray-600 rounded-lg px-4 py-3 focus:ring-2 focus:ring-indigo-500 focus:outline-none">
                {OUTPUT_TYPES.map(type => <option key={type} value={type}>{type}</option>)}
              </select>
            </div>
          </>
        );
      default:
        return null;
    }
  };

  if (isLoading) {
    return <div className="min-h-screen flex items-center justify-center"><Loader /></div>;
  }

  if (output) {
    return <div className="min-h-screen flex items-center justify-center p-4"><OutputDisplay content={output} onReset={resetForm} /></div>;
  }

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-4">
      <div className="w-full max-w-2xl">
        <div className="text-center mb-10">
          <h1 className="text-4xl sm:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-purple-500">The Funnel Alchemist AI</h1>
          <p className="mt-4 text-lg text-gray-400">Your 7-Figure AI Strategy Partner</p>
        </div>
        
        <div className="bg-gray-800 rounded-xl shadow-2xl p-6 sm:p-10 border border-gray-700">
          <StepIndicator currentStep={currentStep} totalSteps={4} />
          <div className="min-h-[200px]">
            {renderStep()}
          </div>
          {error && <p className="text-red-400 text-center my-4">{error}</p>}
          <div className="flex justify-between mt-8">
            <button
              onClick={prevStep}
              disabled={currentStep === 1}
              className="bg-gray-600 hover:bg-gray-700 text-white font-bold py-2 px-6 rounded-lg transition duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Back
            </button>
            {currentStep < 4 ? (
              <button
                onClick={nextStep}
                className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-2 px-6 rounded-lg transition duration-300"
              >
                Next
              </button>
            ) : (
              <button
                onClick={handleGenerate}
                className="bg-green-600 hover:bg-green-700 text-white font-bold py-3 px-8 rounded-lg transition duration-300 ease-in-out transform hover:scale-105 shadow-lg"
              >
                Forge Asset
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default App;
