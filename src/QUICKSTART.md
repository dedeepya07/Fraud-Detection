# 🚀 Quick Start Guide - SecureBank AI Dashboard

## Installation (3 Steps)

```bash
# 1. Install dependencies
npm install

# 2. Install Tailwind v4 PostCSS plugin
npm install --save-dev @tailwindcss/postcss

# 3. Start the app
npm run dev
```

Your app will open at: **http://localhost:3000**

---

## Login

**Email:** Any email address (e.g., `admin@bank.com`)
**Role:** Choose any role
**2FA:** `123456`

---

## Feature Analysis Panel Location

1. Login to dashboard
2. Click **"AI Agent"** tab at the top
3. Scroll down to see **"Feature Analysis & Monitoring"**
4. Switch between agent tabs:
   - **Credit Card (VQC)** - 17 features
   - **UPI (QSVM)** - 15 features  
   - **AML (Hybrid)** - 14 features
   - **Identity (Ensemble)** - 15 features

---

## What You'll See

### For Each Feature:
- ✅ **Current Value** - Real-time data
- ✅ **Status Badge** - Normal/Warning/Critical
- ✅ **Importance Score** - 0-100%
- ✅ **Visual Bar** - Color-coded importance

### Example Features:

**Credit Card Agent:**
- Transaction Amount: ₹12,450.00 (95% importance)
- Device Fingerprint: Recognized (94% importance)
- 3D Secure Status: Authenticated (96% importance)

**UPI Agent:**
- VPA Reputation: 0.87/Trusted (95% importance)
- Device-SIM Binding: Verified (97% importance)
- OTP Entry Time: 4.2 seconds (85% importance)

**Money Laundering Agent:**
- Transaction Chain: 3 hops (94% importance)
- Amount Rounding: No structuring (96% importance)
- Source of Funds: 0.89/Legitimate (94% importance)

**Identity Theft Agent:**
- Device Match: 99.2% (97% importance)
- Behavioral Biometrics: 94.7% (95% importance)
- Document Verification: Verified (93% importance)

---

## Export Data

**PDF Report:** Click "PDF" button - generates formatted report
**Excel File:** Click "Excel" button - downloads structured data

---

## All Dashboard Tabs

1. **Overview** - Key metrics and combined view
2. **Alerts** - Real-time fraud alerts
3. **Threat Map** - Geographic fraud visualization
4. **Risk Analysis** - Risk scoring gauges
5. **Network** - Transaction graph
6. **Biometrics** - Behavioral analysis
7. **Dark Web** - Threat monitoring
8. **AI Agent** ⭐ - AI + Feature Analysis (NEW)
9. **Intel** - Combined intelligence view

---

## Feature Categories by Agent

### Credit Card (VQC) - 4 Categories
1. Transaction Attributes (6 features)
2. Location & Device (4 features)
3. Security & Verification (4 features)
4. Temporal Patterns (3 features)

### UPI (QSVM) - 3 Categories
1. UPI Transaction Attributes (5 features)
2. Device & Security (5 features)
3. Behavioral Patterns (5 features)

### Money Laundering (Hybrid) - 3 Categories
1. Transaction Network (4 features)
2. Structuring & Patterns (4 features)
3. Risk Indicators (6 features)

### Identity Theft (Ensemble) - 3 Categories
1. Authentication & Verification (5 features)
2. Access Patterns (5 features)
3. Risk Signals (5 features)

---

## Troubleshooting

### Styling Not Loading?
```bash
# Verify postcss.config.js exists
ls postcss.config.js

# If missing, create it:
echo 'export default { plugins: { "@tailwindcss/postcss": {} } }' > postcss.config.js

# Reinstall and restart
npm install
npm run dev
```

### Import Errors?
```bash
npm install
# Restart your terminal/IDE
npm run dev
```

---

## Summary

✅ **61 features** monitored across 4 agents
✅ **Real-time status** for each feature
✅ **Importance scores** show decision factors
✅ **PDF & Excel** export capabilities
✅ **Dark/Light mode** compatible
✅ **Enterprise-grade UI** with professional design

---

**Ready to Go! 🎉**

Run `npm run dev` and explore the Feature Analysis Panel in the AI Agent tab!
