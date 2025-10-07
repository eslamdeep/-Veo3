
import React, { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { PromptInput } from './components/PromptInput';
import { CameraStyleSelector } from './components/CameraStyleSelector';
import { SceneSettings } from './components/SceneSettings';
import { CharacterInput } from './components/CharacterInput';
import { GeneratedPromptDisplay } from './components/GeneratedPromptDisplay';
import { Loader } from './components/Loader';
import { ImageUploader } from './components/ImageUploader';
import { PromptHistory } from './components/PromptHistory';
import { InspirationGallery } from './components/InspirationGallery';
import { generatePrompts, regenerateDialogue } from './services/geminiService';
import type { Character, HistoryEntry, InspirationPreset, PromptOptions, SceneSettings as SceneSettingsType } from './types';
import { ARABIC_DIALECTS, CAMERA_ANGLES, CAMERA_MOVEMENTS, FILMING_STYLES, LIGHTING_STYLES, INSPIRATION_PRESETS } from './constants';

const MAX_HISTORY_ITEMS = 20;

const App: React.FC = () => {
  const [idea, setIdea] = useState('');
  const [promptOptions, setPromptOptions] = useState<PromptOptions>({
    movement: CAMERA_MOVEMENTS[0].value,
    angle: CAMERA_ANGLES[0].value,
    lighting: LIGHTING_STYLES[0].value,
    filmingStyle: FILMING_STYLES[0].value,
    dialect: ARABIC_DIALECTS[0].value,
  });
  const [sceneSettings, setSceneSettings] = useState<SceneSettingsType>({
    timeOfDay: '',
    weather: '',
    location: '',
  });
  const [characters, setCharacters] = useState<Character[]>([]);
  const [image, setImage] = useState<{ data: string; mimeType: string } | null>(null);
  const [generatedPrompts, setGeneratedPrompts] = useState<HistoryEntry | null>(null);
  const [promptHistory, setPromptHistory] = useState<HistoryEntry[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isRegenerating, setIsRegenerating] = useState(false);
  const [error, setError] = useState<string | null>(null);
  
  useEffect(() => {
    try {
      const storedHistory = localStorage.getItem('promptHistory');
      if (storedHistory) {
        setPromptHistory(JSON.parse(storedHistory));
      }
    } catch (err) {
      console.error("Failed to load history from localStorage:", err);
    }
  }, []);

  useEffect(() => {
    if (generatedPrompts && !isLoading) {
      // If an item with this ID already exists in history, it's an update that's handled separately.
      // This logic now only adds brand new generations to history.
      if (promptHistory.some(item => item.id === generatedPrompts.id)) {
        return;
      }

      const updatedHistory = [generatedPrompts, ...promptHistory].slice(0, MAX_HISTORY_ITEMS);
      setPromptHistory(updatedHistory);
      
      try {
        localStorage.setItem('promptHistory', JSON.stringify(updatedHistory));
      } catch (err) {
        console.error("Failed to save history to localStorage:", err);
      }
    }
  }, [generatedPrompts, isLoading]);


  const handleGenerate = async () => {
    if (!idea.trim()) {
      setError('يرجى إدخال فكرة الفيديو أولاً.');
      return;
    }
    setIsLoading(true);
    setError(null);
    setGeneratedPrompts(null);
    try {
      const prompts = await generatePrompts(idea, promptOptions, sceneSettings, characters, image);
      setGeneratedPrompts({ ...prompts, id: new Date().toISOString() });
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An unknown error occurred.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleVeoPromptUpdate = (newVeoPrompt: string) => {
    if (!generatedPrompts) return;

    const updatedEntry = { ...generatedPrompts, veoPrompt: newVeoPrompt };

    // 1. Update the main display
    setGeneratedPrompts(updatedEntry);

    // 2. Find and update the corresponding entry in history
    const updatedHistory = promptHistory.map(item =>
        item.id === updatedEntry.id ? updatedEntry : item
    );
    setPromptHistory(updatedHistory);

    // 3. Save updated history to localStorage
    try {
        localStorage.setItem('promptHistory', JSON.stringify(updatedHistory));
    } catch (err) {
        console.error("Failed to save updated history to localStorage:", err);
    }
  };


  const handleRegenerateDialogue = async () => {
    if (!generatedPrompts) return;
    setIsRegenerating(true);
    setError(null);
    try {
      const newVeoPrompt = await regenerateDialogue(generatedPrompts.veoPrompt, promptOptions.dialect);
      // When dialogue is regenerated, it's an update, so we handle it through the update function
      handleVeoPromptUpdate(newVeoPrompt);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An unknown error occurred.');
    } finally {
      setIsRegenerating(false);
    }
  };
  
  const handleSelectFromHistory = (entry: HistoryEntry) => {
    setIsLoading(false);
    setError(null);
    setGeneratedPrompts(entry);
    window.scrollTo({ top: document.body.scrollHeight, behavior: 'smooth' });
  };

  const handleClearHistory = () => {
    setPromptHistory([]);
    try {
      localStorage.removeItem('promptHistory');
    } catch (err) {
      console.error("Failed to clear history from localStorage:", err);
    }
  };

  const handleSelectPreset = (preset: InspirationPreset) => {
    setIdea(preset.description);
    setCharacters(preset.characters.map(c => ({
        ...c,
        id: `${Date.now()}-${Math.random()}`
    })));
    
    // Smoothly scroll to the main form to show the populated fields
    const formElement = document.getElementById('main-form');
    if (formElement) {
        formElement.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };


  const isGenerateDisabled = isLoading || !idea.trim();

  return (
    <div className="bg-gray-900 min-h-screen text-gray-200 font-sans">
      <main className="max-w-4xl mx-auto p-4 sm:p-8">
        <Header />

        <div className="mt-8">
            <InspirationGallery presets={INSPIRATION_PRESETS} onSelect={handleSelectPreset} />
        </div>

        <div id="main-form" className="p-6 sm:p-8 bg-gray-800/50 border border-gray-700 rounded-2xl shadow-2xl space-y-8">
          
          <PromptInput value={idea} onChange={setIdea} />
          <CameraStyleSelector styles={promptOptions} onStylesChange={setPromptOptions} />
          <SceneSettings settings={sceneSettings} onSettingsChange={setSceneSettings} />
          <ImageUploader onImageChange={setImage} />
          <CharacterInput characters={characters} onCharactersChange={setCharacters} />

          <div className="pt-4 border-t border-gray-700/50">
            <button
              onClick={handleGenerate}
              disabled={isGenerateDisabled}
              className="w-full text-lg font-bold py-3 px-6 rounded-lg transition-all duration-300 ease-in-out bg-gradient-to-r from-teal-500 to-cyan-600 text-white shadow-lg hover:shadow-cyan-500/50 disabled:opacity-50 disabled:cursor-not-allowed disabled:shadow-none transform hover:scale-105 disabled:scale-100"
            >
              {isLoading ? 'جاري الإنشاء...' : '🚀 أنشئ النص السينمائي'}
            </button>
          </div>
        </div>

        {error && (
          <div className="mt-8 p-4 bg-red-900/40 border border-red-700 text-red-300 rounded-lg text-center">
            <p><strong>خطأ:</strong> {error}</p>
          </div>
        )}

        <div className="mt-10 space-y-10">
          {isLoading && <Loader />}
          
          {generatedPrompts && !isLoading && (
            <GeneratedPromptDisplay
              veoPrompt={generatedPrompts.veoPrompt}
              imagePrompt={generatedPrompts.imagePrompt}
              onRegenerateDialogue={handleRegenerateDialogue}
              isRegenerating={isRegenerating}
              onUpdateVeoPrompt={handleVeoPromptUpdate}
            />
          )}

          {promptHistory.length > 0 && (
            <PromptHistory
              history={promptHistory}
              onSelect={handleSelectFromHistory}
              onClear={handleClearHistory}
            />
          )}
        </div>
      </main>
      <footer className="text-center py-6 text-gray-500 text-sm">
        <p>Powered by Google Gemini API.</p>
      </footer>
    </div>
  );
};

export default App;
