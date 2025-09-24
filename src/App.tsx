import { useState, useRef, useEffect } from 'react';
import Header from './components/Header';
import HeroSection from './components/HeroSection';
import InputForm, { FormData } from './components/InputForm';
import OutputSection from './components/OutputSection';
import ChatHistory, { HistoryItem } from './components/ChatHistory';
import Footer from './components/Footer';

function App() {
  const [floorPlanImage, setFloorPlanImage] = useState<string | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isHistoryOpen, setIsHistoryOpen] = useState(false);
  const [history, setHistory] = useState<HistoryItem[]>([]);
  const mainSectionRef = useRef<HTMLElement>(null);

  // Load persisted state on mount
  useEffect(() => {
    try {
      const storedHistory = localStorage.getItem('afpg_history');
      if (storedHistory) {
        const parsed: HistoryItem[] = JSON.parse(storedHistory);
        if (Array.isArray(parsed)) setHistory(parsed);
      }
    } catch {}

    try {
      const lastImage = localStorage.getItem('afpg_last_image');
      if (lastImage) setFloorPlanImage(lastImage);
    } catch {}
  }, []);

  // Persist history when it changes
  useEffect(() => {
    try {
      localStorage.setItem('afpg_history', JSON.stringify(history));
    } catch {}
  }, [history]);

  // Persist last generated image
  useEffect(() => {
    try {
      if (floorPlanImage) {
        localStorage.setItem('afpg_last_image', floorPlanImage);
      }
    } catch {}
  }, [floorPlanImage]);

  // Mock floor plan images for demonstration
  const mockFloorPlans = [
    'https://images.pexels.com/photos/1279330/pexels-photo-1279330.jpeg?auto=compress&cs=tinysrgb&w=600',
    'https://images.pexels.com/photos/2724748/pexels-photo-2724748.jpeg?auto=compress&cs=tinysrgb&w=600',
    'https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg?auto=compress&cs=tinysrgb&w=600',
  ];

  const handleGenerate = async (formData: FormData) => {
    setIsGenerating(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 3000));
    
    const randomFloorPlan = mockFloorPlans[Math.floor(Math.random() * mockFloorPlans.length)];
    setFloorPlanImage(randomFloorPlan);
    
    // Add to history
    const perFloorSummary = formData.perFloor
      .map((f, idx) => {
        if (formData.groundFloorParking && idx === 0) return 'GF: Parking';
        return `${idx === 0 ? 'GF' : `F${idx}`} B${f.bedrooms}/Ba${f.bathrooms}/K${f.kitchens}/L${f.livingRooms}`;
      })
      .join(', ');

    const newHistoryItem: HistoryItem = {
      id: Date.now().toString(),
      timestamp: new Date().toLocaleString(),
      summary: `${formData.length}x${formData.width}m, floors:${formData.floors}${formData.groundFloorParking ? ' (GF parking)' : ''}, ${formData.stylePreference}. ${perFloorSummary}`,
      thumbnail: randomFloorPlan
    };
    
    setHistory(prev => [newHistoryItem, ...prev].slice(0, 10)); // Keep only last 10 items
    setIsGenerating(false);
  };

  const handleRegenerate = () => {
    if (floorPlanImage) {
      setIsGenerating(true);
      setTimeout(() => {
        const randomFloorPlan = mockFloorPlans[Math.floor(Math.random() * mockFloorPlans.length)];
        setFloorPlanImage(randomFloorPlan);
        setIsGenerating(false);
      }, 2000);
    }
  };

  const handleDownload = () => {
    if (floorPlanImage) {
      const link = document.createElement('a');
      link.href = floorPlanImage;
      link.download = 'floor-plan.jpg';
      link.click();
    }
  };

  const handleStartDesigning = () => {
    mainSectionRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleSelectHistoryItem = (item: HistoryItem) => {
    setFloorPlanImage(item.thumbnail);
    setIsHistoryOpen(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-100 via-purple-100 to-pink-100">
      <Header 
        onToggleSidebar={() => setIsSidebarOpen(!isSidebarOpen)} 
        onToggleHistory={() => setIsHistoryOpen(!isHistoryOpen)}
      />
      <HeroSection onStartDesigning={handleStartDesigning} />
      
      <main ref={mainSectionRef} className="max-w-7xl mx-auto px-2 sm:px-4 lg:px-8 py-10 sm:py-12 lg:py-16">
        {(!isGenerating && !floorPlanImage) ? (
          <div className="max-w-5xl mx-auto">
            <InputForm onGenerate={handleGenerate} isGenerating={isGenerating} />
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Input Form - Left Side */}
            <div>
              <InputForm onGenerate={handleGenerate} isGenerating={isGenerating} />
            </div>
            
            {/* Output Section - Right Side */}
            <div>
              <OutputSection
                floorPlanImage={floorPlanImage}
                isGenerating={isGenerating}
                onRegenerate={handleRegenerate}
                onDownload={handleDownload}
              />
            </div>
          </div>
        )}
      </main>
      {/* Chat History Sidebar */}
      <ChatHistory
        isOpen={isHistoryOpen}
        onClose={() => setIsHistoryOpen(false)}
        history={history}
        onSelectItem={handleSelectHistoryItem}
      />
      
      <Footer />
    </div>
  );
}

export default App;