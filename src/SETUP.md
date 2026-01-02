# SecureBank AI - Quantum Fraud Detection Dashboard

## 🚀 Quick Setup Guide

### Prerequisites
- Node.js (v18 or higher)
- npm or yarn

### Installation Steps

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Install Tailwind CSS v4**
   ```bash
   npm install --save-dev @tailwindcss/postcss
   ```

3. **Start Development Server**
   ```bash
   npm run dev
   ```

4. **Access the Application**
   - Open your browser to: `http://localhost:3000`
   - The app should automatically open

### Login Credentials

The system accepts **any email address** for login. Choose your role:
- **Bank Manager** - Full access to all features + Admin Center
- **Fraud Analyst** - Fraud investigation and analysis tools
- **Compliance Officer** - Compliance monitoring + Admin Center

Example login:
- Email: `admin@securebank.com`
- Role: Bank Manager
- 2FA Code: `123456` (demo mode)

---

## 🎯 New Feature: Advanced Feature Analysis Panel

### Overview
We've integrated a comprehensive **Feature Analysis & Monitoring** panel that displays all 15+ features analyzed by each quantum fraud detection agent in real-time.

### Four Quantum Fraud Detection Agents

#### 1. **Credit Card Fraud Agent (VQC - Variational Quantum Classifier)**
**Features Analyzed:**
- Transaction Attributes (6 features)
  - Transaction Amount (normalized)
  - Time Since Last Transaction
  - Merchant Category Code
  - Transaction Type (CNP/CP)
  - Amount Deviation from Average
  - Transaction Velocity

- Location & Device (4 features)
  - Transaction Location
  - IP Geolocation Distance
  - Device Fingerprint
  - Location Consistency

- Security & Verification (4 features)
  - 3D Secure Status
  - CVV Verification
  - Merchant Risk Score
  - Chargeback History

- Temporal Patterns (3 features)
  - Transaction Time (hour/day)
  - Day of Week
  - Hour Pattern Match

#### 2. **UPI Fraud Agent (QSVM - Quantum Support Vector Machine)**
**Features Analyzed:**
- UPI Transaction Attributes (5 features)
  - Transaction Amount
  - VPA Reputation Score
  - Sender-Receiver History
  - Transaction Purpose
  - Collect Request Flag

- Device & Security (5 features)
  - Device-SIM Binding
  - OTP Entry Time
  - App Version
  - UPI PIN Pattern
  - Network Type

- Behavioral Patterns (5 features)
  - Location Consistency
  - Time of Day
  - Previous Day Transaction Count
  - Beneficiary Account Age
  - Transaction Decline History

#### 3. **Money Laundering Agent (Hybrid Quantum-Classical)**
**Features Analyzed:**
- Transaction Network (4 features)
  - Transaction Chain Length
  - Linked Account Count
  - Graph Centrality Score
  - Common Beneficiaries

- Structuring & Patterns (4 features)
  - Amount Rounding Pattern
  - Rapid Succession Transactions
  - Transaction Timing
  - Benford's Law Compliance

- Risk Indicators (6 features)
  - Cross-Border Flag
  - High-Risk Country
  - Shell Company Indicators
  - Cash Deposit Frequency
  - Account Age
  - Source of Funds Score

#### 4. **Identity Theft Agent (Ensemble Model)**
**Features Analyzed:**
- Authentication & Verification (5 features)
  - Device Fingerprint Match
  - Behavioral Biometrics
  - Document Verification
  - MFA Method
  - Email/Phone Reputation

- Access Patterns (5 features)
  - Login Location
  - Time Since Last Login
  - Failed Login Attempts
  - Account Access Pattern
  - Session Duration

- Risk Signals (5 features)
  - Password Change Frequency
  - Social Media Match
  - Data Breach Status
  - Behavioral Anomaly Score
  - Linked Account Activity

### Feature Importance Visualization
Each feature displays:
- **Current Value** - Real-time feature value
- **Status** - Normal, Warning, or Critical
- **Importance Score** - 0-100% indicating feature's impact on fraud detection
- **Color-Coded Bars** - Visual representation of importance

### Export Capabilities
- **PDF Export** - Detailed feature analysis report
- **Excel Export** - Structured data for further analysis

---

