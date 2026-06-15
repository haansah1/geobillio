"use client";

import { useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  ArrowRight, 
  ArrowLeft, 
  Check, 
  Upload, 
  X, 
  FileText, 
  Trash2, 
  Save, 
  PhoneCall, 
  MessageSquare, 
  Calendar,
  AlertCircle
} from "lucide-react";
import { Button } from "@/components/ui/button";

interface ConsultationFormProps {
  initialService?: string;
  onClose: () => void;
}

export default function ConsultationForm({ initialService = "", onClose }: ConsultationFormProps) {
  // State for wizard step navigation
  // 1: Service, 2: Client, 3: Location, 4: Flow, 5: Final, 6: Submission
  const [currentStep, setCurrentStep] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [saveSuccess, setSaveSuccess] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  // Full form state
  const [formData, setFormData] = useState({
    // Step 1: Service
    service: initialService,

    // Step 2: Client Info
    fullName: "",
    email: "",
    phone: "",
    whatsapp: "",
    contactMethod: "Phone Call",
    isOwner: "Yes",
    companyName: "",

    // Step 3: Location
    region: "Greater Accra",
    city: "",
    locationDetails: "",
    landAvailable: "Yes",

    // Flow: Architectural Design
    archDesignType: "Residential Building",
    archBuildingType: "3 Bedroom",
    archStyle: "Modern",
    archFloors: "1 Storey",
    archDeliverables: [] as string[],
    archHasSketches: "No",
    archDreamBuilding: "",

    // Flow: Luxury Residential Development
    luxProjectType: "New House Construction",
    luxBedrooms: "4",
    luxBathrooms: "3",
    luxFeatures: [] as string[],
    luxBudgetRange: "GHS 300,000 – 500,000",
    luxAdditionalRequirements: "",

    // Flow: Commercial Construction
    commProjectType: "Office Building",
    commFloorArea: "100 – 500 sqm",
    commIsFunded: "Partially Funded",
    commAdditionalRequirements: "",

    // Flow: Civil Engineering
    civilServiceNeeded: "Foundation Works",
    civilSiteCondition: "Undeveloped Land",
    civilAdditionalDetails: "",

    // Flow: Interior Finishing
    intServiceNeeded: [] as string[],
    intPropertyType: "House",
    intProjectStage: "Design Stage",
    intStyle: "Modern",
    intPreferredLook: "",

    // Flow: Project Management
    pmProjectStage: "Planning",
    pmServicesRequired: [] as string[],
    pmChallenges: "",

    // Flow: Real Estate Investment
    reiInterest: "Property Investment",
    reiBudget: "GHS 500k – 1M",
    reiGoals: "",

    // Step Final
    finalDocuments: [] as string[],
    finalStartDate: "",
    finalUrgency: "Flexible",
    finalHearAboutUs: "Google Search",
    finalAdditionalInfo: ""
  });

  // State for files (since Files shouldn't be directly in JSON state for simple form saving/handling)
  const [archSketchesFile, setArchSketchesFile] = useState<File | null>(null);
  const [intInspirationFile, setIntInspirationFile] = useState<File | null>(null);
  const [finalDocsFile, setFinalDocsFile] = useState<File | null>(null);

  const fileInputRef1 = useRef<HTMLInputElement>(null);
  const fileInputRef2 = useRef<HTMLInputElement>(null);
  const fileInputRef3 = useRef<HTMLInputElement>(null);

  // Constants for option values
  const servicesList = [
    "Luxury Residential Development",
    "Commercial Construction",
    "Government Infrastructure",
    "Civil Engineering",
    "Architectural Design",
    "Interior Finishing",
    "Project Management",
    "Real Estate Investment",
    "Multiple Services",
    "Not Sure (Need Consultation)"
  ];

  const regionsList = [
    "Ashanti", "Greater Accra", "Eastern", "Western", "Central", 
    "Northern", "Bono", "Ahafo", "Savannah", "North East", 
    "Oti", "Volta", "Upper East", "Upper West", "Western North"
  ];

  const contactMethods = ["Phone Call", "WhatsApp", "Email", "Any Method"];
  const ownerOptions = ["Yes", "No", "Representing an Organization", "Acting on Behalf of Client"];
  const landOptions = ["Yes", "No", "In Process of Acquiring Land"];

  // Helper function to check if selected service has a specific flow
  const getActiveFlow = () => {
    switch (formData.service) {
      case "Architectural Design":
        return "ARCHITECTURAL_DESIGN";
      case "Luxury Residential Development":
        return "LUXURY_RESIDENTIAL";
      case "Commercial Construction":
        return "COMMERCIAL_CONSTRUCTION";
      case "Civil Engineering":
        return "CIVIL_ENGINEERING";
      case "Interior Finishing":
        return "INTERIOR_FINISHING";
      case "Project Management":
        return "PROJECT_MANAGEMENT";
      case "Real Estate Investment":
        return "REAL_ESTATE_INVESTMENT";
      default:
        return null; // No conditional flow
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors(prev => {
        const copy = { ...prev };
        delete copy[name];
        return copy;
      });
    }
  };

  const toggleMultiSelect = (field: string, item: string) => {
    setFormData(prev => {
      const currentList = (prev as any)[field] as string[];
      const newList = currentList.includes(item)
        ? currentList.filter(x => x !== item)
        : [...currentList, item];
      return { ...prev, [field]: newList };
    });
  };

  const handleFileUpload = (field: "arch" | "int" | "final", file: File | null) => {
    if (field === "arch") setArchSketchesFile(file);
    else if (field === "int") setIntInspirationFile(file);
    else if (field === "final") setFinalDocsFile(file);
  };

  // Basic step validations
  const validateStep = (step: number) => {
    const newErrors: Record<string, string> = {};
    if (step === 1) {
      if (!formData.service) newErrors.service = "Please select a service to continue.";
    }
    if (step === 2) {
      if (!formData.fullName.trim()) newErrors.fullName = "Full Name is required.";
      if (!formData.email.trim() || !/\S+@\S+\.\S+/.test(formData.email)) newErrors.email = "Please enter a valid email address.";
      if (!formData.phone.trim()) newErrors.phone = "Phone number is required.";
    }
    if (step === 3) {
      if (!formData.city.trim()) newErrors.city = "Town / City is required.";
      if (!formData.locationDetails.trim()) newErrors.locationDetails = "Exact Project Location is required.";
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleNextStep = () => {
    if (!validateStep(currentStep)) return;
    
    if (currentStep === 3) {
      // Determine if we show flow step or jump to final
      const flow = getActiveFlow();
      if (flow) {
        setCurrentStep(4);
      } else {
        setCurrentStep(5);
      }
    } else if (currentStep === 4) {
      setCurrentStep(5);
    } else {
      setCurrentStep(currentStep + 1);
    }
  };

  const handleBackStep = () => {
    if (currentStep === 5) {
      const flow = getActiveFlow();
      if (flow) {
        setCurrentStep(4);
      } else {
        setCurrentStep(3);
      }
    } else {
      setCurrentStep(currentStep - 1);
    }
  };

  // 1. Submit Request
  const handleSubmit = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate API delay
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitSuccess(true);
      
      // Clear localStorage draft on success
      localStorage.removeItem("geobillio_consultation_draft");
    }, 2000);
  };

  // 2. Save and Continue Later
  const handleSaveDraft = () => {
    localStorage.setItem("geobillio_consultation_draft", JSON.stringify(formData));
    setSaveSuccess(true);
    setTimeout(() => {
      setSaveSuccess(false);
      onClose();
    }, 2000);
  };

  // 3. Contact Us Immediately
  const handleContactImmediately = () => {
    // Generate text message based on their inputs
    const whatsappMsg = `Hello GeoBillio, I would like to request an immediate consultation for my project regarding: ${formData.service || "General Inquiry"}. Name: ${formData.fullName || "Interested Client"}.`;
    const encodedMsg = encodeURIComponent(whatsappMsg);
    window.open(`https://wa.me/233240000000?text=${encodedMsg}`, "_blank");
  };

  // Render multi-select as premium pills
  const renderMultiSelect = (field: string, options: string[]) => {
    const selectedList = (formData as any)[field] as string[];
    return (
      <div className="flex flex-wrap gap-2 mt-2">
        {options.map((option) => {
          const isSelected = selectedList.includes(option);
          return (
            <button
              key={option}
              type="button"
              onClick={() => toggleMultiSelect(field, option)}
              className={`px-4 py-2 text-sm rounded-xl font-medium border transition-all duration-200 flex items-center space-x-1.5 cursor-pointer ${
                isSelected
                  ? "bg-amber-500/10 border-amber-500 text-amber-600 shadow-sm shadow-amber-500/5"
                  : "bg-white border-slate-200 text-slate-600 hover:border-slate-300 hover:bg-slate-50"
              }`}
            >
              {isSelected && <Check className="h-4 w-4 shrink-0 text-amber-500" />}
              <span>{option}</span>
            </button>
          );
        })}
      </div>
    );
  };

  // Render Drag & Drop File Upload
  const renderFileUpload = (
    field: "arch" | "int" | "final", 
    file: File | null, 
    ref: React.RefObject<HTMLInputElement | null>, 
    label: string
  ) => {
    return (
      <div className="mt-2">
        <label className="block text-xs font-semibold text-slate-500 uppercase mb-1.5">{label}</label>
        {file ? (
          <div className="flex items-center justify-between p-3 bg-slate-50 border border-slate-200 rounded-xl">
            <div className="flex items-center space-x-3 text-slate-700 min-w-0">
              <FileText className="h-5 w-5 text-blue-600 shrink-0" />
              <span className="text-sm font-medium truncate">{file.name}</span>
              <span className="text-xs text-slate-400">({(file.size / 1024 / 1024).toFixed(2)} MB)</span>
            </div>
            <button
              type="button"
              onClick={() => handleFileUpload(field, null)}
              className="p-1 hover:bg-slate-200 rounded-full text-slate-400 hover:text-slate-600 transition-colors"
            >
              <Trash2 className="h-4 w-4" />
            </button>
          </div>
        ) : (
          <div 
            onClick={() => ref.current?.click()}
            className="border-2 border-dashed border-slate-200 hover:border-blue-400 rounded-2xl p-6 bg-slate-50/50 hover:bg-blue-50/20 text-center cursor-pointer transition-all duration-300 group"
          >
            <input 
              type="file" 
              ref={ref as any}
              className="hidden" 
              onChange={(e) => {
                if (e.target.files && e.target.files.length > 0) {
                  handleFileUpload(field, e.target.files[0]);
                }
              }}
            />
            <div className="flex flex-col items-center justify-center space-y-2">
              <div className="h-10 w-10 bg-white shadow-sm border border-slate-100 rounded-xl flex items-center justify-center text-slate-400 group-hover:text-blue-500 transition-colors">
                <Upload className="h-5 w-5" />
              </div>
              <div className="space-y-1">
                <p className="text-sm font-medium text-slate-700 group-hover:text-blue-600 transition-colors">Click to Upload file</p>
                <p className="text-xs text-slate-400">PDF, PNG, JPG or CAD (Max 10MB)</p>
              </div>
            </div>
          </div>
        )}
      </div>
    );
  };

  // Get dynamic step title
  const getStepTitle = () => {
    switch (currentStep) {
      case 1: return "Service Selection";
      case 2: return "Client Information";
      case 3: return "Project Location";
      case 4: 
        const flow = getActiveFlow();
        return flow ? flow.replace("_", " ") : "Project Details";
      case 5: return "Project Requirements";
      case 6: return "Review & Submit";
      default: return "";
    }
  };

  return (
    <div className="flex flex-col h-full">
      {/* Step Progress Bar */}
      {currentStep < 6 && (
        <div className="mb-6">
          <div className="flex justify-between items-center text-xs text-slate-400 font-bold uppercase tracking-wider mb-2">
            <span>Step {currentStep} of 5</span>
            <span className="text-[#1E3A8A] font-extrabold">{getStepTitle()}</span>
          </div>
          <div className="w-full h-1.5 bg-slate-100 rounded-full overflow-hidden">
            <motion.div 
              className="h-full bg-gradient-to-r from-[#1E3A8A] to-[#D1A23A]" 
              initial={{ width: "0%" }}
              animate={{ width: `${(currentStep / 5) * 100}%` }}
              transition={{ duration: 0.3 }}
            />
          </div>
        </div>
      )}

      {/* Main Wizard Form Container */}
      <div className="flex-1 overflow-y-auto pr-1 max-h-[70vh]">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentStep}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.25 }}
            className="space-y-6"
          >
            {/* STEP 1: SERVICE SELECTION */}
            {currentStep === 1 && (
              <div className="space-y-4">
                <div className="border-l-4 border-[#1E3A8A] pl-3">
                  <h3 className="text-lg font-bold text-slate-900">What service are you interested in?</h3>
                  <p className="text-xs text-slate-400 font-light mt-0.5">Select the primary service sector for your project consultation.</p>
                </div>
                
                <div className="grid md:grid-cols-2 gap-3 pt-2">
                  {servicesList.map((service) => {
                    const isSelected = formData.service === service;
                    return (
                      <button
                        key={service}
                        type="button"
                        onClick={() => {
                          setFormData(prev => ({ ...prev, service }));
                          if (errors.service) setErrors(prev => ({ ...prev, service: "" }));
                        }}
                        className={`text-left p-4 rounded-2xl border transition-all duration-200 cursor-pointer flex items-center justify-between ${
                          isSelected
                            ? "bg-gradient-to-r from-blue-50/50 to-amber-50/20 border-[#1E3A8A] ring-1 ring-[#1E3A8A] shadow-md shadow-[#1E3A8A]/5"
                            : "bg-white border-slate-200 text-slate-800 hover:border-blue-500/50 hover:bg-slate-50"
                        }`}
                      >
                        <span className="font-semibold text-sm">{service}</span>
                        <div className={`h-5 w-5 rounded-full border flex items-center justify-center shrink-0 ${
                          isSelected ? "bg-[#1E3A8A] border-[#1E3A8A] text-white" : "border-slate-300"
                        }`}>
                          {isSelected && <Check className="h-3 w-3" />}
                        </div>
                      </button>
                    );
                  })}
                </div>
                {errors.service && (
                  <div className="flex items-center space-x-1.5 text-rose-500 text-xs font-semibold mt-1">
                    <AlertCircle className="h-4 w-4" />
                    <span>{errors.service}</span>
                  </div>
                )}
              </div>
            )}

            {/* STEP 2: CLIENT INFORMATION */}
            {currentStep === 2 && (
              <div className="space-y-4">
                <div className="border-l-4 border-[#1E3A8A] pl-3">
                  <h3 className="text-lg font-bold text-slate-900">Client Information</h3>
                  <p className="text-xs text-slate-400 font-light mt-0.5">Please provide your contact details so our team can follow up.</p>
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-600 uppercase mb-1.5">Full Name <span className="text-rose-500">*</span></label>
                    <input 
                      type="text" 
                      name="fullName"
                      value={formData.fullName}
                      onChange={handleInputChange}
                      placeholder="e.g. John Mensah" 
                      className={`w-full border rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-1 ${
                        errors.fullName ? "border-rose-500 focus:border-rose-500 focus:ring-rose-500" : "border-slate-200 focus:border-blue-500 focus:ring-blue-500"
                      }`}
                    />
                    {errors.fullName && <p className="text-rose-500 text-xs font-medium mt-1">{errors.fullName}</p>}
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-600 uppercase mb-1.5">Email Address <span className="text-rose-500">*</span></label>
                    <input 
                      type="email" 
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      placeholder="name@domain.com" 
                      className={`w-full border rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-1 ${
                        errors.email ? "border-rose-500 focus:border-rose-500 focus:ring-rose-500" : "border-slate-200 focus:border-blue-500 focus:ring-blue-500"
                      }`}
                    />
                    {errors.email && <p className="text-rose-500 text-xs font-medium mt-1">{errors.email}</p>}
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-600 uppercase mb-1.5">Phone Number <span className="text-rose-500">*</span></label>
                    <input 
                      type="tel" 
                      name="phone"
                      value={formData.phone}
                      onChange={handleInputChange}
                      placeholder="e.g. +233 24 000 0000" 
                      className={`w-full border rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-1 ${
                        errors.phone ? "border-rose-500 focus:border-rose-500 focus:ring-rose-500" : "border-slate-200 focus:border-blue-500 focus:ring-blue-500"
                      }`}
                    />
                    {errors.phone && <p className="text-rose-500 text-xs font-medium mt-1">{errors.phone}</p>}
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-600 uppercase mb-1.5">WhatsApp Number</label>
                    <input 
                      type="tel" 
                      name="whatsapp"
                      value={formData.whatsapp}
                      onChange={handleInputChange}
                      placeholder="e.g. +233 24 000 0000" 
                      className="w-full border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
                    />
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-600 uppercase mb-1.5">Preferred Contact Method</label>
                    <select 
                      name="contactMethod"
                      value={formData.contactMethod}
                      onChange={handleInputChange}
                      className="w-full border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-blue-500 bg-white"
                    >
                      {contactMethods.map(method => (
                        <option key={method} value={method}>{method}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-600 uppercase mb-1.5">Are you the project owner?</label>
                    <select 
                      name="isOwner"
                      value={formData.isOwner}
                      onChange={handleInputChange}
                      className="w-full border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-blue-500 bg-white"
                    >
                      {ownerOptions.map(option => (
                        <option key={option} value={option}>{option}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-600 uppercase mb-1.5">Organization / Company Name (Optional)</label>
                  <input 
                    type="text" 
                    name="companyName"
                    value={formData.companyName}
                    onChange={handleInputChange}
                    placeholder="Enter organization if representing one" 
                    className="w-full border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
                  />
                </div>
              </div>
            )}

            {/* STEP 3: PROJECT LOCATION */}
            {currentStep === 3 && (
              <div className="space-y-4">
                <div className="border-l-4 border-[#1E3A8A] pl-3">
                  <h3 className="text-lg font-bold text-slate-900">Project Location</h3>
                  <p className="text-xs text-slate-400 font-light mt-0.5">Please indicate where the physical project site is located.</p>
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-600 uppercase mb-1.5">Region</label>
                    <select 
                      name="region"
                      value={formData.region}
                      onChange={handleInputChange}
                      className="w-full border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-blue-500 bg-white"
                    >
                      {regionsList.map(region => (
                        <option key={region} value={region}>{region}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-600 uppercase mb-1.5">Town / City <span className="text-rose-500">*</span></label>
                    <input 
                      type="text" 
                      name="city"
                      value={formData.city}
                      onChange={handleInputChange}
                      placeholder="e.g. East Legon, Kumasi" 
                      className={`w-full border rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-1 ${
                        errors.city ? "border-rose-500 focus:border-rose-500 focus:ring-rose-500" : "border-slate-200 focus:border-blue-500 focus:ring-blue-500"
                      }`}
                    />
                    {errors.city && <p className="text-rose-500 text-xs font-medium mt-1">{errors.city}</p>}
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-600 uppercase mb-1.5">Exact Project Location <span className="text-rose-500">*</span></label>
                  <textarea 
                    name="locationDetails"
                    value={formData.locationDetails}
                    onChange={handleInputChange}
                    rows={3}
                    placeholder="Enter directions, landmark or coordinates of the project site..." 
                    className={`w-full border rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-1 resize-none ${
                      errors.locationDetails ? "border-rose-500 focus:border-rose-500 focus:ring-rose-500" : "border-slate-200 focus:border-blue-500 focus:ring-blue-500"
                    }`}
                  />
                  {errors.locationDetails && <p className="text-rose-500 text-xs font-medium mt-1">{errors.locationDetails}</p>}
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-600 uppercase mb-1.5">Is the land already available?</label>
                  <select 
                    name="landAvailable"
                    value={formData.landAvailable}
                    onChange={handleInputChange}
                    className="w-full border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-blue-500 bg-white"
                  >
                    {landOptions.map(option => (
                      <option key={option} value={option}>{option}</option>
                    ))}
                  </select>
                </div>
              </div>
            )}

            {/* STEP 4: CONDITIONAL FLOWS */}
            {currentStep === 4 && (
              <div className="space-y-4">
                {/* ARCHITECTURAL DESIGN FLOW */}
                {getActiveFlow() === "ARCHITECTURAL_DESIGN" && (
                  <div className="space-y-4">
                    <div className="border-l-4 border-amber-500 pl-3">
                      <h3 className="text-lg font-bold text-slate-900">Architectural Design Flow</h3>
                      <p className="text-xs text-slate-400 font-light mt-0.5">Customize your design preferences and specifications below.</p>
                    </div>

                    <div className="grid md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-semibold text-slate-600 uppercase mb-1.5">Type of Design Required</label>
                        <select 
                          name="archDesignType"
                          value={formData.archDesignType}
                          onChange={handleInputChange}
                          className="w-full border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-blue-500 bg-white"
                        >
                          {["Residential Building", "Commercial Building", "Industrial Facility", "Apartment Complex", "Mixed-Use Development"].map(item => (
                            <option key={item} value={item}>{item}</option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <label className="block text-xs font-semibold text-slate-600 uppercase mb-1.5">Building Type</label>
                        <select 
                          name="archBuildingType"
                          value={formData.archBuildingType}
                          onChange={handleInputChange}
                          className="w-full border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-blue-500 bg-white"
                        >
                          {["1 Bedroom", "2 Bedroom", "3 Bedroom", "4 Bedroom", "5 Bedroom", "6+ Bedroom", "Custom Design"].map(item => (
                            <option key={item} value={item}>{item}</option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <div className="grid md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-semibold text-slate-600 uppercase mb-1.5">Preferred Building Style</label>
                        <select 
                          name="archStyle"
                          value={formData.archStyle}
                          onChange={handleInputChange}
                          className="w-full border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-blue-500 bg-white"
                        >
                          {["Modern", "Contemporary", "Luxury", "Minimalist", "Traditional", "Unsure"].map(item => (
                            <option key={item} value={item}>{item}</option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <label className="block text-xs font-semibold text-slate-600 uppercase mb-1.5">Number of Floors</label>
                        <select 
                          name="archFloors"
                          value={formData.archFloors}
                          onChange={handleInputChange}
                          className="w-full border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-blue-500 bg-white"
                        >
                          {["Ground Floor Only", "1 Storey", "2 Storeys", "3+ Storeys"].map(item => (
                            <option key={item} value={item}>{item}</option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-slate-600 uppercase mb-1.5">What deliverables do you need?</label>
                      {renderMultiSelect("archDeliverables", ["2D Floor Plans", "3D Renderings", "Elevations", "Structural Drawings", "BOQ", "Electrical Drawings", "Plumbing Drawings"])}
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-slate-600 uppercase mb-1.5">Do you already have sketches?</label>
                      <select 
                        name="archHasSketches"
                        value={formData.archHasSketches}
                        onChange={handleInputChange}
                        className="w-full border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-blue-500 bg-white"
                      >
                        <option value="Yes">Yes</option>
                        <option value="No">No</option>
                      </select>
                    </div>

                    {formData.archHasSketches === "Yes" && (
                      renderFileUpload("arch", archSketchesFile, fileInputRef1, "Upload Existing Sketches")
                    )}

                    <div>
                      <label className="block text-xs font-semibold text-slate-600 uppercase mb-1.5">Describe your dream building</label>
                      <textarea 
                        name="archDreamBuilding"
                        value={formData.archDreamBuilding}
                        onChange={handleInputChange}
                        rows={3}
                        placeholder="Detail materials, spacing requirements, windows, garden layout, etc..." 
                        className="w-full border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 resize-none"
                      />
                    </div>
                  </div>
                )}

                {/* LUXURY RESIDENTIAL DEVELOPMENT FLOW */}
                {getActiveFlow() === "LUXURY_RESIDENTIAL" && (
                  <div className="space-y-4">
                    <div className="border-l-4 border-amber-500 pl-3">
                      <h3 className="text-lg font-bold text-slate-900">Luxury Residential Development</h3>
                      <p className="text-xs text-slate-400 font-light mt-0.5">Let us know what you want in your premium dream residence.</p>
                    </div>

                    <div className="grid md:grid-cols-3 gap-4">
                      <div className="md:col-span-1">
                        <label className="block text-xs font-semibold text-slate-600 uppercase mb-1.5">Project Type</label>
                        <select 
                          name="luxProjectType"
                          value={formData.luxProjectType}
                          onChange={handleInputChange}
                          className="w-full border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-blue-500 bg-white"
                        >
                          {["New House Construction", "Luxury Villa", "Gated Community", "Apartment Development", "Home Expansion"].map(item => (
                            <option key={item} value={item}>{item}</option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <label className="block text-xs font-semibold text-slate-600 uppercase mb-1.5">Number of Bedrooms</label>
                        <select 
                          name="luxBedrooms"
                          value={formData.luxBedrooms}
                          onChange={handleInputChange}
                          className="w-full border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-blue-500 bg-white"
                        >
                          {["1", "2", "3", "4", "5", "6+"].map(item => (
                            <option key={item} value={item}>{item}</option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <label className="block text-xs font-semibold text-slate-600 uppercase mb-1.5">Number of Bathrooms</label>
                        <select 
                          name="luxBathrooms"
                          value={formData.luxBathrooms}
                          onChange={handleInputChange}
                          className="w-full border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-blue-500 bg-white"
                        >
                          {["1", "2", "3", "4", "5+"].map(item => (
                            <option key={item} value={item}>{item}</option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-slate-600 uppercase mb-1.5">Desired Features</label>
                      {renderMultiSelect("luxFeatures", ["Swimming Pool", "Garage", "Boys Quarters", "Smart Home Features", "Home Office", "Security Systems", "Garden/Landscaping", "Solar Power"])}
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-slate-600 uppercase mb-1.5">Estimated Budget Range</label>
                      <select 
                        name="luxBudgetRange"
                        value={formData.luxBudgetRange}
                        onChange={handleInputChange}
                        className="w-full border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-blue-500 bg-white"
                      >
                        {["Under GHS 100,000", "GHS 100,000 – 300,000", "GHS 300,000 – 500,000", "GHS 500,000 – 1M", "Above GHS 1M", "Prefer Not to State"].map(item => (
                          <option key={item} value={item}>{item}</option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-slate-600 uppercase mb-1.5">Additional Requirements</label>
                      <textarea 
                        name="luxAdditionalRequirements"
                        value={formData.luxAdditionalRequirements}
                        onChange={handleInputChange}
                        rows={3}
                        placeholder="Mention any custom specifications or preferred finishing details..." 
                        className="w-full border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 resize-none"
                      />
                    </div>
                  </div>
                )}

                {/* COMMERCIAL CONSTRUCTION FLOW */}
                {getActiveFlow() === "COMMERCIAL_CONSTRUCTION" && (
                  <div className="space-y-4">
                    <div className="border-l-4 border-amber-500 pl-3">
                      <h3 className="text-lg font-bold text-slate-900">Commercial Construction Flow</h3>
                      <p className="text-xs text-slate-400 font-light mt-0.5">Define your project parameters for commercial builds.</p>
                    </div>

                    <div className="grid md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-semibold text-slate-600 uppercase mb-1.5">Type of Commercial Project</label>
                        <select 
                          name="commProjectType"
                          value={formData.commProjectType}
                          onChange={handleInputChange}
                          className="w-full border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-blue-500 bg-white"
                        >
                          {["Office Building", "Shopping Mall", "Hotel", "School", "Restaurant", "Warehouse", "Mixed-Use Development"].map(item => (
                            <option key={item} value={item}>{item}</option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <label className="block text-xs font-semibold text-slate-600 uppercase mb-1.5">Approximate Floor Area</label>
                        <select 
                          name="commFloorArea"
                          value={formData.commFloorArea}
                          onChange={handleInputChange}
                          className="w-full border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-blue-500 bg-white"
                        >
                          {["Under 100 sqm", "100 – 500 sqm", "500 – 1,000 sqm", "1,000 – 5,000 sqm", "Over 5,000 sqm"].map(item => (
                            <option key={item} value={item}>{item}</option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-slate-600 uppercase mb-1.5">Is the project funded?</label>
                      <select 
                        name="commIsFunded"
                        value={formData.commIsFunded}
                        onChange={handleInputChange}
                        className="w-full border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-blue-500 bg-white"
                      >
                        {["Fully Funded", "Partially Funded", "Seeking Funding"].map(item => (
                          <option key={item} value={item}>{item}</option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-slate-600 uppercase mb-1.5">Additional Requirements</label>
                      <textarea 
                        name="commAdditionalRequirements"
                        value={formData.commAdditionalRequirements}
                        onChange={handleInputChange}
                        rows={3}
                        placeholder="Mention parking space needs, accessibility, cargo ramps, structural loads, etc..." 
                        className="w-full border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 resize-none"
                      />
                    </div>
                  </div>
                )}

                {/* CIVIL ENGINEERING FLOW */}
                {getActiveFlow() === "CIVIL_ENGINEERING" && (
                  <div className="space-y-4">
                    <div className="border-l-4 border-amber-500 pl-3">
                      <h3 className="text-lg font-bold text-slate-900">Civil Engineering Flow</h3>
                      <p className="text-xs text-slate-400 font-light mt-0.5">Details regarding heavy civil, infrastructure, or site works.</p>
                    </div>

                    <div className="grid md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-semibold text-slate-600 uppercase mb-1.5">Civil Engineering Service Needed</label>
                        <select 
                          name="civilServiceNeeded"
                          value={formData.civilServiceNeeded}
                          onChange={handleInputChange}
                          className="w-full border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-blue-500 bg-white"
                        >
                          {["Road Construction", "Drainage System", "Foundation Works", "Structural Works", "Utilities Installation", "Site Development"].map(item => (
                            <option key={item} value={item}>{item}</option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <label className="block text-xs font-semibold text-slate-600 uppercase mb-1.5">Site Condition</label>
                        <select 
                          name="civilSiteCondition"
                          value={formData.civilSiteCondition}
                          onChange={handleInputChange}
                          className="w-full border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-blue-500 bg-white"
                        >
                          {["Undeveloped Land", "Partially Developed", "Existing Structure Present"].map(item => (
                            <option key={item} value={item}>{item}</option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-slate-600 uppercase mb-1.5">Additional Project Details</label>
                      <textarea 
                        name="civilAdditionalDetails"
                        value={formData.civilAdditionalDetails}
                        onChange={handleInputChange}
                        rows={4}
                        placeholder="Detail the topography issues, waterlogged soil conditions, grading requiremenents, or concrete thickness specs..." 
                        className="w-full border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 resize-none"
                      />
                    </div>
                  </div>
                )}

                {/* INTERIOR FINISHING FLOW */}
                {getActiveFlow() === "INTERIOR_FINISHING" && (
                  <div className="space-y-4">
                    <div className="border-l-4 border-amber-500 pl-3">
                      <h3 className="text-lg font-bold text-slate-900">Interior Finishing Flow</h3>
                      <p className="text-xs text-slate-400 font-light mt-0.5">Specify interior themes, materials, and rooms needing fit-outs.</p>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-slate-600 uppercase mb-1.5">Interior Service Needed</label>
                      {renderMultiSelect("intServiceNeeded", ["Tiling", "Painting", "Ceiling Works", "Lighting Installation", "Kitchen Design", "Wardrobes", "Flooring", "Decorative Finishes"])}
                    </div>

                    <div className="grid md:grid-cols-3 gap-4">
                      <div>
                        <label className="block text-xs font-semibold text-slate-600 uppercase mb-1.5">Property Type</label>
                        <select 
                          name="intPropertyType"
                          value={formData.intPropertyType}
                          onChange={handleInputChange}
                          className="w-full border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-blue-500 bg-white"
                        >
                          {["House", "Apartment", "Office", "Hotel", "Commercial Building"].map(item => (
                            <option key={item} value={item}>{item}</option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <label className="block text-xs font-semibold text-slate-600 uppercase mb-1.5">Current Project Stage</label>
                        <select 
                          name="intProjectStage"
                          value={formData.intProjectStage}
                          onChange={handleInputChange}
                          className="w-full border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-blue-500 bg-white"
                        >
                          {["Design Stage", "Under Construction", "Near Completion", "Existing Building"].map(item => (
                            <option key={item} value={item}>{item}</option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <label className="block text-xs font-semibold text-slate-600 uppercase mb-1.5">Preferred Style</label>
                        <select 
                          name="intStyle"
                          value={formData.intStyle}
                          onChange={handleInputChange}
                          className="w-full border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-blue-500 bg-white"
                        >
                          {["Modern", "Luxury", "Contemporary", "Minimalist", "Classic"].map(item => (
                            <option key={item} value={item}>{item}</option>
                          ))}
                        </select>
                      </div>
                    </div>

                    {renderFileUpload("int", intInspirationFile, fileInputRef2, "Upload Inspiration Images")}

                    <div>
                      <label className="block text-xs font-semibold text-slate-600 uppercase mb-1.5">Describe Your Preferred Interior Look</label>
                      <textarea 
                        name="intPreferredLook"
                        value={formData.intPreferredLook}
                        onChange={handleInputChange}
                        rows={3}
                        placeholder="Mention colors, textures, lighting setups, ceiling fixtures or furniture themes..." 
                        className="w-full border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 resize-none"
                      />
                    </div>
                  </div>
                )}

                {/* PROJECT MANAGEMENT FLOW */}
                {getActiveFlow() === "PROJECT_MANAGEMENT" && (
                  <div className="space-y-4">
                    <div className="border-l-4 border-amber-500 pl-3">
                      <h3 className="text-lg font-bold text-slate-900">Project Management Flow</h3>
                      <p className="text-xs text-slate-400 font-light mt-0.5">Let us manage timelines, quality, and contractor oversight.</p>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-slate-600 uppercase mb-1.5">What stage is the project currently in?</label>
                      <select 
                        name="pmProjectStage"
                        value={formData.pmProjectStage}
                        onChange={handleInputChange}
                        className="w-full border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-blue-500 bg-white"
                      >
                        {["Planning", "Design", "Construction Started", "Delayed Project", "Near Completion"].map(item => (
                          <option key={item} value={item}>{item}</option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-slate-600 uppercase mb-1.5">Services Required</label>
                      {renderMultiSelect("pmServicesRequired", ["Budget Management", "Contractor Supervision", "Procurement", "Scheduling", "Quality Control", "Full Project Management"])}
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-slate-600 uppercase mb-1.5">Describe the challenges you're facing</label>
                      <textarea 
                        name="pmChallenges"
                        value={formData.pmChallenges}
                        onChange={handleInputChange}
                        rows={4}
                        placeholder="Tell us about issues with delays, contractors, budget overruns, permit approvals, materials supply, etc..." 
                        className="w-full border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 resize-none"
                      />
                    </div>
                  </div>
                )}

                {/* REAL ESTATE INVESTMENT FLOW */}
                {getActiveFlow() === "REAL_ESTATE_INVESTMENT" && (
                  <div className="space-y-4">
                    <div className="border-l-4 border-amber-500 pl-3">
                      <h3 className="text-lg font-bold text-slate-900">Real Estate Investment Flow</h3>
                      <p className="text-xs text-slate-400 font-light mt-0.5">Find premium opportunities, commercial flips, or land banks.</p>
                    </div>

                    <div className="grid md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-semibold text-slate-600 uppercase mb-1.5">Investment Interest</label>
                        <select 
                          name="reiInterest"
                          value={formData.reiInterest}
                          onChange={handleInputChange}
                          className="w-full border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-blue-500 bg-white"
                        >
                          {["Residential Development", "Commercial Development", "Land Acquisition", "Joint Venture", "Property Investment"].map(item => (
                            <option key={item} value={item}>{item}</option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <label className="block text-xs font-semibold text-slate-600 uppercase mb-1.5">Estimated Investment Budget</label>
                        <select 
                          name="reiBudget"
                          value={formData.reiBudget}
                          onChange={handleInputChange}
                          className="w-full border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-blue-500 bg-white"
                        >
                          {["Under GHS 100k", "GHS 100k – 500k", "GHS 500k – 1M", "GHS 1M – 5M", "Above GHS 5M"].map(item => (
                            <option key={item} value={item}>{item}</option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-slate-600 uppercase mb-1.5">Investment Goals</label>
                      <textarea 
                        name="reiGoals"
                        value={formData.reiGoals}
                        onChange={handleInputChange}
                        rows={4}
                        placeholder="Tell us about your expected ROI, exit timeline, target locations in Ghana, or preferred joint venture structure..." 
                        className="w-full border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 resize-none"
                      />
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* STEP FINAL: PROJECT REQUIREMENTS */}
            {currentStep === 5 && (
              <div className="space-y-4">
                <div className="border-l-4 border-[#1E3A8A] pl-3">
                  <h3 className="text-lg font-bold text-slate-900">Project Requirements</h3>
                  <p className="text-xs text-slate-400 font-light mt-0.5">Supply final documentation and scheduling preferences.</p>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-600 uppercase mb-1.5">Do you have any of the following?</label>
                  {renderMultiSelect("finalDocuments", ["Land Documents", "Building Permit", "Existing Drawings", "BOQ", "Site Survey", "None"])}
                </div>

                {renderFileUpload("final", finalDocsFile, fileInputRef3, "Upload Supporting Documents")}

                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-600 uppercase mb-1.5">Preferred Start Date</label>
                    <div className="relative">
                      <input 
                        type="date" 
                        name="finalStartDate"
                        value={formData.finalStartDate}
                        onChange={handleInputChange}
                        className="w-full border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-600 uppercase mb-1.5">How urgently do you need this project?</label>
                    <select 
                      name="finalUrgency"
                      value={formData.finalUrgency}
                      onChange={handleInputChange}
                      className="w-full border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-blue-500 bg-white"
                    >
                      {["Immediately", "Within 1 Month", "Within 3 Months", "Within 6 Months", "Flexible"].map(item => (
                        <option key={item} value={item}>{item}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-600 uppercase mb-1.5">How did you hear about GeoBillio?</label>
                  <select 
                    name="finalHearAboutUs"
                    value={formData.finalHearAboutUs}
                    onChange={handleInputChange}
                    className="w-full border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-blue-500 bg-white"
                  >
                    {["Google Search", "Facebook", "Instagram", "TikTok", "Referral", "Previous Client", "Other"].map(item => (
                      <option key={item} value={item}>{item}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-600 uppercase mb-1.5">Anything else we should know?</label>
                  <textarea 
                    name="finalAdditionalInfo"
                    value={formData.finalAdditionalInfo}
                    onChange={handleInputChange}
                    rows={3}
                    placeholder="Enter any other comments or requests..." 
                    className="w-full border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 resize-none"
                  />
                </div>
              </div>
            )}

            {/* STEP 6: SUBMISSION SCREEN */}
            {currentStep === 6 && (
              <div className="space-y-6 py-4">
                {submitSuccess ? (
                  <motion.div 
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="text-center py-10 space-y-4"
                  >
                    <div className="mx-auto h-20 w-20 bg-emerald-100 rounded-full flex items-center justify-center text-emerald-600 shadow-md">
                      <Check className="h-10 w-10 animate-bounce" />
                    </div>
                    <div className="space-y-2">
                      <h4 className="text-2xl font-extrabold text-slate-900">Consultation Request Submitted!</h4>
                      <p className="text-slate-500 text-sm max-w-md mx-auto font-light leading-relaxed">
                        We have logged your project information. Our lead engineer and project management office will contact you through your preferred method shortly.
                      </p>
                    </div>
                    <div className="pt-6">
                      <Button
                        onClick={onClose}
                        className="bg-slate-900 hover:bg-slate-800 text-white rounded-xl px-8 py-3 text-sm font-semibold"
                      >
                        Close Window
                      </Button>
                    </div>
                  </motion.div>
                ) : saveSuccess ? (
                  <motion.div 
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="text-center py-10 space-y-4"
                  >
                    <div className="mx-auto h-20 w-20 bg-amber-100 rounded-full flex items-center justify-center text-amber-600 shadow-md">
                      <Save className="h-10 w-10" />
                    </div>
                    <div className="space-y-2">
                      <h4 className="text-2xl font-extrabold text-slate-900">Draft Saved Successfully!</h4>
                      <p className="text-slate-500 text-sm max-w-md mx-auto font-light leading-relaxed">
                        Your input has been cached locally in this browser. You can return later on this device to complete it.
                      </p>
                    </div>
                  </motion.div>
                ) : (
                  <div className="space-y-6">
                    <div className="bg-blue-50/50 border border-blue-100 rounded-3xl p-6 text-center space-y-4">
                      <div className="text-blue-900 font-extrabold text-xl">Thank you for choosing GeoBillio.</div>
                      
                      <p className="text-slate-600 text-sm max-w-lg mx-auto font-light leading-relaxed">
                        Our project team will review your requirements and contact you through your preferred communication channel.
                      </p>

                      <div className="border-t border-slate-200/60 pt-4 mt-2">
                        <div className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-3">Expected response time:</div>
                        <div className="grid grid-cols-3 gap-3 text-slate-700 max-w-md mx-auto">
                          <div className="bg-white p-3 rounded-2xl border border-slate-100 shadow-xs">
                            <div className="font-extrabold text-xs text-[#D1A23A]">WhatsApp</div>
                            <div className="text-xs font-semibold text-slate-600 mt-1">Same Day</div>
                          </div>
                          <div className="bg-white p-3 rounded-2xl border border-slate-100 shadow-xs">
                            <div className="font-extrabold text-xs text-[#1E3A8A]">Phone Call</div>
                            <div className="text-xs font-semibold text-slate-600 mt-1">Same Day</div>
                          </div>
                          <div className="bg-white p-3 rounded-2xl border border-slate-100 shadow-xs">
                            <div className="font-extrabold text-xs text-blue-600">Email</div>
                            <div className="text-xs font-semibold text-slate-600 mt-1">24 Hours</div>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="flex flex-col gap-3 max-w-md mx-auto pt-4">
                      <Button
                        onClick={() => handleSubmit()}
                        disabled={isSubmitting}
                        className="w-full bg-[#1E3A8A] hover:bg-blue-800 text-white font-bold py-4 rounded-xl shadow-md cursor-pointer text-sm flex items-center justify-center space-x-2"
                      >
                        {isSubmitting ? (
                          <span className="flex items-center space-x-2">
                            <span className="animate-spin h-4 w-4 border-2 border-white border-t-transparent rounded-full" />
                            <span>Sending Data...</span>
                          </span>
                        ) : (
                          <>
                            <Check className="h-4 w-4" />
                            <span>Submit Consultation Request</span>
                          </>
                        )}
                      </Button>

                      <div className="grid grid-cols-2 gap-3">
                        <Button
                          variant="outline"
                          onClick={handleSaveDraft}
                          className="border-slate-200 text-slate-700 hover:bg-slate-50 font-semibold py-3 rounded-xl text-xs flex items-center justify-center space-x-1.5 cursor-pointer"
                        >
                          <Save className="h-4 w-4 text-slate-500" />
                          <span>Save & Continue</span>
                        </Button>

                        <Button
                          variant="outline"
                          onClick={handleContactImmediately}
                          className="border-slate-200 text-slate-700 hover:bg-slate-50 font-semibold py-3 rounded-xl text-xs flex items-center justify-center space-x-1.5 cursor-pointer"
                        >
                          <PhoneCall className="h-4 w-4 text-[#D1A23A]" />
                          <span>Contact Us Now</span>
                        </Button>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Navigation Footer */}
      {currentStep < 6 && (
        <div className="flex justify-between items-center pt-6 border-t border-slate-100 mt-6 bg-white shrink-0">
          <div>
            {currentStep > 1 && (
              <Button
                variant="outline"
                onClick={handleBackStep}
                className="border-slate-200 text-slate-700 hover:bg-slate-50 rounded-xl px-5 py-2.5 text-sm font-semibold flex items-center space-x-2 cursor-pointer"
              >
                <ArrowLeft className="h-4 w-4" />
                <span>Back</span>
              </Button>
            )}
          </div>

          <Button
            onClick={handleNextStep}
            className="bg-[#1E3A8A] hover:bg-blue-800 text-white rounded-xl px-6 py-2.5 text-sm font-semibold flex items-center space-x-2 cursor-pointer shadow-sm shadow-[#1E3A8A]/10"
          >
            <span>{currentStep === 5 ? "Review Summary" : "Continue"}</span>
            <ArrowRight className="h-4 w-4" />
          </Button>
        </div>
      )}
    </div>
  );
}
