'use client';

import React, { useState, useRef, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { ArrowLeft, Sparkles, ChevronDown, Check, X, Trash2, Search, DollarSign } from 'lucide-react';

type OnboardingStage = 'interests' | 'relations' | 'relationForm' | 'otherStep1' | 'otherStep2' | 'buyerTypes' | 'budget' | 'complete';

interface SavedRelation {
  id: string;
  relationType: string;
  gender?: 'male' | 'female';
  customRelationName?: string;
  name: string;
  occasions: { [key: string]: string }; // occasionName -> date (e.g. "Birthday" -> "11/05/2025")
  interests: string[]; // parsed from comma-separated string
}

const INTERESTS = [
  { id: 'fashion', label: 'Fashion', icon: '👚' },
  { id: 'beauty', label: 'Beauty & Self-care', icon: '💄' },
  { id: 'home', label: 'Home Decor', icon: '🏡' },
  { id: 'wellness', label: 'Wellness', icon: '🍀' },
  { id: 'islamic', label: 'Islamic Gifts', icon: '🕌' },
  { id: 'books', label: 'Books', icon: '📚' },
  { id: 'handmade', label: 'Handmade / Art', icon: '🎨' },
  { id: 'food', label: 'Food & Dining', icon: '🍽️' },
  { id: 'kids', label: 'Kids / Toys', icon: '🧸' },
  { id: 'sweets', label: 'Sweets', icon: '🍫' },
  { id: 'jewellery', label: 'Jewellery', icon: '💍' },
  { id: 'gadget', label: 'Gadget', icon: '🎮' },
];

const RELATION_TYPES = [
  { id: 'Mom', label: 'Mom', icon: '🧑‍🦰', gender: 'female' },
  { id: 'Dad', label: 'Dad', icon: '🧔', gender: 'male' },
  { id: 'Partner', label: 'Partner', icon: '🧑‍🤝‍🧑', gender: 'unisex' },
  { id: 'Brother', label: 'Brother', icon: '👦', gender: 'male' },
  { id: 'Boss', label: 'Boss', icon: '👨‍💼', gender: 'unisex' },
  { id: 'Sister', label: 'Sister', icon: '👩‍🦰', gender: 'female' },
  { id: 'Friend', label: 'Friend', icon: '👱', gender: 'unisex' },
  { id: 'Other', label: 'Other', icon: '➕', gender: 'unisex' },
];

const OCCASIONS_LIST = [
  'Birthday',
  'Graduation',
  'Wedding',
  'Engagement',
  'Anniversary',
  'New Baby / Baby Shower',
  'Housewarming',
  'Promotion / New Job',
  'Other',
];

const BUYER_TYPES = [
  { id: 'Family', label: 'Family', icon: '👨‍👩‍👧‍👦' },
  { id: 'Friends', label: 'Friends', icon: '🧑‍🤝‍🧑' },
  { id: 'Partner', label: 'Partner', icon: '🧑‍🤝‍🧑' },
  { id: 'Kids', label: 'Kids', icon: '👶' },
  { id: 'Colleagues', label: 'Colleagues', icon: '💼' },
  { id: 'Others', label: 'Others', icon: '👤' },
];

const BUDGET_RANGES = [
  { id: '5-20', label: 'JOD 5 - 20', icon: '🎁' },
  { id: '20-50', label: 'JOD 20 - 50', icon: '💝' },
  { id: '50-100', label: 'JOD 50 - 100', icon: '💎' },
  { id: '100-200', label: 'JOD 100 - 200', icon: '👑' },
  { id: '200+', label: 'JOD 200+', icon: '💰' },
];

export default function OnboardingPage() {
  const router = useRouter();
  const [stage, setStage] = useState<OnboardingStage>('interests');
  const [selectedInterests, setSelectedInterests] = useState<string[]>([]);
  const [savedRelations, setSavedRelations] = useState<SavedRelation[]>([]);
  
  // Active standard/custom relation forms
  const [activeRelationType, setActiveRelationType] = useState<string>('');
  const [relationName, setRelationName] = useState('');
  const [relationOccasions, setRelationOccasions] = useState<{ [key: string]: string }>({}); // occasionName -> date
  const [relationInterestText, setRelationInterestText] = useState('');
  const [isOccasionDropdownOpen, setIsOccasionDropdownOpen] = useState(false);
  const [occasionSearchTerm, setOccasionSearchTerm] = useState('');

  // Editing state for saved relation cards (Image 1)
  const [editingRelationId, setEditingRelationId] = useState<string | null>(null);

  // "Other" specific wizard states
  const [otherRelationName, setOtherRelationName] = useState(''); // e.g. "Cousin"
  const [otherGender, setOtherGender] = useState<'male' | 'female' | undefined>(undefined);

  // Buyer Types states (Image 2 & 3)
  const [selectedBuyers, setSelectedBuyers] = useState<string[]>([]);

  // Budget states (Image 4 & 5)
  const [selectedBudget, setSelectedBudget] = useState<string>('');

  const occasionDropdownRef = useRef<HTMLDivElement>(null);

  // Close dropdown on click outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (occasionDropdownRef.current && !occasionDropdownRef.current.contains(event.target as Node)) {
        setIsOccasionDropdownOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const toggleInterest = (id: string) => {
    if (selectedInterests.includes(id)) {
      setSelectedInterests(selectedInterests.filter(i => i !== id));
    } else {
      setSelectedInterests([...selectedInterests, id]);
    }
  };

  const handleInterestNext = () => {
    if (selectedInterests.length > 0) {
      setStage('relations');
    }
  };

  const handleRelationClick = (typeId: string) => {
    if (savedRelations.length >= 3) return;

    if (typeId === 'Other') {
      setEditingRelationId(null);
      setOtherRelationName('');
      setOtherGender(undefined);
      setStage('otherStep1');
    } else {
      setEditingRelationId(null);
      setActiveRelationType(typeId);
      setRelationName('');
      setRelationOccasions({});
      setRelationInterestText('');
      setStage('relationForm');
    }
  };

  // Click on a saved card to edit it (Image 1)
  const handleEditRelation = (rel: SavedRelation) => {
    setEditingRelationId(rel.id);
    setActiveRelationType(rel.relationType);
    setRelationName(rel.name);
    setRelationOccasions(rel.occasions);
    setRelationInterestText(rel.interests.join(', '));
    if (rel.relationType === 'Other') {
      setOtherRelationName(rel.customRelationName || 'Other');
      setOtherGender(rel.gender);
      setStage('otherStep2');
    } else {
      setStage('relationForm');
    }
  };

  // Other relation Step 1 Submit
  const handleOtherStep1Submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (otherRelationName.trim() && otherGender) {
      setActiveRelationType('Other');
      setRelationName('');
      setRelationOccasions({});
      setRelationInterestText('');
      setStage('otherStep2');
    }
  };

  // Occasion selection checkboxes toggler
  const toggleOccasionSelection = (occasion: string) => {
    const updated = { ...relationOccasions };
    if (updated[occasion] !== undefined) {
      delete updated[occasion];
    } else {
      updated[occasion] = '11/05/2025';
    }
    setRelationOccasions(updated);
  };

  const handleOccasionDateChange = (occasion: string, date: string) => {
    setRelationOccasions({
      ...relationOccasions,
      [occasion]: date
    });
  };

  // Save active relation details (add or edit update)
  const saveActiveRelation = (e: React.FormEvent) => {
    e.preventDefault();
    const occasionKeys = Object.keys(relationOccasions);
    if (relationName.trim() && occasionKeys.length > 0 && relationInterestText.trim()) {
      const parsedInterests = relationInterestText
        .split(',')
        .map(i => i.trim())
        .filter(i => i.length > 0);

      if (editingRelationId) {
        // Edit Mode: Update existing
        setSavedRelations(savedRelations.map(r => r.id === editingRelationId ? {
          ...r,
          name: relationName,
          occasions: relationOccasions,
          interests: parsedInterests
        } : r));
      } else {
        // Add Mode: Insert new
        const newRelation: SavedRelation = {
          id: Math.random().toString(36).substring(2, 9),
          relationType: activeRelationType,
          gender: activeRelationType === 'Other' ? otherGender : (RELATION_TYPES.find(r => r.id === activeRelationType)?.gender as 'male' | 'female'),
          customRelationName: activeRelationType === 'Other' ? otherRelationName : undefined,
          name: relationName,
          occasions: relationOccasions,
          interests: parsedInterests
        };
        setSavedRelations([...savedRelations, newRelation]);
      }
      
      setEditingRelationId(null);
      setStage('relations');
    }
  };

  // Delete saved relation from bottom checklist or form (Image 1)
  const deleteSavedRelation = (id: string) => {
    setSavedRelations(savedRelations.filter(r => r.id !== id));
    setEditingRelationId(null);
    setStage('relations');
  };

  // Buyer Types toggles
  const toggleBuyerType = (id: string) => {
    if (selectedBuyers.includes(id)) {
      setSelectedBuyers(selectedBuyers.filter(b => b !== id));
    } else {
      setSelectedBuyers([...selectedBuyers, id]);
    }
  };

  const handleBuyerNext = () => {
    if (selectedBuyers.length > 0) {
      setStage('budget');
    }
  };

  const handleCompleteSetup = () => {
    if (selectedBudget) {
      setStage('complete');
    }
  };

  // Filter occasions by search term
  const filteredOccasions = OCCASIONS_LIST.filter(o => 
    o.toLowerCase().includes(occasionSearchTerm.toLowerCase())
  );

  return (
    <div className="min-h-screen flex font-sans bg-white relative">
      
      {/* LEFT PANEL: Flow stage container */}
      <div className="w-full lg:w-1/2 flex flex-col justify-between p-6 sm:p-12 relative min-h-screen">
        
        {/* Top Logo and Action header */}
        <div className="flex items-center justify-between w-full">
          <Link href="/" className="flex items-center">
            <img src="/brand-logo.png" alt="Hadiya Logo" className="h-6 object-contain" />
          </Link>
          
          <button 
            onClick={() => {
              if (stage === 'interests') setStage('relations');
              else if (stage === 'relations') setStage('buyerTypes');
              else if (stage === 'buyerTypes') setStage('budget');
              else if (stage === 'budget') handleCompleteSetup();
              else if (stage === 'relationForm' || stage === 'otherStep1' || stage === 'otherStep2') setStage('relations');
            }}
            className="text-sm font-bold text-zinc-950 hover:text-red-500 transition"
          >
            Skip
          </button>
        </div>

        {/* Progress Bar Container */}
        <div className="w-full max-w-[440px] mx-auto mt-6">
          <div className="h-1.5 w-full bg-zinc-100 rounded-full overflow-hidden">
            <div 
              className="h-full bg-[#3d2639] transition-all duration-500 rounded-full"
              style={{
                width: stage === 'interests' ? '25%' 
                       : stage === 'relations' || stage === 'relationForm' || stage === 'otherStep1' || stage === 'otherStep2' ? '50%' 
                       : stage === 'buyerTypes' ? '75%' 
                       : stage === 'budget' ? '95%' : '100%'
              }}
            />
          </div>
        </div>

        {/* Main Content Area */}
        <div className="flex-grow flex items-center justify-center my-6">
          
          {/* STAGE 1: Interests Grid */}
          {stage === 'interests' && (
            <div className="w-full max-w-[460px] bg-white rounded-3xl border border-zinc-100 p-6 sm:p-8 shadow-sm font-sans">
              <button
                onClick={() => router.push('/')}
                className="inline-flex items-center gap-1.5 text-zinc-400 hover:text-zinc-800 transition mb-6"
              >
                <ArrowLeft className="h-4 w-4" />
              </button>

              <h1 className="text-2xl font-black text-zinc-900 tracking-tight leading-none mb-2 text-left">
                What are you interested in?
              </h1>
              <p className="text-xs font-semibold text-zinc-400 mb-6 text-left">
                Select a few to personalise your gift suggestions ❤️
              </p>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 max-h-[280px] overflow-y-auto pr-1 scrollbar-thin">
                {INTERESTS.map((item) => {
                  const isSelected = selectedInterests.includes(item.id);
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => toggleInterest(item.id)}
                      className={`flex items-center gap-2 px-3.5 py-2.5 rounded-full border text-xs font-bold transition-all text-left ${
                        isSelected
                          ? 'bg-[#e95e53] border-[#e95e53] text-white shadow-sm'
                          : 'border-zinc-200 text-zinc-700 bg-white hover:bg-zinc-50'
                      }`}
                    >
                      <span className="text-sm">{item.icon}</span>
                      <span className="truncate">{item.label}</span>
                    </button>
                  );
                })}
              </div>

              <button
                onClick={handleInterestNext}
                disabled={selectedInterests.length === 0}
                className={`w-full rounded-full py-4 text-sm font-extrabold uppercase tracking-widest transition shadow-sm mt-8 ${
                  selectedInterests.length === 0
                    ? 'bg-zinc-100 text-zinc-400 cursor-not-allowed'
                    : 'bg-zinc-950 text-white hover:bg-zinc-800 active:scale-[0.99]'
                }`}
              >
                Next
              </button>
            </div>
          )}

          {/* STAGE 2: Add Relations Grid & Checklist */}
          {stage === 'relations' && (
            <div className="w-full max-w-[460px] bg-white rounded-3xl border border-zinc-100 p-6 sm:p-8 shadow-sm font-sans">
              <button
                onClick={() => setStage('interests')}
                className="inline-flex items-center gap-1.5 text-zinc-400 hover:text-zinc-800 transition mb-6"
              >
                <ArrowLeft className="h-4 w-4" />
              </button>

              <h1 className="text-2xl font-black text-zinc-900 tracking-tight leading-none mb-2 text-left">
                Add the people you care about
              </h1>
              <p className="text-xs font-semibold text-zinc-400 mb-6 text-left">
                Let's get to know your favourite person ❤️
              </p>

              {/* Relations Grid */}
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 max-h-[220px] overflow-y-auto pr-1 scrollbar-thin">
                {RELATION_TYPES.map((type) => {
                  const isSaved = savedRelations.some(r => r.relationType === type.id);
                  const isMaxReached = savedRelations.length >= 3 && !isSaved;
                  return (
                    <button
                      key={type.id}
                      type="button"
                      disabled={isMaxReached}
                      onClick={() => handleRelationClick(type.id)}
                      className={`flex items-center justify-between px-4 py-2.5 rounded-full border text-xs font-bold transition text-left ${
                        isSaved
                          ? 'bg-red-50/60 border-red-200 text-red-600 shadow-sm'
                          : isMaxReached
                          ? 'border-zinc-100 text-zinc-300 bg-zinc-50/40 cursor-not-allowed'
                          : 'border-zinc-200 text-zinc-700 bg-white hover:bg-zinc-50'
                      }`}
                    >
                      <span className="flex items-center gap-2">
                        <span className="text-sm">{type.icon}</span>
                        <span>{type.label}</span>
                      </span>
                      {isSaved && (
                        <Check className="h-3 w-3 text-red-500 stroke-[3]" />
                      )}
                    </button>
                  );
                })}
              </div>

              {/* Horizontal scroll cards */}
              {savedRelations.length > 0 && (
                <div className="mt-6 border-t border-zinc-100 pt-6 text-left">
                  <h3 className="text-xs font-black uppercase tracking-wider text-zinc-800 mb-3">
                    Added:
                  </h3>
                  <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-thin">
                    {savedRelations.map((rel) => {
                      const firstOccasion = Object.keys(rel.occasions)[0] || 'Birthday';
                      const formattedDate = rel.occasions[firstOccasion] || '11/05/2025';
                      
                      const relationIcon = RELATION_TYPES.find(r => r.id === rel.relationType)?.icon || '👤';

                      return (
                        <div 
                          key={rel.id} 
                          onClick={() => handleEditRelation(rel)}
                          className="flex-shrink-0 w-[240px] bg-zinc-50 border border-zinc-150 rounded-2xl p-4 flex items-start justify-between gap-3 shadow-xs relative cursor-pointer hover:bg-zinc-100 transition"
                        >
                          <div className="flex items-center gap-3">
                            <div className="h-10 w-10 rounded-full bg-red-100 flex items-center justify-center text-lg border border-red-200">
                              {relationIcon === '➕' ? '👤' : relationIcon}
                            </div>
                            
                            <div className="space-y-1">
                              <p className="text-xs font-extrabold text-zinc-900 truncate max-w-[120px]">
                                {rel.name} <span className="text-[10px] text-zinc-400 font-bold font-sans">({rel.customRelationName || rel.relationType})</span>
                              </p>
                              <p className="text-[10px] font-bold text-zinc-500">
                                {firstOccasion} · {formattedDate.split('/')[0]}/{formattedDate.split('/')[1]}
                              </p>
                              
                              <div className="flex flex-wrap gap-1.5 mt-1.5">
                                {rel.interests.slice(0, 2).map((interest, idx) => (
                                  <span key={idx} className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-white border border-zinc-200 text-[9px] font-bold text-zinc-600">
                                    {INTERESTS.find(i => i.id === interest.toLowerCase())?.icon || '🎁'} {interest}
                                  </span>
                                ))}
                              </div>
                            </div>
                          </div>

                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              deleteSavedRelation(rel.id);
                            }}
                            className="text-zinc-400 hover:text-red-500 p-1 rounded-full hover:bg-zinc-200/50 transition self-start"
                          >
                            <X className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      );
                    })}
                  </div>

                  <p className="text-[10px] font-bold text-zinc-500 mt-3 flex items-center gap-1">
                    ♦ You can only add maximum of 3 relation
                  </p>
                </div>
              )}

              <button
                onClick={() => setStage('buyerTypes')}
                disabled={savedRelations.length === 0}
                className={`w-full rounded-full py-4 text-sm font-extrabold uppercase tracking-widest transition shadow-sm mt-8 ${
                  savedRelations.length === 0
                    ? 'bg-zinc-100 text-zinc-400 cursor-not-allowed'
                    : 'bg-zinc-950 text-white hover:bg-zinc-800 active:scale-[0.99]'
                }`}
              >
                Next
              </button>
            </div>
          )}

          {/* STAGE 2.5: Add/Edit Relation Detail Form (Image 1 & 6) */}
          {stage === 'relationForm' && (
            <div className="w-full max-w-[460px] bg-white rounded-3xl border border-zinc-100 p-6 sm:p-8 shadow-sm font-sans">
              <button
                onClick={() => setStage('relations')}
                className="inline-flex items-center gap-1.5 text-zinc-400 hover:text-zinc-800 transition mb-4"
              >
                <ArrowLeft className="h-4 w-4" />
              </button>

              <h1 className="text-2xl font-black text-zinc-900 tracking-tight leading-none mb-1 text-left">
                {editingRelationId ? 'Edit' : 'Add'} {activeRelationType}
              </h1>
              <p className="text-xs font-semibold text-zinc-400 mb-6 text-left">
                Fill in the basic details about your {activeRelationType.toLowerCase()}.
              </p>

              <form onSubmit={saveActiveRelation} className="space-y-4">
                {/* Name */}
                <div className="space-y-1.5 text-left">
                  <label className="block text-xs font-bold text-zinc-700 uppercase tracking-wider">
                    Name
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Please enter name"
                    value={relationName}
                    onChange={(e) => setRelationName(e.target.value)}
                    className="w-full rounded-full border border-zinc-200 px-5 py-3 text-sm font-medium placeholder-zinc-400 focus:outline-none focus:border-zinc-400 transition"
                  />
                </div>

                {/* Custom Occasion Select Dropdown */}
                <div className="space-y-1.5 text-left relative" ref={occasionDropdownRef}>
                  <label className="block text-xs font-bold text-zinc-700 uppercase tracking-wider">
                    Occasion
                  </label>
                  <button
                    type="button"
                    onClick={() => setIsOccasionDropdownOpen(!isOccasionDropdownOpen)}
                    className="w-full flex items-center justify-between rounded-2xl border border-zinc-200 px-5 py-3.5 text-sm font-semibold transition bg-white text-left min-h-[50px] overflow-hidden"
                  >
                    <div className="flex flex-wrap gap-1.5 max-w-[90%]">
                      {Object.keys(relationOccasions).length === 0 ? (
                        <span className="text-zinc-400">Please select occasion</span>
                      ) : (
                        Object.keys(relationOccasions).map(occ => (
                          <span
                            key={occ}
                            className="inline-flex items-center gap-1 bg-zinc-100 text-zinc-800 text-[10px] font-bold px-2 py-0.5 rounded-full"
                          >
                            {occ}
                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                toggleOccasionSelection(occ);
                              }}
                              className="hover:text-red-500 rounded-full"
                            >
                              <X className="h-3 w-3" />
                            </button>
                          </span>
                        ))
                      )}
                    </div>
                    <ChevronDown className="h-4 w-4 text-zinc-400" />
                  </button>

                  {/* Filterable Occasion checkboxes overlay */}
                  {isOccasionDropdownOpen && (
                    <div className="absolute left-0 right-0 top-full mt-1 bg-white rounded-2xl border border-zinc-100 shadow-xl p-3 z-40 max-h-[220px] overflow-y-auto scrollbar-thin space-y-2">
                      <div className="relative">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-zinc-400" />
                        <input
                          type="text"
                          placeholder="Search"
                          value={occasionSearchTerm}
                          onChange={(e) => setOccasionSearchTerm(e.target.value)}
                          className="w-full pl-9 pr-4 py-2 text-xs font-semibold bg-zinc-50 border border-zinc-100 rounded-full focus:outline-none focus:bg-white focus:border-zinc-300 transition"
                        />
                      </div>
                      
                      <div className="space-y-0.5 max-h-[140px] overflow-y-auto scrollbar-thin">
                        {filteredOccasions.map((occ) => {
                          const isChecked = relationOccasions[occ] !== undefined;
                          return (
                            <button
                              key={occ}
                              type="button"
                              onClick={() => toggleOccasionSelection(occ)}
                              className="w-full flex items-center justify-between px-3 py-2 text-xs font-bold text-zinc-700 rounded-xl hover:bg-zinc-50 transition text-left"
                            >
                              <span>{occ}</span>
                              <input
                                type="checkbox"
                                checked={isChecked}
                                readOnly
                                className="h-3.5 w-3.5 rounded border-zinc-300 text-red-500 focus:ring-red-500 cursor-pointer"
                              />
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  )}
                </div>

                {/* Render Date row for each selected occasion */}
                {Object.keys(relationOccasions).length > 0 && (
                  <div className="space-y-2.5 pt-2">
                    {Object.entries(relationOccasions).map(([occ, date]) => (
                      <div key={occ} className="flex items-center gap-2">
                        <div className="w-[100px] flex-shrink-0 bg-zinc-50 border border-zinc-200 rounded-full px-4 py-3 text-[10px] font-black text-zinc-700 uppercase tracking-wider text-center">
                          {occ}
                        </div>
                        <div className="flex-grow relative">
                          <input
                            type="text"
                            placeholder="DD/MM/YYYY"
                            value={date}
                            onChange={(e) => handleOccasionDateChange(occ, e.target.value)}
                            className="w-full rounded-full border border-zinc-200 px-5 py-3 text-xs font-bold text-zinc-700 focus:outline-none focus:border-zinc-400 transition"
                          />
                          <span className="absolute right-4 top-1/2 -translate-y-1/2 text-zinc-400">
                            📅
                          </span>
                        </div>
                        <button
                          type="button"
                          onClick={() => toggleOccasionSelection(occ)}
                          className="p-3 bg-zinc-100 hover:bg-red-50 text-zinc-400 hover:text-red-500 rounded-full border border-zinc-200 transition"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    ))}
                  </div>
                )}

                {/* Interest input */}
                <div className="space-y-1.5 text-left">
                  <label className="block text-xs font-bold text-zinc-700 uppercase tracking-wider">
                    Interest
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Please enter interest (comma-separated for tags)"
                    value={relationInterestText}
                    onChange={(e) => setRelationInterestText(e.target.value)}
                    className="w-full rounded-full border border-zinc-200 px-5 py-3 text-sm font-medium placeholder-zinc-400 focus:outline-none focus:border-zinc-400 transition"
                  />
                </div>

                {/* Actions (with Delete button in Edit mode - Image 1) */}
                <div className="flex items-center justify-between pt-4">
                  <div>
                    {editingRelationId && (
                      <button
                        type="button"
                        onClick={() => deleteSavedRelation(editingRelationId)}
                        className="text-xs font-bold text-red-500 hover:underline uppercase tracking-wide px-2 py-2"
                      >
                        Delete
                      </button>
                    )}
                  </div>
                  
                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={() => setStage('relations')}
                      className="px-6 py-2.5 rounded-full text-xs font-bold bg-zinc-50 border border-zinc-200 text-zinc-700 hover:bg-zinc-100 transition"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      disabled={!relationName.trim() || Object.keys(relationOccasions).length === 0 || !relationInterestText.trim()}
                      className={`px-6 py-2.5 rounded-full text-xs font-bold transition ${
                        !relationName.trim() || Object.keys(relationOccasions).length === 0 || !relationInterestText.trim()
                          ? 'bg-zinc-100 text-zinc-400 cursor-not-allowed border border-transparent'
                          : 'bg-zinc-950 text-white hover:bg-zinc-800 active:scale-[0.98]'
                      }`}
                    >
                      Save
                    </button>
                  </div>
                </div>
              </form>
            </div>
          )}

          {/* STAGE 2.6: Custom Other Step 1 (Image 3 & 8) */}
          {stage === 'otherStep1' && (
            <div className="w-full max-w-[460px] bg-white rounded-3xl border border-zinc-100 p-6 sm:p-8 shadow-sm font-sans relative">
              <button 
                onClick={() => setStage('relations')}
                className="absolute right-6 top-6 text-zinc-400 hover:text-zinc-700 p-1 hover:bg-zinc-100 rounded-full border border-zinc-100 transition"
              >
                <X className="h-4 w-4" />
              </button>

              <h1 className="text-2xl font-black text-zinc-900 tracking-tight leading-none mb-6 text-left">
                Other
              </h1>

              <form onSubmit={handleOtherStep1Submit} className="space-y-5 text-left">
                <div className="space-y-1.5">
                  <label className="block text-xs font-bold text-zinc-700 uppercase tracking-wider">
                    Please enter relationship
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Enter relation (e.g. Cousin, Aunt)"
                    value={otherRelationName}
                    onChange={(e) => setOtherRelationName(e.target.value)}
                    className="w-full rounded-full border border-zinc-200 px-5 py-3.5 text-sm font-medium focus:outline-none focus:border-zinc-400 transition"
                  />
                </div>

                <div className="space-y-2">
                  <label className="block text-xs font-bold text-zinc-700 uppercase tracking-wider">
                    Select Gender
                  </label>
                  <div className="flex gap-6">
                    <label className="flex items-center gap-2 text-sm font-bold text-zinc-700 cursor-pointer select-none">
                      <input
                        type="radio"
                        name="otherGender"
                        value="male"
                        checked={otherGender === 'male'}
                        onChange={() => setOtherGender('male')}
                        className="h-4.5 w-4.5 text-red-500 border-zinc-300 focus:ring-red-500"
                      />
                      Male
                    </label>
                    <label className="flex items-center gap-2 text-sm font-bold text-zinc-700 cursor-pointer select-none">
                      <input
                        type="radio"
                        name="otherGender"
                        value="female"
                        checked={otherGender === 'female'}
                        onChange={() => setOtherGender('female')}
                        className="h-4.5 w-4.5 text-red-500 border-zinc-300 focus:ring-red-500"
                      />
                      Female
                    </label>
                  </div>
                </div>

                <div className="flex justify-end gap-2 pt-4">
                  <button
                    type="button"
                    onClick={() => setStage('relations')}
                    className="px-6 py-2.5 rounded-full text-xs font-bold bg-zinc-50 border border-zinc-200 text-zinc-700 hover:bg-zinc-100 transition"
                  >
                    Back
                  </button>
                  <button
                    type="submit"
                    disabled={!otherRelationName.trim() || !otherGender}
                    className={`px-6 py-2.5 rounded-full text-xs font-bold transition ${
                      !otherRelationName.trim() || !otherGender
                        ? 'bg-zinc-100 text-zinc-400 cursor-not-allowed border border-transparent'
                        : 'bg-zinc-950 text-white hover:bg-zinc-800 active:scale-[0.98]'
                    }`}
                  >
                    Next
                  </button>
                </div>
              </form>
            </div>
          )}

          {/* STAGE 2.7: Custom Other Step 2 Form */}
          {stage === 'otherStep2' && (
            <div className="w-full max-w-[460px] bg-white rounded-3xl border border-zinc-100 p-6 sm:p-8 shadow-sm font-sans relative">
              <button 
                onClick={() => setStage('relations')}
                className="absolute right-6 top-6 text-zinc-400 hover:text-zinc-700 p-1 hover:bg-zinc-100 rounded-full border border-zinc-100 transition"
              >
                <X className="h-4 w-4" />
              </button>

              <h1 className="text-2xl font-black text-zinc-900 tracking-tight leading-none mb-1 text-left">
                Other
              </h1>
              <p className="text-xs font-semibold text-zinc-400 mb-6 text-left">
                Fill in the basic details about your {otherRelationName.toLowerCase()}.
              </p>

              <form onSubmit={saveActiveRelation} className="space-y-4">
                {/* Name */}
                <div className="space-y-1.5 text-left">
                  <label className="block text-xs font-bold text-zinc-700 uppercase tracking-wider">
                    Name
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Please enter name"
                    value={relationName}
                    onChange={(e) => setRelationName(e.target.value)}
                    className="w-full rounded-full border border-zinc-200 px-5 py-3 text-sm font-medium placeholder-zinc-400 focus:outline-none focus:border-zinc-400 transition"
                  />
                </div>

                {/* Custom Occasion Select Dropdown */}
                <div className="space-y-1.5 text-left relative" ref={occasionDropdownRef}>
                  <label className="block text-xs font-bold text-zinc-700 uppercase tracking-wider">
                    Occasion
                  </label>
                  <button
                    type="button"
                    onClick={() => setIsOccasionDropdownOpen(!isOccasionDropdownOpen)}
                    className="w-full flex items-center justify-between rounded-2xl border border-zinc-200 px-5 py-3.5 text-sm font-semibold transition bg-white text-left min-h-[50px] overflow-hidden"
                  >
                    <div className="flex flex-wrap gap-1.5 max-w-[90%]">
                      {Object.keys(relationOccasions).length === 0 ? (
                        <span className="text-zinc-400">Please select occasion</span>
                      ) : (
                        Object.keys(relationOccasions).map(occ => (
                          <span
                            key={occ}
                            className="inline-flex items-center gap-1 bg-zinc-100 text-zinc-800 text-[10px] font-bold px-2 py-0.5 rounded-full"
                          >
                            {occ}
                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                toggleOccasionSelection(occ);
                              }}
                              className="hover:text-red-500 rounded-full"
                            >
                              <X className="h-3 w-3" />
                            </button>
                          </span>
                        ))
                      )}
                    </div>
                    <ChevronDown className="h-4 w-4 text-zinc-400" />
                  </button>

                  {/* Filterable Occasion checkboxes overlay */}
                  {isOccasionDropdownOpen && (
                    <div className="absolute left-0 right-0 top-full mt-1 bg-white rounded-2xl border border-zinc-100 shadow-xl p-3 z-40 max-h-[220px] overflow-y-auto scrollbar-thin space-y-2">
                      <div className="relative">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-zinc-400" />
                        <input
                          type="text"
                          placeholder="Search"
                          value={occasionSearchTerm}
                          onChange={(e) => setOccasionSearchTerm(e.target.value)}
                          className="w-full pl-9 pr-4 py-2 text-xs font-semibold bg-zinc-50 border border-zinc-100 rounded-full focus:outline-none focus:bg-white focus:border-zinc-300 transition"
                        />
                      </div>
                      
                      <div className="space-y-0.5 max-h-[140px] overflow-y-auto scrollbar-thin">
                        {filteredOccasions.map((occ) => {
                          const isChecked = relationOccasions[occ] !== undefined;
                          return (
                            <button
                              key={occ}
                              type="button"
                              onClick={() => toggleOccasionSelection(occ)}
                              className="w-full flex items-center justify-between px-3 py-2 text-xs font-bold text-zinc-700 rounded-xl hover:bg-zinc-50 transition text-left"
                            >
                              <span>{occ}</span>
                              <input
                                type="checkbox"
                                checked={isChecked}
                                readOnly
                                className="h-3.5 w-3.5 rounded border-zinc-300 text-red-500 focus:ring-red-500 cursor-pointer"
                              />
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  )}
                </div>

                {/* Render Date row for each selected occasion */}
                {Object.keys(relationOccasions).length > 0 && (
                  <div className="space-y-2.5 pt-2">
                    {Object.entries(relationOccasions).map(([occ, date]) => (
                      <div key={occ} className="flex items-center gap-2">
                        <div className="w-[100px] flex-shrink-0 bg-zinc-50 border border-zinc-200 rounded-full px-4 py-3 text-[10px] font-black text-zinc-700 uppercase tracking-wider text-center">
                          {occ}
                        </div>
                        <div className="flex-grow relative">
                          <input
                            type="text"
                            placeholder="DD/MM/YYYY"
                            value={date}
                            onChange={(e) => handleOccasionDateChange(occ, e.target.value)}
                            className="w-full rounded-full border border-zinc-200 px-5 py-3 text-xs font-bold text-zinc-700 focus:outline-none focus:border-zinc-400 transition"
                          />
                          <span className="absolute right-4 top-1/2 -translate-y-1/2 text-zinc-400">
                            📅
                          </span>
                        </div>
                        <button
                          type="button"
                          onClick={() => toggleOccasionSelection(occ)}
                          className="p-3 bg-zinc-100 hover:bg-red-50 text-zinc-400 hover:text-red-500 rounded-full border border-zinc-200 transition"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    ))}
                  </div>
                )}

                {/* Interest input */}
                <div className="space-y-1.5 text-left">
                  <label className="block text-xs font-bold text-zinc-700 uppercase tracking-wider">
                    Interest
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Please enter interest (comma-separated for tags)"
                    value={relationInterestText}
                    onChange={(e) => setRelationInterestText(e.target.value)}
                    className="w-full rounded-full border border-zinc-200 px-5 py-3 text-sm font-medium placeholder-zinc-400 focus:outline-none focus:border-zinc-400 transition"
                  />
                </div>

                {/* Actions (with Delete button in Edit mode) */}
                <div className="flex items-center justify-between pt-4">
                  <div>
                    {editingRelationId && (
                      <button
                        type="button"
                        onClick={() => deleteSavedRelation(editingRelationId)}
                        className="text-xs font-bold text-red-500 hover:underline uppercase tracking-wide px-2 py-2"
                      >
                        Delete
                      </button>
                    )}
                  </div>
                  
                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={() => setStage('otherStep1')}
                      className="px-6 py-2.5 rounded-full text-xs font-bold bg-zinc-50 border border-zinc-200 text-zinc-700 hover:bg-zinc-100 transition"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      disabled={!relationName.trim() || Object.keys(relationOccasions).length === 0 || !relationInterestText.trim()}
                      className={`px-6 py-2.5 rounded-full text-xs font-bold transition ${
                        !relationName.trim() || Object.keys(relationOccasions).length === 0 || !relationInterestText.trim()
                          ? 'bg-zinc-100 text-zinc-400 cursor-not-allowed border border-transparent'
                          : 'bg-zinc-950 text-white hover:bg-zinc-800 active:scale-[0.98]'
                      }`}
                    >
                      Save
                    </button>
                  </div>
                </div>
              </form>
            </div>
          )}

          {/* STAGE 3: Who do you often buy gifts for? (Image 2 & 3) */}
          {stage === 'buyerTypes' && (
            <div className="w-full max-w-[460px] bg-white rounded-3xl border border-zinc-100 p-6 sm:p-8 shadow-sm font-sans">
              <button
                onClick={() => setStage('relations')}
                className="inline-flex items-center gap-1.5 text-zinc-400 hover:text-zinc-800 transition mb-6"
              >
                <ArrowLeft className="h-4 w-4" />
              </button>

              <h1 className="text-2xl font-black text-zinc-900 tracking-tight leading-none mb-2 text-left">
                Who do you often buy gifts for?
              </h1>
              <p className="text-xs font-semibold text-zinc-400 mb-6 text-left">
                This helps us personalize your suggestions based on relationships ❤️
              </p>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 max-h-[280px] overflow-y-auto pr-1 scrollbar-thin">
                {BUYER_TYPES.map((type) => {
                  const isSelected = selectedBuyers.includes(type.id);
                  return (
                    <button
                      key={type.id}
                      type="button"
                      onClick={() => toggleBuyerType(type.id)}
                      className={`flex items-center gap-2 px-3.5 py-2.5 rounded-full border text-xs font-bold transition text-left ${
                        isSelected
                          ? 'bg-[#e95e53] border-[#e95e53] text-white shadow-sm'
                          : 'border-zinc-200 text-zinc-700 bg-white hover:bg-zinc-50'
                      }`}
                    >
                      <span className="text-sm">{type.icon}</span>
                      <span>{type.label}</span>
                    </button>
                  );
                })}
              </div>

              <button
                onClick={handleBuyerNext}
                disabled={selectedBuyers.length === 0}
                className={`w-full rounded-full py-4 text-sm font-extrabold uppercase tracking-widest transition shadow-sm mt-8 ${
                  selectedBuyers.length === 0
                    ? 'bg-zinc-100 text-zinc-400 cursor-not-allowed'
                    : 'bg-zinc-950 text-white hover:bg-zinc-800 active:scale-[0.99]'
                }`}
              >
                Next
              </button>
            </div>
          )}

          {/* STAGE 4: What's your typical gift budget range? (Image 4 & 5) */}
          {stage === 'budget' && (
            <div className="w-full max-w-[460px] bg-white rounded-3xl border border-zinc-100 p-6 sm:p-8 shadow-sm font-sans">
              <button
                onClick={() => setStage('buyerTypes')}
                className="inline-flex items-center gap-1.5 text-zinc-400 hover:text-zinc-800 transition mb-6"
              >
                <ArrowLeft className="h-4 w-4" />
              </button>

              <h1 className="text-2xl font-black text-zinc-900 tracking-tight leading-none mb-2 text-left">
                What's your typical gift budget range?
              </h1>
              <p className="text-xs font-semibold text-zinc-400 mb-6 text-left">
                This helps us personalize your suggestions based on relationships ❤️
              </p>

              {/* 2-column cards layout for budget ranges */}
              <div className="grid grid-cols-2 gap-3">
                {BUDGET_RANGES.map((range) => {
                  const isSelected = selectedBudget === range.id;
                  return (
                    <button
                      key={range.id}
                      type="button"
                      onClick={() => setSelectedBudget(range.id)}
                      className={`flex flex-col items-center justify-center p-5 rounded-2xl border text-center transition ${
                        isSelected
                          ? 'border-[#e95e53] bg-red-50/10 text-[#e95e53] ring-1 ring-[#e95e53] shadow-xs'
                          : 'border-zinc-200 text-zinc-700 bg-white hover:bg-zinc-50'
                      }`}
                    >
                      <span className="text-2xl mb-1.5">{range.icon}</span>
                      <span className="text-xs font-extrabold">{range.label}</span>
                    </button>
                  );
                })}
              </div>

              <button
                onClick={handleCompleteSetup}
                disabled={!selectedBudget}
                className={`w-full rounded-full py-4 text-sm font-extrabold uppercase tracking-widest transition shadow-sm mt-8 ${
                  !selectedBudget
                    ? 'bg-zinc-100 text-zinc-400 cursor-not-allowed'
                    : 'bg-zinc-950 text-white hover:bg-zinc-800 active:scale-[0.99]'
                }`}
              >
                Complete Setup
              </button>
            </div>
          )}

          {/* STAGE 5: Onboarding Success Completion screen */}
          {stage === 'complete' && (
            <div className="w-full max-w-[440px] bg-white rounded-3xl border border-zinc-100 p-8 sm:p-10 shadow-sm text-center">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-emerald-100 text-emerald-600 mb-4">
                <svg className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                </svg>
              </div>
              <h1 className="text-xl font-black text-zinc-900 tracking-tight leading-none mb-2">
                Onboarding Complete!
              </h1>
              <p className="text-xs font-medium text-zinc-500 mb-8 max-w-xs mx-auto leading-relaxed">
                Your profile suggestions are customized. Let's find some amazing gifts for your family and loved ones!
              </p>
              <button
                onClick={() => router.push('/')}
                className="w-full bg-zinc-950 text-white rounded-full py-3.5 text-xs font-extrabold uppercase tracking-widest hover:bg-zinc-800 transition"
              >
                Go to Homepage
              </button>
            </div>
          )}

        </div>

        {/* Footer info links */}
        <div className="flex items-center justify-between text-xs font-bold text-zinc-400">
          <Link href="#privacy" className="hover:text-zinc-600 underline">
            Privacy Policy
          </Link>
          <button className="flex items-center gap-1 hover:text-zinc-600">
            English
            <ChevronDown className="h-3 w-3" />
          </button>
        </div>
      </div>

      {/* RIGHT PANEL: Confetti + Ribbons + peeking character avatars / JOD bills */}
      <div className="hidden lg:flex w-1/2 bg-[#ff3a3a] flex-col justify-between p-16 text-white relative overflow-hidden">
        
        {/* Floating Confetti / Ribbons Mockup Overlay */}
        <div className="absolute inset-0 pointer-events-none opacity-80">
          <div className="absolute top-10 left-10 w-24 h-16 border-t-4 border-l-4 border-amber-300 rounded-tl-full rotate-45 animate-pulse" />
          <div className="absolute bottom-20 right-10 w-28 h-20 border-b-4 border-r-4 border-amber-400 rounded-br-full -rotate-12 animate-pulse" />
          <div className="absolute top-[40%] right-20 w-16 h-16 border-t-4 border-r-4 border-amber-300 rounded-tr-full rotate-12" />
          
          {/* BUDGET STAGE: Floating JOD Banknotes (Image 4 & 5) */}
          {stage === 'budget' ? (
            <>
              {/* JOD Bill 1 */}
              <div className="absolute top-24 left-1/4 transform rotate-12 bg-emerald-600 border border-emerald-500 rounded px-2.5 py-1.5 font-sans text-[10px] font-black text-emerald-100 flex items-center gap-1 shadow-lg animate-bounce" style={{ animationDuration: '4s' }}>
                💵 JOD
              </div>
              {/* JOD Bill 2 */}
              <div className="absolute top-[35%] right-1/4 transform -rotate-12 bg-emerald-600 border border-emerald-500 rounded px-2.5 py-1.5 font-sans text-[10px] font-black text-emerald-100 flex items-center gap-1 shadow-lg animate-bounce" style={{ animationDuration: '5s' }}>
                💵 JOD
              </div>
              {/* JOD Bill 3 */}
              <div className="absolute bottom-32 left-[15%] transform rotate-45 bg-emerald-600 border border-emerald-500 rounded px-2.5 py-1.5 font-sans text-[10px] font-black text-emerald-100 flex items-center gap-1 shadow-lg">
                💵 JOD
              </div>
            </>
          ) : (
            <>
              {/* Standard Floating Gift Boxes */}
              <div className="absolute top-24 right-1/4 animate-bounce" style={{ animationDuration: '4s' }}>
                <div className="bg-[#0284c7] w-10 h-10 rounded-lg relative shadow-lg transform rotate-12 flex items-center justify-center">
                  <div className="absolute top-0 bottom-0 left-[18px] right-[18px] bg-red-500" />
                  <div className="absolute left-0 right-0 top-[18px] bottom-[18px] bg-red-500" />
                </div>
              </div>
              <div className="absolute bottom-28 left-1/4 animate-bounce" style={{ animationDuration: '5s' }}>
                <div className="bg-amber-400 w-12 h-12 rounded-lg relative shadow-lg transform -rotate-12 flex items-center justify-center">
                  <div className="absolute top-0 bottom-0 left-[22px] right-[22px] bg-red-500" />
                  <div className="absolute left-0 right-0 top-[22px] bottom-[22px] bg-red-500" />
                </div>
              </div>
            </>
          )}
        </div>

        {/* Brand Logo Header */}
        <div className="flex justify-center mt-8 z-10">
          <img src="/brand-logo.png" alt="Hadiya Logo" className="h-10 object-contain invert brightness-0" />
        </div>

        {/* Mascot Speech card with Peeking / Floating Avatars */}
        <div className="flex flex-col items-center justify-center flex-grow max-w-lg mx-auto z-10 relative">
          
          {/* STAGE 2 / 2.5 / 2.6 / 2.7: Peeking Avatars (Peeking over card) */}
          {(stage === 'relations' || stage === 'relationForm' || stage === 'otherStep1' || stage === 'otherStep2') && (
            <div className="flex justify-center gap-6 w-full translate-y-1 relative z-0">
              {/* Avatar 1 */}
              <div className="h-16 w-16 rounded-full border-4 border-white/20 bg-sky-200 overflow-hidden transform hover:-translate-y-1.5 transition duration-300 shadow-md">
                <svg viewBox="0 0 64 64" fill="none" className="w-full h-full">
                  <circle cx="32" cy="54" r="22" fill="#475569" />
                  <rect x="29" y="32" width="6" height="12" fill="#f8a5c2" />
                  <circle cx="32" cy="26" r="12" fill="#f8a5c2" />
                  <circle cx="28" cy="25" r="1.5" fill="#1e293b" />
                  <circle cx="36" cy="25" r="1.5" fill="#1e293b" />
                  <path d="M30 30C31 31.2 33 31.2 34 30" stroke="#1e293b" strokeWidth="1.5" strokeLinecap="round" />
                  <path d="M20 24C20 16 26 12 32 12C38 12 44 16 44 24C44 28 41 32 41 32C41 32 37 20 32 20C27 20 23 32 23 32C23 32 20 28 20 24Z" fill="#78350f" />
                </svg>
              </div>

              {/* Avatar 2 */}
              <div className="h-18 w-18 rounded-full border-4 border-white/25 bg-amber-100 overflow-hidden transform hover:-translate-y-1.5 transition duration-300 shadow-md -translate-y-0.5">
                <svg viewBox="0 0 64 64" fill="none" className="w-full h-full">
                  <circle cx="32" cy="54" r="22" fill="#0d9488" />
                  <rect x="29" y="32" width="6" height="12" fill="#fed0bb" />
                  <circle cx="32" cy="26" r="12" fill="#fed0bb" />
                  <circle cx="28" cy="25" r="1.5" fill="#1e293b" />
                  <circle cx="36" cy="25" r="1.5" fill="#1e293b" />
                  <path d="M29 30C30.5 31.5 33.5 31.5 35 30" stroke="#1e293b" strokeWidth="2" strokeLinecap="round" />
                  <path d="M20 22C24 16 30 14 32 14C34 14 40 16 44 22C41 20 38 18 32 18C26 18 23 20 20 22Z" fill="#451a03" />
                  <path d="M28 14L32 8L36 14" fill="#451a03" />
                </svg>
              </div>

              {/* Avatar 3 */}
              <div className="h-16 w-16 rounded-full border-4 border-white/20 bg-rose-100 overflow-hidden transform hover:-translate-y-1.5 transition duration-300 shadow-md">
                <svg viewBox="0 0 64 64" fill="none" className="w-full h-full">
                  <circle cx="32" cy="54" r="22" fill="#be123c" />
                  <rect x="29" y="32" width="6" height="12" fill="#fbc5b0" />
                  <circle cx="32" cy="26" r="12" fill="#fbc5b0" />
                  <circle cx="26" cy="24" r="3.5" stroke="#475569" strokeWidth="1.5" />
                  <circle cx="38" cy="24" r="3.5" stroke="#475569" strokeWidth="1.5" />
                  <line x1="29.5" y1="24" x2="34.5" y2="24" stroke="#475569" strokeWidth="1.5" />
                  <circle cx="26" cy="24" r="1" fill="#1e293b" />
                  <circle cx="38" cy="24" r="1" fill="#1e293b" />
                  <path d="M20 26C20 32 26 38 32 38C38 38 44 32 44 26" fill="#1e293b" opacity="0.9" />
                  <path d="M29 32C30 33 34 33 35 32" stroke="#ffffff" strokeWidth="1.5" strokeLinecap="round" />
                  <rect x="26" y="29" width="12" height="2" rx="1" fill="#1e293b" />
                  <path d="M20 20C22 14 30 14 32 14C34 14 42 14 44 20" fill="#1e293b" />
                </svg>
              </div>
            </div>
          )}

          {/* STAGE 3 (buyerTypes): Floating circular avatars in the background (Image 2 & 3) */}
          {stage === 'buyerTypes' && (
            <div className="absolute inset-0 pointer-events-none z-0">
              {/* Floating Avatar 1 (top left of panel card area) */}
              <div className="absolute -top-16 -left-12 h-16 w-16 rounded-full border-4 border-white bg-sky-200 overflow-hidden shadow-lg animate-bounce" style={{ animationDuration: '6s' }}>
                <svg viewBox="0 0 64 64" fill="none" className="w-full h-full">
                  <circle cx="32" cy="54" r="22" fill="#475569" />
                  <rect x="29" y="32" width="6" height="12" fill="#f8a5c2" />
                  <circle cx="32" cy="26" r="12" fill="#f8a5c2" />
                  <circle cx="28" cy="25" r="1.5" fill="#1e293b" />
                  <circle cx="36" cy="25" r="1.5" fill="#1e293b" />
                  <path d="M30 30C31 31.2 33 31.2 34 30" stroke="#1e293b" strokeWidth="1.5" strokeLinecap="round" />
                  <path d="M20 24C20 16 26 12 32 12C38 12 44 16 44 24C44 28 41 32 41 32C41 32 37 20 32 20C27 20 23 32 23 32C23 32 20 28 20 24Z" fill="#78350f" />
                </svg>
              </div>

              {/* Floating Avatar 2 (top right of panel card area) */}
              <div className="absolute -top-8 -right-12 h-18 w-18 rounded-full border-4 border-white bg-amber-100 overflow-hidden shadow-lg animate-bounce" style={{ animationDuration: '5s' }}>
                <svg viewBox="0 0 64 64" fill="none" className="w-full h-full">
                  <circle cx="32" cy="54" r="22" fill="#0d9488" />
                  <rect x="29" y="32" width="6" height="12" fill="#fed0bb" />
                  <circle cx="32" cy="26" r="12" fill="#fed0bb" />
                  <circle cx="28" cy="25" r="1.5" fill="#1e293b" />
                  <circle cx="36" cy="25" r="1.5" fill="#1e293b" />
                  <path d="M29 30C30.5 31.5 33.5 31.5 35 30" stroke="#1e293b" strokeWidth="2" strokeLinecap="round" />
                  <path d="M20 22C24 16 30 14 32 14C34 14 40 16 44 22C41 20 38 18 32 18C26 18 23 20 20 22Z" fill="#451a03" />
                  <path d="M28 14L32 8L36 14" fill="#451a03" />
                </svg>
              </div>

              {/* Floating Avatar 3 (bottom center) */}
              <div className="absolute -bottom-16 left-1/2 -translate-x-1/2 h-16 w-16 rounded-full border-4 border-white bg-rose-100 overflow-hidden shadow-lg animate-bounce" style={{ animationDuration: '7s' }}>
                <svg viewBox="0 0 64 64" fill="none" className="w-full h-full">
                  <circle cx="32" cy="54" r="22" fill="#be123c" />
                  <rect x="29" y="32" width="6" height="12" fill="#fbc5b0" />
                  <circle cx="32" cy="26" r="12" fill="#fbc5b0" />
                  <circle cx="26" cy="24" r="3.5" stroke="#475569" strokeWidth="1.5" />
                  <circle cx="38" cy="24" r="3.5" stroke="#475569" strokeWidth="1.5" />
                  <line x1="29.5" y1="24" x2="34.5" y2="24" stroke="#475569" strokeWidth="1.5" />
                  <circle cx="26" cy="24" r="1" fill="#1e293b" />
                  <circle cx="38" cy="24" r="1" fill="#1e293b" />
                  <path d="M20 26C20 32 26 38 32 38C38 38 44 32 44 26" fill="#1e293b" opacity="0.9" />
                  <path d="M29 32C30 33 34 33 35 32" stroke="#ffffff" strokeWidth="1.5" strokeLinecap="round" />
                  <rect x="26" y="29" width="12" height="2" rx="1" fill="#1e293b" />
                  <path d="M20 20C22 14 30 14 32 14C34 14 42 14 44 20" fill="#1e293b" />
                </svg>
              </div>
            </div>
          )}

          {/* Speech Card */}
          <div className="w-full bg-[#ffe8e6] text-[#b92c22] rounded-3xl p-8 shadow-lg flex items-center gap-6 border border-white/10 relative z-10">
            <div className="flex-shrink-0">
              <img src="/brand-mascot.png" alt="Hadiya Mascot" className="h-16 w-16 object-contain animate-bounce-slow" />
            </div>
            <div className="text-sm font-semibold leading-relaxed">
              Personalised gifting made effortless - find the perfect present for every relationship, occasion and mood
            </div>
          </div>
        </div>

        {/* Small branding or decoration details */}
        <div className="text-center text-[10px] text-white/40 font-semibold uppercase tracking-widest mt-8">
          Hadiya Smart Gift Engine &copy; {new Date().getFullYear()}
        </div>
      </div>

      <style jsx global>{`
        @keyframes bounce-slow {
          0%, 100% {
            transform: translateY(0);
          }
          50% {
            transform: translateY(-6px);
          }
        }
        .animate-bounce-slow {
          animation: bounce-slow 3s ease-in-out infinite;
        }
        .scrollbar-thin::-webkit-scrollbar {
          width: 4px;
        }
        .scrollbar-thin::-webkit-scrollbar-track {
          background: #f4f4f5;
          border-radius: 4px;
        }
        .scrollbar-thin::-webkit-scrollbar-thumb {
          background: #d4d4d8;
          border-radius: 4px;
        }
        .scrollbar-thin::-webkit-scrollbar-thumb:hover {
          background: #a1a1aa;
        }
      `}</style>
    </div>
  );
}
