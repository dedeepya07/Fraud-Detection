import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { ScrollArea } from './ui/scroll-area';
import { Button } from './ui/button';
import { Download, TrendingUp, Activity, Shield, User } from 'lucide-react';
import { exportToPDF, exportToExcel } from '../utils/exportUtils';

interface FeatureCategory {
  name: string;
  features: FeatureItem[];
  icon: any;
  color: string;
}

interface FeatureItem {
  name: string;
  value: string | number;
  status: 'normal' | 'warning' | 'critical';
  importance: number; // 0-100
}

const FeatureAnalysisPanel = () => {
  const [selectedAgent, setSelectedAgent] = useState<'credit-card' | 'upi' | 'money-laundering' | 'identity-theft'>('credit-card');

  // Credit Card Fraud Features (VQC Model)
  const creditCardFeatures: FeatureCategory[] = [
    {
      name: 'Transaction Attributes',
      icon: Activity,
      color: 'text-blue-500',
      features: [
        { name: 'Transaction Amount', value: '₹12,450.00', status: 'normal', importance: 95 },
        { name: 'Time Since Last Txn', value: '23 minutes', status: 'normal', importance: 88 },
        { name: 'Merchant Category Code', value: 'Electronics (5732)', status: 'normal', importance: 82 },
        { name: 'Transaction Type', value: 'Card-Not-Present', status: 'warning', importance: 78 },
        { name: 'Amount Deviation', value: '+15% from avg', status: 'normal', importance: 85 },
        { name: 'Transaction Velocity', value: '3 txns/hour', status: 'normal', importance: 90 },
      ]
    },
    {
      name: 'Location & Device',
      icon: TrendingUp,
      color: 'text-green-500',
      features: [
        { name: 'Transaction Location', value: 'Mumbai, MH', status: 'normal', importance: 87 },
        { name: 'IP Geolocation Distance', value: '12 km', status: 'normal', importance: 92 },
        { name: 'Device Fingerprint', value: 'Recognized (ID: 7A2B)', status: 'normal', importance: 94 },
        { name: 'Location Consistency', value: '98.2% match', status: 'normal', importance: 89 },
      ]
    },
    {
      name: 'Security & Verification',
      icon: Shield,
      color: 'text-purple-500',
      features: [
        { name: '3D Secure Status', value: 'Authenticated', status: 'normal', importance: 96 },
        { name: 'CVV Verification', value: 'Passed', status: 'normal', importance: 93 },
        { name: 'Merchant Risk Score', value: '0.12 (Low)', status: 'normal', importance: 84 },
        { name: 'Chargeback History', value: '0 in 12 months', status: 'normal', importance: 86 },
      ]
    },
    {
      name: 'Temporal Patterns',
      icon: Activity,
      color: 'text-orange-500',
      features: [
        { name: 'Transaction Time', value: '14:32 (Afternoon)', status: 'normal', importance: 76 },
        { name: 'Day of Week', value: 'Wednesday', status: 'normal', importance: 72 },
        { name: 'Hour Pattern Match', value: '89% typical', status: 'normal', importance: 80 },
      ]
    }
  ];

  // UPI Fraud Features (QSVM Model)
  const upiFeatures: FeatureCategory[] = [
    {
      name: 'UPI Transaction Attributes',
      icon: Activity,
      color: 'text-blue-500',
      features: [
        { name: 'Transaction Amount', value: '₹5,800.00', status: 'normal', importance: 92 },
        { name: 'VPA Reputation Score', value: '0.87 (Trusted)', status: 'normal', importance: 95 },
        { name: 'Sender-Receiver History', value: '12 prev txns', status: 'normal', importance: 88 },
        { name: 'Transaction Purpose', value: 'P2P Transfer', status: 'normal', importance: 83 },
        { name: 'Collect Request Flag', value: 'No', status: 'normal', importance: 79 },
      ]
    },
    {
      name: 'Device & Security',
      icon: Shield,
      color: 'text-purple-500',
      features: [
        { name: 'Device-SIM Binding', value: 'Verified', status: 'normal', importance: 97 },
        { name: 'OTP Entry Time', value: '4.2 seconds', status: 'normal', importance: 85 },
        { name: 'App Version', value: 'v3.14.2 (Latest)', status: 'normal', importance: 81 },
        { name: 'UPI PIN Pattern', value: 'Consistent', status: 'normal', importance: 90 },
        { name: 'Network Type', value: '4G LTE', status: 'normal', importance: 74 },
      ]
    },
    {
      name: 'Behavioral Patterns',
      icon: User,
      color: 'text-green-500',
      features: [
        { name: 'Location Consistency', value: '95.1% match', status: 'normal', importance: 89 },
        { name: 'Time of Day', value: '11:45 AM (Typical)', status: 'normal', importance: 77 },
        { name: 'Previous Day Txn Count', value: '4 transactions', status: 'normal', importance: 82 },
        { name: 'Beneficiary Account Age', value: '2.3 years', status: 'normal', importance: 86 },
        { name: 'Transaction Decline History', value: '1 in 90 days', status: 'normal', importance: 80 },
      ]
    }
  ];

  // Money Laundering Features (Hybrid Model)
  const moneyLaunderingFeatures: FeatureCategory[] = [
    {
      name: 'Transaction Network',
      icon: Activity,
      color: 'text-blue-500',
      features: [
        { name: 'Transaction Chain Length', value: '3 hops', status: 'normal', importance: 94 },
        { name: 'Linked Account Count', value: '7 accounts', status: 'warning', importance: 91 },
        { name: 'Graph Centrality Score', value: '0.23', status: 'normal', importance: 87 },
        { name: 'Common Beneficiaries', value: '2 shared nodes', status: 'normal', importance: 84 },
      ]
    },
    {
      name: 'Structuring & Patterns',
      icon: TrendingUp,
      color: 'text-orange-500',
      features: [
        { name: 'Amount Rounding Pattern', value: 'No structuring', status: 'normal', importance: 96 },
        { name: 'Rapid Succession Txns', value: 'None detected', status: 'normal', importance: 93 },
        { name: 'Transaction Timing', value: 'Business hours', status: 'normal', importance: 79 },
        { name: 'Benford\'s Law Compliance', value: '92% compliant', status: 'normal', importance: 88 },
      ]
    },
    {
      name: 'Risk Indicators',
      icon: Shield,
      color: 'text-red-500',
      features: [
        { name: 'Cross-Border Flag', value: 'Domestic', status: 'normal', importance: 90 },
        { name: 'High-Risk Country', value: 'No', status: 'normal', importance: 95 },
        { name: 'Shell Company Indicators', value: 'None', status: 'normal', importance: 92 },
        { name: 'Cash Deposit Frequency', value: 'Low', status: 'normal', importance: 86 },
        { name: 'Account Age', value: '4.7 years', status: 'normal', importance: 83 },
        { name: 'Source of Funds Score', value: '0.89 (Legitimate)', status: 'normal', importance: 94 },
      ]
    }
  ];

  // Identity Theft Features (Ensemble Model)
  const identityTheftFeatures: FeatureCategory[] = [
    {
      name: 'Authentication & Verification',
      icon: Shield,
      color: 'text-purple-500',
      features: [
        { name: 'Device Fingerprint Match', value: '99.2% match', status: 'normal', importance: 97 },
        { name: 'Behavioral Biometrics', value: '94.7% match', status: 'normal', importance: 95 },
        { name: 'Document Verification', value: 'Verified (KYC)', status: 'normal', importance: 93 },
        { name: 'MFA Method', value: 'Biometric + SMS', status: 'normal', importance: 91 },
        { name: 'Email/Phone Reputation', value: 'Trusted', status: 'normal', importance: 89 },
      ]
    },
    {
      name: 'Access Patterns',
      icon: User,
      color: 'text-green-500',
      features: [
        { name: 'Login Location', value: 'Delhi, DL (Usual)', status: 'normal', importance: 92 },
        { name: 'Time Since Last Login', value: '8 hours', status: 'normal', importance: 85 },
        { name: 'Failed Login Attempts', value: '0 in 7 days', status: 'normal', importance: 90 },
        { name: 'Account Access Pattern', value: 'Consistent', status: 'normal', importance: 87 },
        { name: 'Session Duration', value: '12 min (Avg: 11m)', status: 'normal', importance: 81 },
      ]
    },
    {
      name: 'Risk Signals',
      icon: Activity,
      color: 'text-orange-500',
      features: [
        { name: 'Password Change Frequency', value: '1 in 90 days', status: 'normal', importance: 84 },
        { name: 'Social Media Match', value: '96% match', status: 'normal', importance: 79 },
        { name: 'Data Breach Status', value: 'No breaches', status: 'normal', importance: 94 },
        { name: 'Behavioral Anomaly Score', value: '0.08 (Low)', status: 'normal', importance: 93 },
        { name: 'Linked Account Activity', value: 'Normal', status: 'normal', importance: 86 },
      ]
    }
  ];

  const agentFeatureMap = {
    'credit-card': { features: creditCardFeatures, name: 'Credit Card Fraud (VQC)', color: 'blue' },
    'upi': { features: upiFeatures, name: 'UPI Fraud (QSVM)', color: 'green' },
    'money-laundering': { features: moneyLaunderingFeatures, name: 'Money Laundering (Hybrid)', color: 'orange' },
    'identity-theft': { features: identityTheftFeatures, name: 'Identity Theft (Ensemble)', color: 'purple' }
  };

  const currentAgent = agentFeatureMap[selectedAgent];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'normal': return 'bg-green-500/10 text-green-700 dark:text-green-400 border-green-500/20';
      case 'warning': return 'bg-yellow-500/10 text-yellow-700 dark:text-yellow-400 border-yellow-500/20';
      case 'critical': return 'bg-red-500/10 text-red-700 dark:text-red-400 border-red-500/20';
      default: return 'bg-gray-500/10 text-gray-700 dark:text-gray-400 border-gray-500/20';
    }
  };

  const handleExportPDF = () => {
    const exportData = currentAgent.features.flatMap(category =>
      category.features.map(f => ({
        Category: category.name,
        Feature: f.name,
        Value: f.value.toString(),
        Status: f.status.toUpperCase(),
        Importance: `${f.importance}%`
      }))
    );

    exportToPDF(
      exportData,
      `${currentAgent.name} - Feature Analysis`,
      ['Category', 'Feature', 'Value', 'Status', 'Importance']
    );
  };

  const handleExportExcel = () => {
    const exportData = currentAgent.features.flatMap(category =>
      category.features.map(f => ({
        'Agent Type': currentAgent.name,
        'Feature Category': category.name,
        'Feature Name': f.name,
        'Current Value': f.value.toString(),
        'Status': f.status.toUpperCase(),
        'Importance Score': f.importance,
      }))
    );

    exportToExcel(exportData, `feature-analysis-${selectedAgent}`);
  };

  return (
    <Card className="border-2">
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <div>
            <CardTitle className="flex items-center gap-2">
              <Activity className="h-5 w-5 text-blue-500" />
              Feature Analysis & Monitoring
            </CardTitle>
            <p className="text-sm text-muted-foreground mt-1">
              Real-time feature extraction and importance tracking for quantum fraud detection models
            </p>
          </div>
          <div className="flex gap-2">
            <Button onClick={handleExportPDF} size="sm" variant="outline">
              <Download className="h-4 w-4 mr-2" />
              PDF
            </Button>
            <Button onClick={handleExportExcel} size="sm" variant="outline">
              <Download className="h-4 w-4 mr-2" />
              Excel
            </Button>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <Tabs value={selectedAgent} onValueChange={(v) => setSelectedAgent(v as any)}>
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="credit-card" className="text-xs">
              Credit Card (VQC)
            </TabsTrigger>
            <TabsTrigger value="upi" className="text-xs">
              UPI (QSVM)
            </TabsTrigger>
            <TabsTrigger value="money-laundering" className="text-xs">
              AML (Hybrid)
            </TabsTrigger>
            <TabsTrigger value="identity-theft" className="text-xs">
              Identity (Ensemble)
            </TabsTrigger>
          </TabsList>

          <TabsContent value={selectedAgent} className="space-y-4 mt-4">
            {/* Agent Overview */}
            <div className="bg-gradient-to-r from-blue-500/10 to-purple-500/10 border border-blue-500/20 rounded-lg p-4">
              <div className="flex items-start justify-between">
                <div>
                  <h3 className="font-semibold text-lg">{currentAgent.name}</h3>
                  <p className="text-sm text-muted-foreground mt-1">
                    Analyzing {currentAgent.features.reduce((acc, cat) => acc + cat.features.length, 0)} features across {currentAgent.features.length} categories
                  </p>
                </div>
                <Badge variant="outline" className="bg-green-500/10 text-green-700 border-green-500/20">
                  All Systems Active
                </Badge>
              </div>
            </div>

            {/* Feature Categories */}
            <ScrollArea className="h-[600px] pr-4">
              <div className="space-y-4">
                {currentAgent.features.map((category, idx) => {
                  const Icon = category.icon;
                  return (
                    <div key={idx} className="border border-border/50 rounded-lg p-4 space-y-3">
                      <div className="flex items-center gap-2 mb-3">
                        <Icon className={`h-4 w-4 ${category.color}`} />
                        <h4 className="font-semibold">{category.name}</h4>
                        <Badge variant="secondary" className="ml-auto">
                          {category.features.length} features
                        </Badge>
                      </div>

                      <div className="space-y-2">
                        {category.features.map((feature, fIdx) => (
                          <div key={fIdx} className="flex items-center justify-between p-3 bg-muted/30 rounded-md border border-border/30">
                            <div className="flex-1">
                              <div className="flex items-center justify-between mb-1">
                                <span className="text-sm font-medium">{feature.name}</span>
                                <Badge className={`text-xs ${getStatusColor(feature.status)}`}>
                                  {feature.status.toUpperCase()}
                                </Badge>
                              </div>
                              <div className="flex items-center gap-3 mt-2">
                                <span className="text-xs text-muted-foreground">Value:</span>
                                <span className="text-sm font-mono">{feature.value}</span>
                              </div>
                              <div className="mt-2">
                                <div className="flex items-center justify-between mb-1">
                                  <span className="text-xs text-muted-foreground">Feature Importance</span>
                                  <span className="text-xs font-semibold">{feature.importance}%</span>
                                </div>
                                <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-1.5">
                                  <div
                                    className={`h-1.5 rounded-full ${
                                      feature.importance > 90 ? 'bg-red-500' :
                                      feature.importance > 80 ? 'bg-orange-500' :
                                      feature.importance > 70 ? 'bg-yellow-500' :
                                      'bg-green-500'
                                    }`}
                                    style={{ width: `${feature.importance}%` }}
                                  />
                                </div>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  );
                })}
              </div>
            </ScrollArea>

            {/* Summary Footer */}
            <div className="border-t pt-4 mt-4">
              <div className="grid grid-cols-3 gap-4 text-center">
                <div>
                  <div className="text-2xl font-bold text-green-600">
                    {currentAgent.features.reduce((acc, cat) => 
                      acc + cat.features.filter(f => f.status === 'normal').length, 0
                    )}
                  </div>
                  <div className="text-xs text-muted-foreground">Normal Features</div>
                </div>
                <div>
                  <div className="text-2xl font-bold text-yellow-600">
                    {currentAgent.features.reduce((acc, cat) => 
                      acc + cat.features.filter(f => f.status === 'warning').length, 0
                    )}
                  </div>
                  <div className="text-xs text-muted-foreground">Warning Features</div>
                </div>
                <div>
                  <div className="text-2xl font-bold text-red-600">
                    {currentAgent.features.reduce((acc, cat) => 
                      acc + cat.features.filter(f => f.status === 'critical').length, 0
                    )}
                  </div>
                  <div className="text-xs text-muted-foreground">Critical Features</div>
                </div>
              </div>
            </div>
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  );
};

export default FeatureAnalysisPanel;
