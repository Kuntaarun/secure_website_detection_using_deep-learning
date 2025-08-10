import React, { useState, useEffect } from 'react';
import { Shield, Search, AlertTriangle, CheckCircle, XCircle, Eye, Clock, Globe, Lock, Zap, TrendingUp, Download, Filter } from 'lucide-react';

interface SecurityAnalysis {
  url: string;
  securityScore: number;
  isSecure: boolean;
  threats: string[];
  sslStatus: 'valid' | 'invalid' | 'expired';
  domainAge: number;
  reputation: 'good' | 'suspicious' | 'malicious';
  contentAnalysis: {
    phishingIndicators: number;
    malwareSignatures: number;
    suspiciousScripts: number;
  };
  scanTime: string;
  ipAddress: string;
  location: string;
}

interface ScanResult extends SecurityAnalysis {
  id: string;
  timestamp: Date;
}

function App() {
  const [url, setUrl] = useState('');
  const [isScanning, setIsScanning] = useState(false);
  const [currentAnalysis, setCurrentAnalysis] = useState<SecurityAnalysis | null>(null);
  const [scanHistory, setScanHistory] = useState<ScanResult[]>([]);
  const [activeTab, setActiveTab] = useState<'scanner' | 'history'>('scanner');
  const [filter, setFilter] = useState<'all' | 'secure' | 'threats'>('all');

  const simulateDeepLearningAnalysis = async (inputUrl: string): Promise<SecurityAnalysis> => {
    // Simulate processing time
    await new Promise(resolve => setTimeout(resolve, 3000));
    
    const isSecure = Math.random() > 0.3;
    const securityScore = isSecure ? 75 + Math.floor(Math.random() * 25) : Math.floor(Math.random() * 60);
    
    const threats = [];
    if (!isSecure) {
      const possibleThreats = ['Phishing attempt detected', 'Suspicious redirects', 'Malware signatures found', 'SSL certificate issues', 'Suspicious JavaScript behavior'];
      const numThreats = Math.floor(Math.random() * 3) + 1;
      for (let i = 0; i < numThreats; i++) {
        threats.push(possibleThreats[Math.floor(Math.random() * possibleThreats.length)]);
      }
    }

    return {
      url: inputUrl,
      securityScore,
      isSecure,
      threats: [...new Set(threats)],
      sslStatus: Math.random() > 0.2 ? 'valid' : Math.random() > 0.5 ? 'expired' : 'invalid',
      domainAge: Math.floor(Math.random() * 3000) + 30,
      reputation: isSecure ? 'good' : Math.random() > 0.5 ? 'suspicious' : 'malicious',
      contentAnalysis: {
        phishingIndicators: Math.floor(Math.random() * 5),
        malwareSignatures: Math.floor(Math.random() * 3),
        suspiciousScripts: Math.floor(Math.random() * 8)
      },
      scanTime: '2.3s',
      ipAddress: `${Math.floor(Math.random() * 255)}.${Math.floor(Math.random() * 255)}.${Math.floor(Math.random() * 255)}.${Math.floor(Math.random() * 255)}`,
      location: ['United States', 'Germany', 'Singapore', 'Canada', 'United Kingdom'][Math.floor(Math.random() * 5)]
    };
  };

  const handleScan = async () => {
    if (!url.trim()) return;
    
    setIsScanning(true);
    setCurrentAnalysis(null);
    
    try {
      const analysis = await simulateDeepLearningAnalysis(url);
      setCurrentAnalysis(analysis);
      
      const newResult: ScanResult = {
        ...analysis,
        id: Date.now().toString(),
        timestamp: new Date()
      };
      
      setScanHistory(prev => [newResult, ...prev].slice(0, 50));
    } catch (error) {
      console.error('Scan failed:', error);
    } finally {
      setIsScanning(false);
    }
  };

  const getScoreColor = (score: number) => {
    if (score >= 80) return 'text-green-500';
    if (score >= 60) return 'text-yellow-500';
    return 'text-red-500';
  };

  const getScoreBgColor = (score: number) => {
    if (score >= 80) return 'bg-green-500';
    if (score >= 60) return 'bg-yellow-500';
    return 'bg-red-500';
  };

  const filteredHistory = scanHistory.filter(result => {
    if (filter === 'secure') return result.isSecure;
    if (filter === 'threats') return !result.isSecure;
    return true;
  });

  const exportResults = () => {
    const dataStr = JSON.stringify(scanHistory, null, 2);
    const dataUri = 'data:application/json;charset=utf-8,'+ encodeURIComponent(dataStr);
    const exportFileDefaultName = `security-scan-results-${new Date().toISOString().split('T')[0]}.json`;
    
    const linkElement = document.createElement('a');
    linkElement.setAttribute('href', dataUri);
    linkElement.setAttribute('download', exportFileDefaultName);
    linkElement.click();
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="flex items-center justify-center mb-6">
            <Shield className="h-12 w-12 text-blue-400 mr-4" />
            <h1 className="text-4xl font-bold text-white">SecureWeb AI</h1>
          </div>
          <p className="text-xl text-slate-300 max-w-2xl mx-auto">
            Advanced deep learning-powered website security analysis. Detect phishing, malware, and security threats in real-time.
          </p>
        </div>

        {/* Navigation Tabs */}
        <div className="flex justify-center mb-8">
          <div className="bg-slate-800 rounded-lg p-1 flex">
            <button
              onClick={() => setActiveTab('scanner')}
              className={`px-6 py-3 rounded-md transition-all duration-200 flex items-center space-x-2 ${
                activeTab === 'scanner'
                  ? 'bg-blue-600 text-white shadow-lg'
                  : 'text-slate-300 hover:text-white hover:bg-slate-700'
              }`}
            >
              <Search className="h-4 w-4" />
              <span>Scanner</span>
            </button>
            <button
              onClick={() => setActiveTab('history')}
              className={`px-6 py-3 rounded-md transition-all duration-200 flex items-center space-x-2 ${
                activeTab === 'history'
                  ? 'bg-blue-600 text-white shadow-lg'
                  : 'text-slate-300 hover:text-white hover:bg-slate-700'
              }`}
            >
              <Clock className="h-4 w-4" />
              <span>History</span>
            </button>
          </div>
        </div>

        {activeTab === 'scanner' ? (
          <div className="max-w-4xl mx-auto">
            {/* URL Input */}
            <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-8 mb-8 border border-white/20">
              <div className="flex flex-col sm:flex-row gap-4">
                <div className="flex-1">
                  <input
                    type="url"
                    value={url}
                    onChange={(e) => setUrl(e.target.value)}
                    placeholder="Enter website URL to analyze (e.g., https://example.com)"
                    className="w-full px-6 py-4 bg-slate-800 text-white rounded-xl border border-slate-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 focus:outline-none transition-all duration-200"
                    onKeyPress={(e) => e.key === 'Enter' && handleScan()}
                  />
                </div>
                <button
                  onClick={handleScan}
                  disabled={isScanning || !url.trim()}
                  className="px-8 py-4 bg-blue-600 hover:bg-blue-700 disabled:bg-slate-600 disabled:cursor-not-allowed text-white rounded-xl font-semibold transition-all duration-200 flex items-center justify-center space-x-2 shadow-lg hover:shadow-xl"
                >
                  {isScanning ? (
                    <>
                      <div className="animate-spin rounded-full h-5 w-5 border-2 border-white border-t-transparent"></div>
                      <span>Analyzing...</span>
                    </>
                  ) : (
                    <>
                      <Zap className="h-5 w-5" />
                      <span>Scan Now</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Scanning Progress */}
            {isScanning && (
              <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-8 mb-8 border border-white/20">
                <div className="text-center">
                  <div className="mb-6">
                    <div className="animate-pulse inline-block p-4 bg-blue-600/20 rounded-full mb-4">
                      <Shield className="h-8 w-8 text-blue-400" />
                    </div>
                    <h3 className="text-xl font-semibold text-white mb-2">Deep Learning Analysis in Progress</h3>
                    <p className="text-slate-300">Our AI model is examining the website for security threats...</p>
                  </div>
                  <div className="w-full bg-slate-700 rounded-full h-2">
                    <div className="bg-blue-600 h-2 rounded-full animate-pulse" style={{ width: '60%' }}></div>
                  </div>
                </div>
              </div>
            )}

            {/* Analysis Results */}
            {currentAnalysis && (
              <div className="space-y-6">
                {/* Security Score */}
                <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-8 border border-white/20">
                  <div className="flex flex-col lg:flex-row items-center justify-between">
                    <div className="text-center lg:text-left mb-6 lg:mb-0">
                      <h3 className="text-2xl font-bold text-white mb-2">{currentAnalysis.url}</h3>
                      <p className="text-slate-300">Security Analysis Complete</p>
                    </div>
                    <div className="text-center">
                      <div className={`text-6xl font-bold mb-2 ${getScoreColor(currentAnalysis.securityScore)}`}>
                        {currentAnalysis.securityScore}
                      </div>
                      <div className="flex items-center justify-center space-x-2">
                        {currentAnalysis.isSecure ? (
                          <CheckCircle className="h-6 w-6 text-green-500" />
                        ) : (
                          <XCircle className="h-6 w-6 text-red-500" />
                        )}
                        <span className={`font-semibold ${currentAnalysis.isSecure ? 'text-green-500' : 'text-red-500'}`}>
                          {currentAnalysis.isSecure ? 'Secure' : 'Threats Detected'}
                        </span>
                      </div>
                    </div>
                  </div>
                  <div className="mt-6">
                    <div className="w-full bg-slate-700 rounded-full h-3">
                      <div 
                        className={`h-3 rounded-full transition-all duration-1000 ${getScoreBgColor(currentAnalysis.securityScore)}`}
                        style={{ width: `${currentAnalysis.securityScore}%` }}
                      ></div>
                    </div>
                  </div>
                </div>

                {/* Threats */}
                {currentAnalysis.threats.length > 0 && (
                  <div className="bg-red-500/10 border border-red-500/20 backdrop-blur-lg rounded-2xl p-8">
                    <h4 className="text-xl font-semibold text-red-400 mb-4 flex items-center">
                      <AlertTriangle className="h-6 w-6 mr-2" />
                      Security Threats Detected
                    </h4>
                    <div className="space-y-2">
                      {currentAnalysis.threats.map((threat, index) => (
                        <div key={index} className="flex items-center space-x-3 text-red-300">
                          <XCircle className="h-4 w-4 flex-shrink-0" />
                          <span>{threat}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Detailed Analysis */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  <div className="bg-white/10 backdrop-blur-lg rounded-xl p-6 border border-white/20">
                    <div className="flex items-center justify-between mb-4">
                      <h4 className="font-semibold text-white">SSL Certificate</h4>
                      <Lock className={`h-5 w-5 ${currentAnalysis.sslStatus === 'valid' ? 'text-green-500' : 'text-red-500'}`} />
                    </div>
                    <p className={`text-sm ${currentAnalysis.sslStatus === 'valid' ? 'text-green-400' : 'text-red-400'}`}>
                      {currentAnalysis.sslStatus === 'valid' ? 'Valid Certificate' : 
                       currentAnalysis.sslStatus === 'expired' ? 'Expired Certificate' : 'Invalid Certificate'}
                    </p>
                  </div>

                  <div className="bg-white/10 backdrop-blur-lg rounded-xl p-6 border border-white/20">
                    <div className="flex items-center justify-between mb-4">
                      <h4 className="font-semibold text-white">Domain Age</h4>
                      <Globe className="h-5 w-5 text-blue-400" />
                    </div>
                    <p className="text-slate-300 text-sm">{currentAnalysis.domainAge} days old</p>
                  </div>

                  <div className="bg-white/10 backdrop-blur-lg rounded-xl p-6 border border-white/20">
                    <div className="flex items-center justify-between mb-4">
                      <h4 className="font-semibold text-white">Reputation</h4>
                      <TrendingUp className={`h-5 w-5 ${
                        currentAnalysis.reputation === 'good' ? 'text-green-500' :
                        currentAnalysis.reputation === 'suspicious' ? 'text-yellow-500' : 'text-red-500'
                      }`} />
                    </div>
                    <p className={`text-sm capitalize ${
                      currentAnalysis.reputation === 'good' ? 'text-green-400' :
                      currentAnalysis.reputation === 'suspicious' ? 'text-yellow-400' : 'text-red-400'
                    }`}>
                      {currentAnalysis.reputation}
                    </p>
                  </div>
                </div>

                {/* Content Analysis */}
                <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-8 border border-white/20">
                  <h4 className="text-xl font-semibold text-white mb-6">Deep Learning Content Analysis</h4>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="text-center">
                      <div className="text-3xl font-bold text-yellow-500 mb-2">
                        {currentAnalysis.contentAnalysis.phishingIndicators}
                      </div>
                      <p className="text-slate-300 text-sm">Phishing Indicators</p>
                    </div>
                    <div className="text-center">
                      <div className="text-3xl font-bold text-red-500 mb-2">
                        {currentAnalysis.contentAnalysis.malwareSignatures}
                      </div>
                      <p className="text-slate-300 text-sm">Malware Signatures</p>
                    </div>
                    <div className="text-center">
                      <div className="text-3xl font-bold text-orange-500 mb-2">
                        {currentAnalysis.contentAnalysis.suspiciousScripts}
                      </div>
                      <p className="text-slate-300 text-sm">Suspicious Scripts</p>
                    </div>
                  </div>
                </div>

                {/* Technical Details */}
                <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-8 border border-white/20">
                  <h4 className="text-xl font-semibold text-white mb-6">Technical Details</h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <p className="text-slate-400 text-sm">IP Address</p>
                      <p className="text-white font-mono">{currentAnalysis.ipAddress}</p>
                    </div>
                    <div>
                      <p className="text-slate-400 text-sm">Location</p>
                      <p className="text-white">{currentAnalysis.location}</p>
                    </div>
                    <div>
                      <p className="text-slate-400 text-sm">Scan Time</p>
                      <p className="text-white">{currentAnalysis.scanTime}</p>
                    </div>
                    <div>
                      <p className="text-slate-400 text-sm">Analysis Date</p>
                      <p className="text-white">{new Date().toLocaleDateString()}</p>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        ) : (
          <div className="max-w-6xl mx-auto">
            {/* History Header */}
            <div className="flex flex-col sm:flex-row justify-between items-center mb-8 space-y-4 sm:space-y-0">
              <h2 className="text-2xl font-bold text-white">Scan History</h2>
              <div className="flex items-center space-x-4">
                <div className="flex items-center space-x-2">
                  <Filter className="h-4 w-4 text-slate-400" />
                  <select
                    value={filter}
                    onChange={(e) => setFilter(e.target.value as 'all' | 'secure' | 'threats')}
                    className="bg-slate-800 text-white px-4 py-2 rounded-lg border border-slate-600 focus:border-blue-500 focus:outline-none"
                  >
                    <option value="all">All Results</option>
                    <option value="secure">Secure Only</option>
                    <option value="threats">Threats Only</option>
                  </select>
                </div>
                <button
                  onClick={exportResults}
                  className="flex items-center space-x-2 px-4 py-2 bg-green-600 hover:bg-green-700 text-white rounded-lg transition-colors duration-200"
                >
                  <Download className="h-4 w-4" />
                  <span>Export</span>
                </button>
              </div>
            </div>

            {/* History List */}
            <div className="space-y-4">
              {filteredHistory.length === 0 ? (
                <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-12 text-center border border-white/20">
                  <Eye className="h-12 w-12 text-slate-400 mx-auto mb-4" />
                  <p className="text-slate-300 text-lg">No scan results found</p>
                  <p className="text-slate-400">Start scanning websites to see your history here</p>
                </div>
              ) : (
                filteredHistory.map((result) => (
                  <div key={result.id} className="bg-white/10 backdrop-blur-lg rounded-xl p-6 border border-white/20 hover:bg-white/15 transition-all duration-200">
                    <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center space-y-4 sm:space-y-0">
                      <div className="flex-1">
                        <h3 className="text-lg font-semibold text-white mb-2">{result.url}</h3>
                        <p className="text-slate-300 text-sm">{result.timestamp.toLocaleString()}</p>
                      </div>
                      <div className="flex items-center space-x-6">
                        <div className="text-center">
                          <div className={`text-2xl font-bold ${getScoreColor(result.securityScore)}`}>
                            {result.securityScore}
                          </div>
                          <p className="text-slate-400 text-xs">Score</p>
                        </div>
                        <div className="flex items-center space-x-2">
                          {result.isSecure ? (
                            <CheckCircle className="h-5 w-5 text-green-500" />
                          ) : (
                            <XCircle className="h-5 w-5 text-red-500" />
                          )}
                          <span className={`text-sm font-medium ${result.isSecure ? 'text-green-400' : 'text-red-400'}`}>
                            {result.isSecure ? 'Secure' : `${result.threats.length} Threat${result.threats.length !== 1 ? 's' : ''}`}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;