## 📊 Dashboard Tabs

### 1. Overview
- Key metrics dashboard
- Real-time alerts feed
- Fraud heatmap
- Risk scoring gauges
- Transaction graph

### 2. Alerts
- Real-time fraud alerts with risk scoring
- Filter by severity (Critical, High, Medium, Low)
- Export to PDF/Excel

### 3. Threat Map
- Interactive fraud heatmap
- Geographic fraud distribution
- Risk level visualization

### 4. Risk Analysis
- Risk scoring with gauge charts
- Fraud probability metrics
- Behavioral analysis

### 5. Network
- Transaction graph explorer
- Account connection visualization
- Network analysis

### 6. Biometrics
- Behavioral biometrics monitoring
- Typing patterns
- Mouse movement analysis
- Touch patterns

### 7. Dark Web
- Dark web monitoring
- Credential exposure tracking
- Threat intelligence

### 8. **AI Agent** ⭐ (NEW)
- AI Fraud Investigation Agent
- **Feature Analysis Panel** (NEW)
- RAG Evidence & Context Panel
- AI Guardrails & Evaluation Panel

### 9. Intel
- Intelligence dashboard
- Combined biometrics, dark web, and feature analysis

---

## 🎨 Features

### Core Capabilities
✅ Role-based access control (3 roles)
✅ 2FA simulation
✅ Dark/Light mode toggle
✅ Real-time fraud alerts
✅ Interactive fraud heatmap
✅ Risk scoring with gauges
✅ Transaction graph explorer
✅ Behavioral biometrics panel
✅ Dark web monitoring
✅ AI fraud investigation agent
✅ RAG evidence transparency
✅ AI guardrails & evaluation
✅ **Feature analysis & monitoring (NEW)**
✅ Admin actions panel
✅ Compliance checker

### Export Functionality
- PDF export for reports
- Excel export for data analysis
- Automatic format selection based on data type

---

## 🛠️ Tech Stack

- **Frontend Framework:** React 18 + TypeScript
- **Styling:** Tailwind CSS v4
- **UI Components:** Radix UI
- **Charts:** Recharts
- **Icons:** Lucide React
- **Build Tool:** Vite
- **Export:** jsPDF, xlsx

---

## 📁 Project Structure

```
fraud-detection-dashboard/
├── components/
│   ├── Dashboard.tsx
│   ├── LoginPage.tsx
│   ├── AlertsFeed.tsx
│   ├── FraudHeatmap.tsx
│   ├── RiskScoring.tsx
│   ├── TransactionGraph.tsx
│   ├── BiometricsPanel.tsx
│   ├── DarkWebMonitoring.tsx
│   ├── AdminDashboard.tsx
│   ├── AIFraudInvestigationAgent.tsx
│   ├── RAGEvidencePanel.tsx
│   ├── AIGuardrailsPanel.tsx
│   ├── FeatureAnalysisPanel.tsx ⭐ (NEW)
│   └── ui/ (Radix UI components)
├── utils/
│   └── exportUtils.ts
├── styles/
│   └── globals.css
├── App.tsx
├── main.tsx
├── index.html
├── package.json
├── postcss.config.js
├── vite.config.ts
└── tsconfig.json
```

---

## 🔧 Troubleshooting

### Issue: Tailwind CSS not loading
**Solution:**
1. Make sure `postcss.config.js` exists
2. Run `npm install --save-dev @tailwindcss/postcss`
3. Restart dev server

### Issue: Import errors
**Solution:**
1. Run `npm install` to ensure all dependencies are installed
2. Check that all package versions are compatible
3. Restart your IDE/editor

### Issue: Components not rendering
**Solution:**
1. Check browser console for errors
2. Verify all imports are correct
3. Clear browser cache and reload

---

## 📝 License

This is a demonstration project for educational purposes.

---

## 👨‍💻 Development

### Building for Production
```bash
npm run build
```

### Preview Production Build
```bash
npm run preview
```

---

## 🎯 Future Enhancements

- [ ] Real backend integration
- [ ] Live quantum model deployment
- [ ] Real-time WebSocket connections
- [ ] Advanced analytics dashboard
- [ ] Machine learning model training interface
- [ ] Automated report scheduling

---

**Built with ❤️ for secure banking**
