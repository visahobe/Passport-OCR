import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  FileText,
  Upload,
  Camera,
  RotateCcw,
  Printer,
  Download,
  CheckCircle2,
  AlertTriangle,
  Info,
  Sliders,
  Briefcase,
  Layers,
  MapPin,
  RefreshCw,
  Phone,
  User,
  Calendar,
  X,
  Sparkles,
  Search,
} from "lucide-react";
import { PassportData, ChecklistItem } from "./types";
import {
  samplePassports,
  defaultEmployeeChecklist,
  defaultEmployerChecklist,
} from "./data";
import { VisaChecklistPDF } from "./components/VisaChecklistPDF";

export default function App() {
  // Main Application State
  const [passportData, setPassportData] = useState<PassportData>(samplePassports[0]);
  const [employeeChecklist, setEmployeeChecklist] = useState<ChecklistItem[]>(defaultEmployeeChecklist);
  const [employerChecklist, setEmployerChecklist] = useState<ChecklistItem[]>(defaultEmployerChecklist);
  const [scannedImage, setScannedImage] = useState<string | null>(samplePassports[0].photoUrl);
  
  // Dashboard Status States
  const [activeTab, setActiveTab] = useState<"profile" | "passport" | "checklist" | "timeline">("profile");
  const [isScanning, setIsScanning] = useState(false);
  const [scanProgress, setScanProgress] = useState(0);
  const [ocrError, setOcrError] = useState<string | null>(null);
  const [isCameraActive, setIsCameraActive] = useState(false);
  const [notification, setNotification] = useState<{ type: "success" | "error" | "info"; message: string } | null>(null);
  
  // Camera WebRTC references
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  
  // PDF Preview scale adjustment
  const [previewScale, setPreviewScale] = useState(0.85);

  // Auto-dismiss notifications
  useEffect(() => {
    if (notification) {
      const timer = setTimeout(() => {
        setNotification(null);
      }, 5000);
      return () => clearTimeout(timer);
    }
  }, [notification]);

  // Clean up camera on unmount
  useEffect(() => {
    return () => {
      if (streamRef.current) {
        streamRef.current.getTracks().forEach(track => track.stop());
      }
    };
  }, []);

  // Update Dynamic Fields
  const handleFieldChange = (field: keyof PassportData, value: string) => {
    setPassportData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  // Checklist Actions
  const toggleEmployeeItem = (id: number) => {
    setEmployeeChecklist(prev =>
      prev.map(item => (item.id === id ? { ...item, checked: !item.checked } : item))
    );
  };

  const toggleEmployerItem = (id: number) => {
    setEmployerChecklist(prev =>
      prev.map(item => (item.id === id ? { ...item, checked: !item.checked } : item))
    );
  };

  const updateEmployeeRemark = (id: number, remark: string) => {
    setEmployeeChecklist(prev =>
      prev.map(item => (item.id === id ? { ...item, remarks: remark } : item))
    );
  };

  const updateEmployerRemark = (id: number, remark: string) => {
    setEmployerChecklist(prev =>
      prev.map(item => (item.id === id ? { ...item, remarks: remark } : item))
    );
  };

  // Real OCR Scanner Calling local express server backend
  const triggerRealOCR = async (base64Image: string, mimeType: string) => {
    setIsScanning(true);
    setScanProgress(15);
    setOcrError(null);

    const interval = setInterval(() => {
      setScanProgress(p => (p < 85 ? p + Math.floor(Math.random() * 10) + 2 : p));
    }, 300);

    try {
      const response = await fetch("/api/ocr", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ imageBase64: base64Image, mimeType }),
      });

      const result = await response.json();
      clearInterval(interval);
      setScanProgress(100);

      if (response.ok && result.success) {
        const extracted = result.data;
        
        // Generate a random ID for the newly scanned document
        const newEmployeeId = `SV-${new Date().toISOString().slice(2, 10).replace(/-/g, "")}-${Math.floor(100 + Math.random() * 900)}`;
        
        setPassportData({
          fullName: extracted.fullName || "UNKNOWN APPLICANT",
          passportNumber: extracted.passportNumber || "AXXXXXXXX",
          previousPassport: extracted.previousPassport || "",
          dateOfIssue: extracted.dateOfIssue || "",
          dateOfExpiry: extracted.dateOfExpiry || "",
          nationality: extracted.nationality || "Bangladeshi",
          personalNo: extracted.personalNo || "",
          placeOfIssue: extracted.placeOfIssue || "DIP/Dhaka",
          dateOfBirth: extracted.dateOfBirth || "",
          placeOfBirth: extracted.placeOfBirth || "",
          sex: extracted.sex || "Male",
          permanentAddress: extracted.permanentAddress || "",
          phone: "+8801700000000", // Default input
          employeeId: newEmployeeId,
          photoUrl: base64Image // Store the passport crop or uploaded image as profile photo
        });

        setNotification({
          type: "success",
          message: "Passport scanned successfully via Gemini-3.5 OCR Engine!"
        });
      } else {
        // If the key is missing or scanner failed, provide the mock fallback
        if (result.apiKeyMissing) {
          throw new Error("API_KEY_MISSING");
        } else {
          throw new Error(result.error || "Failed to scan passport biographical details.");
        }
      }
    } catch (err: any) {
      clearInterval(interval);
      
      if (err.message === "API_KEY_MISSING") {
        // Load default mock data for demonstration
        const fallback = samplePassports[0];
        setPassportData(fallback);
        setScannedImage(fallback.photoUrl);
        
        setNotification({
          type: "info",
          message: "API Key not set. We've loaded demo passport details so you can try the full dashboard!"
        });
      } else {
        setOcrError(err.message || "An unexpected error occurred during scan.");
        setNotification({
          type: "error",
          message: err.message || "Scan failed. Please adjust lighting and try again."
        });
      }
    } finally {
      setIsScanning(false);
      setScanProgress(0);
    }
  };

  // Upload Passport File handler
  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = () => {
      const base64 = reader.result as string;
      setScannedImage(base64);
      triggerRealOCR(base64, file.type);
    };
    reader.readAsDataURL(file);
  };

  // Simulate scanning of sample presets
  const handleSampleScan = (sample: PassportData) => {
    setIsScanning(true);
    setScanProgress(0);
    setOcrError(null);

    // Dynamic scanning visual countdown
    const interval = setInterval(() => {
      setScanProgress(p => {
        if (p >= 100) {
          clearInterval(interval);
          setPassportData(sample);
          setScannedImage(sample.photoUrl);
          setIsScanning(false);
          setNotification({
            type: "success",
            message: `Sample loaded: ${sample.fullName} scanning complete!`
          });
          return 0;
        }
        return p + 10;
      });
    }, 200);
  };

  // WebRTC Live Camera Functions
  const startCamera = async () => {
    setIsCameraActive(true);
    setOcrError(null);
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: "environment", width: { ideal: 1280 }, height: { ideal: 720 } }
      });
      streamRef.current = stream;
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
      }
    } catch (err: any) {
      console.error("Camera error:", err);
      setIsCameraActive(false);
      setNotification({
        type: "error",
        message: "Failed to access camera. Please allow camera permissions in browser settings."
      });
    }
  };

  const stopCamera = () => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach(track => track.stop());
      streamRef.current = null;
    }
    setIsCameraActive(false);
  };

  const captureSnapshot = () => {
    if (!videoRef.current) return;
    const canvas = document.createElement("canvas");
    canvas.width = videoRef.current.videoWidth || 800;
    canvas.height = videoRef.current.videoHeight || 600;
    const ctx = canvas.getContext("2d");
    if (ctx) {
      ctx.drawImage(videoRef.current, 0, 0, canvas.width, canvas.height);
      const base64 = canvas.toDataURL("image/jpeg");
      setScannedImage(base64);
      stopCamera();
      triggerRealOCR(base64, "image/jpeg");
    }
  };

  // PDF Export Trigger
  const downloadPDF = async () => {
    const html2pdf = (window as any).html2pdf;
    if (!html2pdf) {
      setNotification({
        type: "error",
        message: "PDF creation library is still loading. Please try again in a few seconds."
      });
      return;
    }

    const element = document.getElementById("printable-visa-checklist");
    if (!element) return;

    setNotification({
      type: "info",
      message: "Creating PDF document. Please wait..."
    });

    // Capture original state & convert oklch
    const originalStyles: Array<{ element: HTMLElement; content?: string; disabled?: boolean }> = [];

    // OKLCH to RGB formula helper (converts Tailwind v4 colors into standard RGB for html2canvas compatibility)
    const oklchToRgb = (lStr: string, cStr: string, hStr: string, aStr?: string): string => {
      let L = parseFloat(lStr);
      if (lStr.includes("%")) L = L / 100;
      const C = parseFloat(cStr);
      let H = parseFloat(hStr);
      if (isNaN(H)) H = 0;

      const hRad = (H * Math.PI) / 180;
      const a = C * Math.cos(hRad);
      const b = C * Math.sin(hRad);

      const l_ = L + 0.3963377774 * a + 0.2158037573 * b;
      const m_ = L - 0.1055613458 * a - 0.0638541728 * b;
      const s_ = L - 0.0894841775 * a - 1.291485548 * b;

      const lLin = l_ * l_ * l_;
      const mLin = m_ * m_ * m_;
      const sLin = s_ * s_ * s_;

      const r = +4.0767416621 * lLin - 3.3077115913 * mLin + 0.2309699292 * sLin;
      const g = -1.2684380046 * lLin + 2.6097574011 * mLin - 0.3413193965 * sLin;
      const b_ = -0.0041960863 * lLin - 0.7034186147 * mLin + 1.707614701 * sLin;

      const gamma = (c: number) => {
        if (c <= 0.0031308) return 12.92 * c;
        return 1.055 * Math.pow(c, 1 / 2.4) - 0.055;
      };

      const rByte = Math.max(0, Math.min(255, Math.round(gamma(r) * 255)));
      const gByte = Math.max(0, Math.min(255, Math.round(gamma(g) * 255)));
      const bByte = Math.max(0, Math.min(255, Math.round(gamma(b_) * 255)));

      if (aStr) {
        let alpha = parseFloat(aStr);
        if (aStr.endsWith("%")) {
          alpha = parseFloat(aStr) / 100;
        }
        return `rgba(${rByte}, ${gByte}, ${bByte}, ${alpha})`;
      }
      return `rgb(${rByte}, ${gByte}, ${bByte})`;
    };

    const convertOklchStylesheets = async () => {
      // 1. Process <style> tags
      const styleTags = Array.from(document.querySelectorAll("style"));
      for (const style of styleTags) {
        const originalText = style.textContent;
        if (originalText && originalText.includes("oklch")) {
          originalStyles.push({ element: style, content: originalText });
          const convertedText = originalText.replace(
            /oklch\(\s*([0-9.%]+)[\s,]+([0-9.%]+)[\s,]+([0-9.%]+)(?:\s*[\s/,]+\s*([0-9.%]+))?\s*\)/g,
            (match, l, c, h, a) => {
              try {
                return oklchToRgb(l, c, h, a);
              } catch (e) {
                console.error("Failed to convert oklch:", match, e);
                return "rgb(128, 128, 128)";
              }
            }
          );
          style.textContent = convertedText;
        }
      }

      // 2. Process <link rel="stylesheet"> tags
      const linkTags = Array.from(document.querySelectorAll("link[rel='stylesheet']")) as HTMLLinkElement[];
      for (const link of linkTags) {
        try {
          const response = await fetch(link.href);
          if (response.ok) {
            const cssText = await response.text();
            if (cssText.includes("oklch")) {
              originalStyles.push({ element: link, disabled: link.disabled });
              link.disabled = true;

              const convertedText = cssText.replace(
                /oklch\(\s*([0-9.%]+)[\s,]+([0-9.%]+)[\s,]+([0-9.%]+)(?:\s*[\s/,]+\s*([0-9.%]+))?\s*\)/g,
                (match, l, c, h, a) => {
                  try {
                    return oklchToRgb(l, c, h, a);
                  } catch (e) {
                    console.error("Failed to convert oklch:", match, e);
                    return "rgb(128, 128, 128)";
                  }
                }
              );

              const tempStyle = document.createElement("style");
              tempStyle.setAttribute("data-temp-oklch-fix", "true");
              tempStyle.textContent = convertedText;
              document.head.appendChild(tempStyle);
              originalStyles.push({ element: tempStyle });
            }
          }
        } catch (err) {
          console.warn("Could not process link stylesheet:", link.href, err);
        }
      }

      // 3. Process inline style attributes on printable children
      const elements = element.querySelectorAll("*") || [];
      elements.forEach((el: any) => {
        const styleAttr = el.getAttribute("style");
        if (styleAttr && styleAttr.includes("oklch")) {
          originalStyles.push({ element: el, content: styleAttr });
          const convertedStyle = styleAttr.replace(
            /oklch\(\s*([0-9.%]+)[\s,]+([0-9.%]+)[\s,]+([0-9.%]+)(?:\s*[\s/,]+\s*([0-9.%]+))?\s*\)/g,
            (match: string, l: string, c: string, h: string, a: string) => {
              try {
                return oklchToRgb(l, c, h, a);
              } catch (e) {
                return "rgb(128, 128, 128)";
              }
            }
          );
          el.setAttribute("style", convertedStyle);
        }
      });
    };

    const restoreOklchStylesheets = () => {
      for (const style of originalStyles) {
        if (style.element instanceof HTMLStyleElement) {
          if (style.element.hasAttribute("data-temp-oklch-fix")) {
            style.element.remove();
          } else if (style.content !== undefined) {
            style.element.textContent = style.content;
          }
        } else if (style.element instanceof HTMLLinkElement) {
          style.element.disabled = style.disabled || false;
        } else if (style.element instanceof HTMLElement) {
          if (style.content !== undefined) {
            style.element.setAttribute("style", style.content);
          }
        }
      }
    };

    try {
      // Convert OKLCH rules to standard RGB
      await convertOklchStylesheets();

      const opt = {
        margin: 0,
        filename: `Serbia_Visa_Checklist_${passportData.passportNumber || "Document"}.pdf`,
        image: { type: "jpeg", quality: 0.98 },
        html2canvas: { scale: 2.5, useCORS: true, letterRendering: true },
        jsPDF: { unit: "mm", format: "a4", orientation: "portrait" }
      };

      await html2pdf().from(element).set(opt).save();

      setNotification({
        type: "success",
        message: "PDF downloaded successfully!"
      });
    } catch (err: any) {
      console.error("PDF generation failed:", err);
      setNotification({
        type: "error",
        message: "Failed to compile PDF. Try using the browser Print button."
      });
    } finally {
      // Restore original styles
      restoreOklchStylesheets();
    }
  };

  // Browser Print trigger
  const printDocument = () => {
    window.print();
  };

  // Reset to original State
  const resetAllData = () => {
    setPassportData(samplePassports[0]);
    setScannedImage(samplePassports[0].photoUrl);
    setEmployeeChecklist(defaultEmployeeChecklist);
    setEmployerChecklist(defaultEmployerChecklist);
    setOcrError(null);
    setNotification({
      type: "info",
      message: "Dashboard reset to original default state."
    });
  };

  return (
    <div className="min-h-screen bg-slate-900 text-slate-100 flex flex-col font-sans selection:bg-teal-500 selection:text-white">
      {/* Top Banner Navigation & Brand */}
      <header className="bg-[#053c2a] border-b border-[#ffd700]/30 shadow-md flex-shrink-0">
        <div className="max-w-7xl mx-auto px-4 py-3 sm:px-6 lg:px-8 flex flex-col sm:flex-row justify-between items-center gap-3">
          {/* Logo brand */}
          <div className="flex items-center gap-3">
            <div className="bg-[#ffd700] p-1.5 rounded-md text-emerald-950 font-bold flex items-center justify-center shadow-lg">
              <span className="text-xl">🇧🇩</span>
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-lg font-bold tracking-tight text-[#ffd700] uppercase">Bangladesh Passport OCR</h1>
                <span className="bg-[#ffd700]/15 text-[#ffd700] text-[9px] px-2 py-0.5 rounded-full font-bold uppercase tracking-widest border border-[#ffd700]/30">v3.5 Flash</span>
              </div>
              <p className="text-[10px] text-emerald-200/80 tracking-wide">Serbia Work Visa Document Checklist & Dynamic Refinement</p>
            </div>
          </div>

          {/* Quick Stats or Actions */}
          <div className="flex items-center gap-2 flex-wrap">
            <button
              onClick={resetAllData}
              className="px-3 py-1.5 bg-emerald-800/50 hover:bg-emerald-800 text-emerald-200 rounded text-xs font-semibold flex items-center gap-1.5 border border-emerald-700 transition"
              id="btn-reset-data"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Reset Dashboard
            </button>
            <div className="h-5 w-px bg-emerald-800/50"></div>
            <div className="flex items-center gap-1.5 text-xs text-emerald-200 bg-emerald-950/80 px-3 py-1.5 rounded border border-emerald-800">
              <Sparkles className="w-3.5 h-[#ffd700]" />
              <span className="font-semibold text-emerald-100">OCR status:</span>
              <span className="text-[#ffd700]">Gemini-3.5 Online</span>
            </div>
          </div>
        </div>
      </header>

      {/* Main Container Wrapper */}
      <main className="flex-grow max-w-[1600px] w-full mx-auto p-4 lg:p-6 grid grid-cols-1 lg:grid-cols-12 gap-6 overflow-hidden">
        
        {/* Left Hand: Scanner and Refinement Panel (7 cols) */}
        <section className="lg:col-span-7 flex flex-col gap-6" id="dashboard-main-view">
          
          {/* Passport Scanner Core Interface */}
          <div className="bg-slate-800 border border-slate-700 rounded-xl p-4 shadow-xl relative overflow-hidden">
            <h2 className="text-sm font-bold text-[#ffd700] uppercase tracking-wider mb-3 flex items-center gap-2">
              <Search className="w-4 h-4 text-[#ffd700]" />
              1. SCAN & ACQUIRE BANGLADESH PASSPORT BIODATA
            </h2>

            {/* Scanning Laser Line effect */}
            {isScanning && (
              <div className="absolute inset-x-0 top-0 bottom-0 pointer-events-none z-10 overflow-hidden bg-emerald-500/5">
                <motion.div
                  initial={{ top: "0%" }}
                  animate={{ top: "100%" }}
                  transition={{
                    repeat: Infinity,
                    repeatType: "reverse",
                    duration: 1.5,
                    ease: "easeInOut",
                  }}
                  className="absolute left-0 right-0 h-1 bg-gradient-to-r from-transparent via-emerald-400 to-transparent shadow-[0_0_15px_rgba(52,211,153,0.8)]"
                />
              </div>
            )}

            {/* Main scanner container */}
            <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
              
              {/* Box A: Upload file or Camera preview (7 cols) */}
              <div className="md:col-span-7">
                {isCameraActive ? (
                  // Webcam Stream View
                  <div className="relative aspect-video rounded-lg border-2 border-dashed border-emerald-500 overflow-hidden bg-black flex flex-col justify-end">
                    <video
                      ref={videoRef}
                      autoPlay
                      playsInline
                      className="absolute inset-0 w-full h-full object-cover"
                    />
                    <div className="relative z-10 p-3 bg-gradient-to-t from-black via-black/40 to-transparent flex justify-between items-center">
                      <button
                        onClick={stopCamera}
                        className="px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-white rounded text-xs font-semibold"
                      >
                        Cancel
                      </button>
                      <button
                        onClick={captureSnapshot}
                        className="px-4 py-2 bg-[#ffd700] hover:bg-[#ffd700]/90 text-slate-900 rounded-md text-xs font-bold flex items-center gap-1.5 shadow-lg shadow-[#ffd700]/20"
                      >
                        <Camera className="w-4 h-4" />
                        Take Photo & Scan
                      </button>
                    </div>
                  </div>
                ) : (
                  // Upload & Drag-and-drop Area
                  <label className="relative flex flex-col items-center justify-center aspect-video rounded-lg border-2 border-dashed border-slate-600 hover:border-[#ffd700] bg-slate-900/60 hover:bg-slate-900/90 transition cursor-pointer group overflow-hidden">
                    {scannedImage ? (
                      <div className="relative w-full h-full">
                        <img
                          src={scannedImage}
                          alt="Scanned Passport"
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-contain p-2"
                        />
                        <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition flex flex-col items-center justify-center text-xs">
                          <Upload className="w-8 h-8 text-[#ffd700] mb-2" />
                          <span className="font-bold text-[#ffd700]">Upload different passport image</span>
                          <span className="text-[10px] text-slate-400 mt-1">JPEG, PNG up to 10MB</span>
                        </div>
                      </div>
                    ) : (
                      <div className="text-center p-4">
                        <Upload className="w-10 h-10 text-slate-500 group-hover:text-[#ffd700] mx-auto mb-2 transition" />
                        <span className="block text-xs font-bold text-slate-300 group-hover:text-white transition">
                          Drag & drop or Click to upload passport
                        </span>
                        <span className="block text-[10px] text-slate-500 mt-1">
                          Accepts biographical Page 1 or Page 2
                        </span>
                      </div>
                    )}
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleFileUpload}
                      className="hidden"
                    />
                  </label>
                )}
              </div>

              {/* Box B: Scan presets or direct actions (5 cols) */}
              <div className="md:col-span-5 flex flex-col justify-between gap-3 bg-slate-900/40 p-3 rounded-lg border border-slate-700/50">
                <div>
                  <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">
                    Scanning Options
                  </h3>
                  <div className="flex flex-col gap-2">
                    {/* Live Camera toggle */}
                    <button
                      onClick={isCameraActive ? stopCamera : startCamera}
                      className={`w-full py-2 px-3 rounded text-xs font-bold flex items-center justify-center gap-1.5 transition ${
                        isCameraActive
                          ? "bg-rose-600 hover:bg-rose-700 text-white"
                          : "bg-emerald-600 hover:bg-emerald-700 text-white"
                      }`}
                    >
                      <Camera className="w-4 h-4" />
                      {isCameraActive ? "Close Camera Preview" : "Capture via Webcam"}
                    </button>

                    {ocrError && (
                      <div className="p-2 bg-rose-950/50 border border-rose-800 text-rose-300 rounded text-[10px] flex items-start gap-1">
                        <AlertTriangle className="w-3.5 h-3.5 flex-shrink-0 text-rose-400 mt-0.5" />
                        <span>{ocrError}</span>
                      </div>
                    )}
                  </div>
                </div>

                {/* Instant Sample Selectors */}
                <div>
                  <div className="flex justify-between items-center mb-1.5">
                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                      Test Passport Presets
                    </span>
                    <span className="text-[9px] text-[#ffd700] bg-[#ffd700]/10 px-1.5 py-0.2 rounded font-mono">
                      No key needed
                    </span>
                  </div>
                  <div className="flex flex-col gap-1.5">
                    {samplePassports.map((sample) => (
                      <button
                        key={sample.passportNumber}
                        disabled={isScanning}
                        onClick={() => handleSampleScan(sample)}
                        className={`p-2 rounded border text-left text-xs transition relative overflow-hidden group ${
                          passportData.passportNumber === sample.passportNumber
                            ? "bg-slate-800 border-[#ffd700] text-white"
                            : "bg-slate-950 hover:bg-slate-900 border-slate-800 text-slate-300"
                        }`}
                      >
                        <div className="font-bold flex justify-between items-center">
                          <span>{sample.fullName}</span>
                          <span className="text-[8px] opacity-60 font-mono text-[#ffd700]">
                            {sample.passportNumber}
                          </span>
                        </div>
                        <div className="text-[9px] text-slate-400 mt-0.5 font-mono truncate">
                          {sample.placeOfBirth} • {sample.sex}
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Scan Progress Bar */}
            {isScanning && (
              <div className="mt-3 bg-slate-900 rounded-full h-2.5 overflow-hidden border border-slate-700">
                <div
                  className="bg-emerald-500 h-full rounded-full transition-all duration-300 shadow-[0_0_8px_rgba(52,211,153,0.6)]"
                  style={{ width: `${scanProgress}%` }}
                />
              </div>
            )}
          </div>

          {/* Dynamic Refinement Control Panels (Dashboard) */}
          <div className="bg-slate-800 border border-slate-700 rounded-xl shadow-xl flex-grow flex flex-col overflow-hidden">
            
            {/* Panel Tabs */}
            <div className="bg-slate-900/60 border-b border-slate-700 flex flex-wrap text-xs">
              <button
                onClick={() => setActiveTab("profile")}
                className={`px-4 py-3 font-bold flex items-center gap-1.5 border-b-2 transition uppercase ${
                  activeTab === "profile"
                    ? "border-[#ffd700] text-[#ffd700] bg-slate-800/40"
                    : "border-transparent text-slate-400 hover:text-slate-200"
                }`}
              >
                <User className="w-3.5 h-3.5" />
                Biographical info
              </button>
              <button
                onClick={() => setActiveTab("passport")}
                className={`px-4 py-3 font-bold flex items-center gap-1.5 border-b-2 transition uppercase ${
                  activeTab === "passport"
                    ? "border-[#ffd700] text-[#ffd700] bg-slate-800/40"
                    : "border-transparent text-slate-400 hover:text-slate-200"
                }`}
              >
                <FileText className="w-3.5 h-3.5" />
                Passport details
              </button>
              <button
                onClick={() => setActiveTab("checklist")}
                className={`px-4 py-3 font-bold flex items-center gap-1.5 border-b-2 transition uppercase ${
                  activeTab === "checklist"
                    ? "border-[#ffd700] text-[#ffd700] bg-slate-800/40"
                    : "border-transparent text-slate-400 hover:text-slate-200"
                }`}
              >
                <CheckCircle2 className="w-3.5 h-3.5" />
                Visa checklists
              </button>
              <button
                onClick={() => setActiveTab("timeline")}
                className={`px-4 py-3 font-bold flex items-center gap-1.5 border-b-2 transition uppercase ${
                  activeTab === "timeline"
                    ? "border-[#ffd700] text-[#ffd700] bg-slate-800/40"
                    : "border-transparent text-slate-400 hover:text-slate-200"
                }`}
              >
                <Sliders className="w-3.5 h-3.5" />
                Serbia Process Guide
              </button>
            </div>

            {/* Tab Contents */}
            <div className="p-5 flex-grow overflow-y-auto max-h-[450px]">
              <AnimatePresence mode="wait">
                {activeTab === "profile" && (
                  <motion.div
                    key="profile"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="grid grid-cols-1 md:grid-cols-2 gap-4"
                  >
                    <div>
                      <label className="block text-[11px] font-bold text-slate-400 uppercase tracking-wide mb-1">
                        Full Name (In Passport English)
                      </label>
                      <input
                        type="text"
                        value={passportData.fullName}
                        onChange={(e) => handleFieldChange("fullName", e.target.value)}
                        className="w-full bg-slate-900 border border-slate-700 focus:border-[#ffd700] rounded p-2 text-sm text-white font-semibold outline-none"
                      />
                    </div>

                    <div>
                      <label className="block text-[11px] font-bold text-slate-400 uppercase tracking-wide mb-1">
                        Gender / Sex
                      </label>
                      <select
                        value={passportData.sex}
                        onChange={(e) => handleFieldChange("sex", e.target.value)}
                        className="w-full bg-slate-900 border border-slate-700 focus:border-[#ffd700] rounded p-2 text-sm text-white font-semibold outline-none"
                      >
                        <option value="Male">MALE</option>
                        <option value="Female">FEMALE</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-[11px] font-bold text-slate-400 uppercase tracking-wide mb-1">
                        Date of Birth
                      </label>
                      <input
                        type="text"
                        value={passportData.dateOfBirth}
                        placeholder="e.g. 20 Dec 1978"
                        onChange={(e) => handleFieldChange("dateOfBirth", e.target.value)}
                        className="w-full bg-slate-900 border border-slate-700 focus:border-[#ffd700] rounded p-2 text-sm text-white font-semibold outline-none"
                      />
                    </div>

                    <div>
                      <label className="block text-[11px] font-bold text-slate-400 uppercase tracking-wide mb-1">
                        Place of Birth (District)
                      </label>
                      <input
                        type="text"
                        value={passportData.placeOfBirth}
                        onChange={(e) => handleFieldChange("placeOfBirth", e.target.value)}
                        className="w-full bg-slate-900 border border-slate-700 focus:border-[#ffd700] rounded p-2 text-sm text-white font-semibold outline-none"
                      />
                    </div>

                    <div className="md:col-span-2">
                      <label className="block text-[11px] font-bold text-slate-400 uppercase tracking-wide mb-1">
                        Permanent Address (As found on back page)
                      </label>
                      <textarea
                        rows={3}
                        value={passportData.permanentAddress}
                        onChange={(e) => handleFieldChange("permanentAddress", e.target.value)}
                        className="w-full bg-slate-900 border border-slate-700 focus:border-[#ffd700] rounded p-2 text-xs text-white font-semibold outline-none resize-none leading-relaxed"
                      />
                    </div>

                    <div>
                      <label className="block text-[11px] font-bold text-slate-400 uppercase tracking-wide mb-1">
                        Applicant Phone
                      </label>
                      <input
                        type="text"
                        value={passportData.phone}
                        onChange={(e) => handleFieldChange("phone", e.target.value)}
                        className="w-full bg-slate-900 border border-slate-700 focus:border-[#ffd700] rounded p-2 text-sm text-white font-semibold outline-none"
                      />
                    </div>

                    <div>
                      <label className="block text-[11px] font-bold text-slate-400 uppercase tracking-wide mb-1">
                        Dynamic Profile Avatar (Image URL)
                      </label>
                      <input
                        type="text"
                        value={passportData.photoUrl}
                        onChange={(e) => handleFieldChange("photoUrl", e.target.value)}
                        className="w-full bg-slate-900 border border-slate-700 focus:border-[#ffd700] rounded p-2 text-xs text-white font-semibold outline-none font-mono"
                      />
                    </div>
                  </motion.div>
                )}

                {activeTab === "passport" && (
                  <motion.div
                    key="passport"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="grid grid-cols-1 md:grid-cols-2 gap-4"
                  >
                    <div>
                      <label className="block text-[11px] font-bold text-slate-400 uppercase tracking-wide mb-1">
                        Passport Number
                      </label>
                      <input
                        type="text"
                        value={passportData.passportNumber}
                        onChange={(e) => handleFieldChange("passportNumber", e.target.value)}
                        className="w-full bg-slate-900 border border-slate-700 focus:border-[#ffd700] rounded p-2 text-sm text-white font-semibold outline-none uppercase font-mono"
                      />
                    </div>

                    <div>
                      <label className="block text-[11px] font-bold text-slate-400 uppercase tracking-wide mb-1">
                        Previous Passport Number
                      </label>
                      <input
                        type="text"
                        value={passportData.previousPassport}
                        placeholder="e.g. A16880270 or leave empty"
                        onChange={(e) => handleFieldChange("previousPassport", e.target.value)}
                        className="w-full bg-slate-900 border border-slate-700 focus:border-[#ffd700] rounded p-2 text-sm text-white font-semibold outline-none uppercase font-mono"
                      />
                    </div>

                    <div>
                      <label className="block text-[11px] font-bold text-slate-400 uppercase tracking-wide mb-1">
                        Date of Issue
                      </label>
                      <input
                        type="text"
                        value={passportData.dateOfIssue}
                        placeholder="e.g. 09 Jun 2026"
                        onChange={(e) => handleFieldChange("dateOfIssue", e.target.value)}
                        className="w-full bg-slate-900 border border-slate-700 focus:border-[#ffd700] rounded p-2 text-sm text-white font-semibold outline-none"
                      />
                    </div>

                    <div>
                      <label className="block text-[11px] font-bold text-slate-400 uppercase tracking-wide mb-1">
                        Date of Expiry
                      </label>
                      <input
                        type="text"
                        value={passportData.dateOfExpiry}
                        placeholder="e.g. 08 Jun 2036"
                        onChange={(e) => handleFieldChange("dateOfExpiry", e.target.value)}
                        className="w-full bg-slate-900 border border-slate-700 focus:border-[#ffd700] rounded p-2 text-sm text-white font-semibold outline-none"
                      />
                    </div>

                    <div>
                      <label className="block text-[11px] font-bold text-slate-400 uppercase tracking-wide mb-1">
                        Personal / National ID (NID) No
                      </label>
                      <input
                        type="text"
                        value={passportData.personalNo}
                        placeholder="e.g. 8278864395"
                        onChange={(e) => handleFieldChange("personalNo", e.target.value)}
                        className="w-full bg-slate-900 border border-slate-700 focus:border-[#ffd700] rounded p-2 text-sm text-white font-semibold outline-none font-mono"
                      />
                    </div>

                    <div>
                      <label className="block text-[11px] font-bold text-slate-400 uppercase tracking-wide mb-1">
                        Place of Issue
                      </label>
                      <input
                        type="text"
                        value={passportData.placeOfIssue}
                        onChange={(e) => handleFieldChange("placeOfIssue", e.target.value)}
                        className="w-full bg-slate-900 border border-slate-700 focus:border-[#ffd700] rounded p-2 text-sm text-white font-semibold outline-none uppercase"
                      />
                    </div>

                    <div>
                      <label className="block text-[11px] font-bold text-slate-400 uppercase tracking-wide mb-1">
                        Serbia Company Assigned ID
                      </label>
                      <input
                        type="text"
                        value={passportData.employeeId}
                        onChange={(e) => handleFieldChange("employeeId", e.target.value)}
                        className="w-full bg-slate-900 border border-slate-700 focus:border-[#ffd700] rounded p-2 text-sm text-[#ffd700] font-bold outline-none font-mono"
                      />
                    </div>

                    <div>
                      <label className="block text-[11px] font-bold text-slate-400 uppercase tracking-wide mb-1">
                        Nationality
                      </label>
                      <input
                        type="text"
                        value={passportData.nationality}
                        onChange={(e) => handleFieldChange("nationality", e.target.value)}
                        className="w-full bg-slate-900 border border-slate-700 focus:border-[#ffd700] rounded p-2 text-sm text-white font-semibold outline-none"
                      />
                    </div>
                  </motion.div>
                )}

                {activeTab === "checklist" && (
                  <motion.div
                    key="checklist"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="flex flex-col gap-6"
                  >
                    {/* Employee checklist controls */}
                    <div>
                      <h4 className="text-xs font-bold text-emerald-400 border-b border-slate-700 pb-1.5 mb-3 flex items-center justify-between">
                        <span>EMPLOYEE DOCUMENTS CHECKS</span>
                        <span className="text-[10px] text-slate-400 normal-case font-normal">
                          {employeeChecklist.filter(c => c.checked).length} of {employeeChecklist.length} ready
                        </span>
                      </h4>
                      <div className="space-y-2">
                        {employeeChecklist.map((item) => (
                          <div
                            key={item.id}
                            className="bg-slate-900/60 p-2 rounded border border-slate-800 flex items-center justify-between gap-3 text-xs"
                          >
                            <label className="flex items-center gap-2.5 cursor-pointer flex-grow select-none">
                              <input
                                type="checkbox"
                                checked={item.checked}
                                onChange={() => toggleEmployeeItem(item.id)}
                                className="w-4 h-4 rounded border-slate-700 text-emerald-500 focus:ring-emerald-500 cursor-pointer accent-emerald-500"
                              />
                              <div>
                                <span className="font-semibold text-slate-200 block">{item.name}</span>
                              </div>
                            </label>
                            <input
                              type="text"
                              value={item.remarks}
                              onChange={(e) => updateEmployeeRemark(item.id, e.target.value)}
                              placeholder="Add remarks..."
                              className="bg-slate-950 border border-slate-800 focus:border-emerald-500 rounded px-2 py-1 text-[11px] text-slate-300 outline-none w-44"
                            />
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Employer checklist controls */}
                    <div>
                      <h4 className="text-xs font-bold text-rose-400 border-b border-slate-700 pb-1.5 mb-3 flex items-center justify-between">
                        <span>EMPLOYER DOCUMENTS CHECKS</span>
                        <span className="text-[10px] text-slate-400 normal-case font-normal">
                          {employerChecklist.filter(c => c.checked).length} of {employerChecklist.length} ready
                        </span>
                      </h4>
                      <div className="space-y-2">
                        {employerChecklist.map((item) => (
                          <div
                            key={item.id}
                            className="bg-slate-900/60 p-2 rounded border border-slate-800 flex items-center justify-between gap-3 text-xs"
                          >
                            <label className="flex items-center gap-2.5 cursor-pointer flex-grow select-none">
                              <input
                                type="checkbox"
                                checked={item.checked}
                                onChange={() => toggleEmployerItem(item.id)}
                                className="w-4 h-4 rounded border-slate-700 text-rose-500 focus:ring-rose-500 cursor-pointer accent-rose-500"
                              />
                              <div>
                                <span className="font-semibold text-slate-200 block">{item.name}</span>
                              </div>
                            </label>
                            <input
                              type="text"
                              value={item.remarks}
                              onChange={(e) => updateEmployerRemark(item.id, e.target.value)}
                              placeholder="Add remarks..."
                              className="bg-slate-950 border border-slate-800 focus:border-rose-500 rounded px-2 py-1 text-[11px] text-slate-300 outline-none w-44"
                            />
                          </div>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                )}

                {activeTab === "timeline" && (
                  <motion.div
                    key="timeline"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="flex flex-col gap-3"
                  >
                    <p className="text-xs text-slate-400 mb-2 leading-relaxed">
                      Below is the exact 10-step visa sequence that is dynamically represented on the bottom timeline of the generated Serbia Work Visa document. Customize the labels if you are instructing candidate workflows.
                    </p>
                    {[
                      "1. Receive Work Permit (National Employment Service)",
                      "2. Apply for D Visa (At Serbian Embassy / Online portal)",
                      "3. Enter Serbia (Belgrade Border Customs Controls)",
                      "4. Register Temporary Residence Permit (TRP Within 30 Days)",
                      "5. Get Health Insurance (Serbian State or Private)",
                      "6. Register Local Police (White Card within 24 hours)",
                      "7. Get Tax Number (PIB Belgrade District)",
                      "8. Open Bank Account (RSD / EUR Currency accounts)",
                      "9. Social Security Registration (PIO Fund Employer Registry)",
                      "10. Start Legal Employment (Work contract execution)",
                    ].map((stepText, idx) => (
                      <div key={idx} className="flex items-center gap-3 p-2 bg-slate-900/40 rounded border border-slate-800/80 text-xs">
                        <span className="w-6 h-6 rounded-full bg-slate-800 font-bold flex items-center justify-center text-[#ffd700] border border-slate-700">
                          {idx + 1}
                        </span>
                        <span className="font-medium text-slate-200">{stepText}</span>
                      </div>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Dashboard Bottom Actions panel */}
            <div className="bg-slate-900 border-t border-slate-700 p-4 flex flex-col sm:flex-row justify-between items-center gap-3">
              <div className="flex items-center gap-1.5 text-xs text-slate-400">
                <Info className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                <span>Adjusting details updates the A4 live template on the right.</span>
              </div>
              
              {/* PDF Action Triggers */}
              <div className="flex gap-2 w-full sm:w-auto" id="dashboard-controls">
                <button
                  onClick={printDocument}
                  className="flex-1 sm:flex-none px-4 py-2 bg-slate-700 hover:bg-slate-600 text-white rounded font-semibold text-xs flex items-center justify-center gap-2 transition"
                >
                  <Printer className="w-4 h-4" />
                  Print / Save PDF
                </button>
                <button
                  onClick={downloadPDF}
                  className="flex-1 sm:flex-none px-4 py-2 bg-[#ffd700] hover:bg-[#ffd700]/90 text-slate-950 font-bold rounded text-xs flex items-center justify-center gap-2 transition shadow-lg shadow-[#ffd700]/10"
                >
                  <Download className="w-4 h-4" />
                  Auto-Compile PDF
                </button>
              </div>
            </div>

          </div>

        </section>

        {/* Right Hand: A4 Document Live PDF Preview (5 cols) */}
        <section className="lg:col-span-5 flex flex-col" id="preview-panel">
          <div className="flex items-center justify-between border-b border-slate-700 pb-3 mb-3 flex-shrink-0">
            <h2 className="text-sm font-bold text-[#ffd700] uppercase tracking-wider flex items-center gap-2">
              <Layers className="w-4 h-4 text-[#ffd700]" />
              2. LIVE A4 DOCUMENT PRINT PREVIEW
            </h2>

            {/* Preview scaling options */}
            <div className="flex items-center gap-1">
              <span className="text-[10px] text-slate-400 mr-2 uppercase font-bold">Zoom:</span>
              <button
                onClick={() => setPreviewScale(Math.max(0.5, previewScale - 0.05))}
                className="w-7 h-7 bg-slate-800 hover:bg-slate-700 text-white rounded flex items-center justify-center text-sm font-bold"
              >
                -
              </button>
              <span className="text-xs font-mono w-10 text-center font-bold">
                {Math.round(previewScale * 100)}%
              </span>
              <button
                onClick={() => setPreviewScale(Math.min(1.2, previewScale + 0.05))}
                className="w-7 h-7 bg-slate-800 hover:bg-slate-700 text-white rounded flex items-center justify-center text-sm font-bold"
              >
                +
              </button>
            </div>
          </div>

          {/* Scale container wrapping the pixel perfect components */}
          <div className="flex-grow bg-slate-950/60 rounded-xl border border-slate-800 p-4 flex justify-center items-start overflow-auto h-[600px] shadow-inner select-none relative">
            <div
              id="printable-container"
              style={{
                transform: `scale(${previewScale})`,
                transformOrigin: "top center",
                width: "210mm",
                height: "auto",
                transition: "transform 0.15s ease-out",
              }}
              className="origin-top"
            >
              <VisaChecklistPDF
                passportData={passportData}
                employeeChecklist={employeeChecklist}
                employerChecklist={employerChecklist}
              />
            </div>
          </div>
        </section>

      </main>

      {/* Dynamic Popups Notifications */}
      <AnimatePresence>
        {notification && (
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            className="fixed bottom-6 right-6 z-50 max-w-sm rounded-lg shadow-2xl p-4 border text-sm flex gap-3 backdrop-blur-md"
            style={{
              backgroundColor:
                notification.type === "success"
                  ? "rgba(6, 78, 59, 0.95)"
                  : notification.type === "info"
                  ? "rgba(30, 41, 59, 0.95)"
                  : "rgba(153, 27, 27, 0.95)",
              borderColor:
                notification.type === "success"
                  ? "#10b981"
                  : notification.type === "info"
                  ? "#ffd700"
                  : "#f43f5e",
              color: "#ffffff"
            }}
          >
            <div className="text-lg">
              {notification.type === "success" ? (
                <CheckCircle2 className="w-5 h-5 text-emerald-400" />
              ) : notification.type === "info" ? (
                <Info className="w-5 h-5 text-[#ffd700]" />
              ) : (
                <AlertTriangle className="w-5 h-5 text-rose-400" />
              )}
            </div>
            <div className="flex-grow">
              <h5 className="font-bold text-xs uppercase tracking-wide">
                {notification.type === "success" ? "Operation Success" : "Notification"}
              </h5>
              <p className="text-xs text-white/90 mt-0.5 leading-relaxed">{notification.message}</p>
            </div>
            <button onClick={() => setNotification(null)} className="text-white/60 hover:text-white self-start">
              <X className="w-4 h-4" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
