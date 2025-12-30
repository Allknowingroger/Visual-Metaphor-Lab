
import React, { useState, useCallback } from 'react';
import { AppStep, GenerationState, MetaphorSuggestion } from './types';
import { brainstormMetaphors, generateVisual } from './services/geminiService';
import StepIndicator from './components/StepIndicator';
import MetaphorCard from './components/MetaphorCard';

const App: React.FC = () => {
  const [state, setState] = useState<GenerationState>({
    idea: '',
    suggestions: [],
    selectedMetaphor: null,
    generatedImageUrl: null,
    loading: false,
    error: null,
  });

  const [currentStep, setCurrentStep] = useState<AppStep>(AppStep.IDEEATE);

  const handleStartIdeation = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!state.idea.trim()) return;

    setState(prev => ({ ...prev, loading: true, error: null }));
    try {
      const suggestions = await brainstormMetaphors(state.idea);
      setState(prev => ({ ...prev, suggestions, loading: false }));
      setCurrentStep(AppStep.SELECT);
    } catch (err) {
      setState(prev => ({ ...prev, loading: false, error: 'Failed to brainstorm metaphors. Please try again.' }));
    }
  };

  const handleSelectMetaphor = (suggestion: MetaphorSuggestion) => {
    setState(prev => ({ ...prev, selectedMetaphor: suggestion }));
  };

  const handleGenerateImage = async () => {
    if (!state.selectedMetaphor) return;

    setState(prev => ({ ...prev, loading: true, error: null }));
    setCurrentStep(AppStep.GENERATE);
    
    try {
      const imageUrl = await generateVisual(state.selectedMetaphor.visualPrompt);
      setState(prev => ({ ...prev, generatedImageUrl: imageUrl, loading: false }));
      setCurrentStep(AppStep.RESULT);
    } catch (err) {
      setState(prev => ({ ...prev, loading: false, error: 'Failed to generate the visual. Please try again.' }));
    }
  };

  const reset = () => {
    setState({
      idea: '',
      suggestions: [],
      selectedMetaphor: null,
      generatedImageUrl: null,
      loading: false,
      error: null,
    });
    setCurrentStep(AppStep.IDEEATE);
  };

  const renderContent = () => {
    if (state.loading) {
      return (
        <div className="flex flex-col items-center justify-center py-24 space-y-6 animate-pulse">
          <div className="w-16 h-16 border-4 border-black border-t-transparent rounded-full animate-spin"></div>
          <p className="text-gray-500 font-medium tracking-wide">
            {currentStep === AppStep.IDEEATE ? 'Cultivating visual metaphors...' : 'Rendering high-fidelity symbolic art...'}
          </p>
        </div>
      );
    }

    switch (currentStep) {
      case AppStep.IDEEATE:
        return (
          <div className="max-w-2xl mx-auto text-center animate-fade-in">
            <h1 className="text-5xl md:text-6xl font-bold mb-6 serif leading-tight">
              Turn your insights into <span className="italic">timeless</span> visuals.
            </h1>
            <p className="text-gray-500 text-lg mb-10 max-w-lg mx-auto leading-relaxed">
              Describe a complex idea, philosophy, or mental model. We'll distill it into powerful symbolism.
            </p>
            <form onSubmit={handleStartIdeation} className="space-y-4">
              <textarea
                value={state.idea}
                onChange={(e) => setState(prev => ({ ...prev, idea: e.target.value }))}
                placeholder="e.g., The cost of indecision is often greater than the cost of a wrong decision."
                className="w-full h-32 p-6 rounded-2xl bg-white border border-gray-200 focus:border-black focus:ring-1 focus:ring-black outline-none transition-all text-lg resize-none shadow-sm"
              />
              <button
                type="submit"
                disabled={!state.idea.trim()}
                className="w-full py-4 bg-black text-white rounded-xl font-semibold tracking-wide hover:bg-gray-800 disabled:bg-gray-200 disabled:cursor-not-allowed transition-all shadow-lg"
              >
                Distill Idea
              </button>
            </form>
          </div>
        );

      case AppStep.SELECT:
        return (
          <div className="max-w-5xl mx-auto animate-fade-in">
            <h2 className="text-3xl font-bold mb-2 serif text-center">Select your visual path</h2>
            <p className="text-gray-500 text-center mb-10">Choose the metaphor that best represents your core insight.</p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
              {state.suggestions.map((s, i) => (
                <MetaphorCard
                  key={i}
                  suggestion={s}
                  isSelected={state.selectedMetaphor?.title === s.title}
                  onSelect={() => handleSelectMetaphor(s)}
                />
              ))}
            </div>
            <div className="flex justify-center">
              <button
                onClick={handleGenerateImage}
                disabled={!state.selectedMetaphor}
                className="px-12 py-4 bg-black text-white rounded-xl font-semibold tracking-wide hover:bg-gray-800 disabled:bg-gray-200 disabled:cursor-not-allowed transition-all shadow-lg"
              >
                Generate Final Visual
              </button>
            </div>
          </div>
        );

      case AppStep.RESULT:
        return (
          <div className="max-w-4xl mx-auto animate-fade-in text-center">
            <div className="bg-white p-4 sm:p-8 rounded-3xl shadow-2xl mb-8 inline-block overflow-hidden">
              <img 
                src={state.generatedImageUrl!} 
                alt="Generated Visual Metaphor" 
                className="w-full max-w-[600px] aspect-square rounded-xl"
              />
            </div>
            <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-4">
              <a
                href={state.generatedImageUrl!}
                download="visual-metaphor.png"
                className="px-8 py-4 bg-black text-white rounded-xl font-semibold tracking-wide hover:bg-gray-800 transition-all shadow-lg w-full sm:w-auto"
              >
                Download PNG
              </a>
              <button
                onClick={reset}
                className="px-8 py-4 bg-white border border-gray-200 text-gray-700 rounded-xl font-semibold tracking-wide hover:bg-gray-50 transition-all shadow-sm w-full sm:w-auto"
              >
                Create Another
              </button>
            </div>
            <div className="mt-12 p-6 bg-gray-50 rounded-2xl inline-block max-w-xl text-left border border-gray-100">
               <h4 className="font-bold mb-2 uppercase tracking-widest text-[10px] text-gray-400">Concept: {state.selectedMetaphor?.title}</h4>
               <p className="text-sm text-gray-600 italic leading-relaxed">"{state.selectedMetaphor?.description}"</p>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen px-4 py-12 md:py-24 max-w-7xl mx-auto">
      <header className="flex items-center justify-between mb-16">
        <div className="flex items-center space-x-3 group cursor-pointer" onClick={reset}>
          <div className="w-10 h-10 bg-black rounded-lg flex items-center justify-center rotate-3 group-hover:rotate-0 transition-transform duration-300">
            <span className="text-white font-bold text-xl serif">V</span>
          </div>
          <div>
            <h3 className="font-bold tracking-tighter text-lg leading-none">VISUAL LAB</h3>
            <span className="text-[10px] text-gray-400 tracking-widest uppercase font-semibold">Distilled Thought</span>
          </div>
        </div>
        <div className="hidden sm:block text-xs font-semibold tracking-widest text-gray-400 uppercase">
          Crafted for high-performing minds
        </div>
      </header>

      <main>
        <StepIndicator currentStep={currentStep} />
        
        {state.error && (
          <div className="max-w-md mx-auto mb-8 p-4 bg-red-50 text-red-600 rounded-xl text-sm border border-red-100 flex items-center justify-center space-x-2">
            <span>⚠️</span>
            <span>{state.error}</span>
          </div>
        )}

        {renderContent()}
      </main>

      <footer className="mt-32 pt-12 border-t border-gray-100 text-center">
        <p className="text-gray-400 text-sm">
          &copy; {new Date().getFullYear()} Visual Metaphor Lab. Built for thought leaders.
        </p>
      </footer>
    </div>
  );
};

export default App;
