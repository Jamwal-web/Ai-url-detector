# PhishGuard AI — Intelligent Phishing URL Detection System

**Academic Project — AI & ML Multidisciplinary Course (MDC)**

PhishGuard AI is a full-stack, machine-learning-powered cybersecurity web application that detects phishing URLs in real time using static lexical and structural URL analysis. It features a Next.js + TypeScript + Tailwind CSS cybersecurity dashboard connected via REST API to a Python Scikit-learn ML inference microservice.

> **Safety First:** PhishGuard AI performs 100% static URL string analysis. Target URLs are **never** opened, fetched, or executed over the network.

---

## Key Features

- **Real Supervised Machine Learning:** Trains, evaluates, and compares 4 Scikit-learn algorithms (`Random Forest`, `Gradient Boosting`, `Decision Tree`, `Logistic Regression`) on **99,978 unique labelled URLs** across **29 lexical & structural features**.
- **Calibrated Probability Estimation:** Wraps the winning Random Forest Classifier with Isotonic Regression calibration (`CalibratedClassifierCV`) so predicted phishing probabilities reflect true empirical risk.
- **Interactive Cybersecurity Dashboard:** KPI telemetry, security distribution charts, recent scan activity, and a real-time URL scanner.
- **URL Security Scanner & Feature Explainability:** Displays classification (`SAFE`, `SUSPICIOUS`, `PHISHING`), calibrated phishing vs. legitimate probability, 0–100 risk score, overall test accuracy (with explicit Probability vs. Accuracy explanation), domain structure breakdown, and per-feature risk contributions.
- **Sample URL Library:** Curated safe examples across `LEGITIMATE`, `SUSPICIOUS`, and `PHISHING` categories with one-click **Test URL** execution.
- **Scan History Database:** Persistent audit log (SQLite locally via `node:sqlite`, PostgreSQL in production via `DATABASE_URL`) with search, verdict filtering, inspection modal, and deletion.
- **Downloadable PDF Security Reports:** Generates structured client-side PDF reports (`jsPDF`) containing verdict, probabilities, risk score, model accuracy, domain structure, extracted features, and timestamp.
- **ML Model Performance Dashboard:** Visualizes Accuracy, Precision, Recall, F1-Score, ROC-AUC, Brier Score, Confusion Matrix, ROC Curve, Feature Importances, and dataset split details directly from measured Scikit-learn evaluation artifacts.

---

## Technology Stack

| Layer | Technologies |
| --- | --- |
| **Frontend** | Next.js 15 (App Router), React 19, TypeScript, Tailwind CSS, Framer Motion, Lucide Icons, Recharts, jsPDF |
| **ML Pipeline** | Python, Scikit-learn, Pandas, NumPy, Joblib (`RandomForestClassifier`, `GradientBoostingClassifier`, `DecisionTreeClassifier`, `LogisticRegression`, `CalibratedClassifierCV`) |
| **ML Inference API** | Python, Starlette, Uvicorn |
| **Backend / Persistence** | Next.js API Routes (`Node.js` runtime), SQLite (`node:sqlite` locally) / PostgreSQL (`pg` via `DATABASE_URL` on Vercel) |
| **Deployment** | Vercel (Next.js Frontend + API Routes) + Render / Railway / Docker (Python ML Inference Service) |

---

## Dataset Attribution & ML Results

PhishGuard AI uses a balanced corpus of **99,978 deduplicated URLs** (50,000 legitimate, 49,978 phishing) built from two publicly available labelled datasets:

1. **UCI PhiUSIIL Phishing URL Dataset (UCI ID: 967)** — Prasad, A., & Chandra, S. (2024). *PhiUSIIL: A diverse security profile empowered phishing URL detection framework based on similarity index and incremental learning.* Computers & Security, 136, 103545. [UCI Dataset Page](https://archive.ics.uci.edu/dataset/967/phiusiil+phishing+url+dataset)
2. **Malicious URLs Dataset (`malicious_phish.csv`)** — Public labelled benign/phishing URL corpus providing deep-path legitimate URLs alongside real phishing URLs.

### Measured Evaluation Results (Held-out 20% Stratified Test Set: 19,996 URLs)

| Algorithm | Accuracy | Precision | Recall | F1-Score | ROC-AUC | Brier Score |
| --- | --- | --- | --- | --- | --- | --- |
| **Random Forest (Selected)** | **90.55%** | **90.59%** | **90.51%** | **90.55%** | **0.9689** | **0.0768** |
| Gradient Boosting | 89.04% | 89.79% | 88.09% | 88.93% | 0.9614 | 0.0819 |
| Decision Tree | 88.70% | 90.04% | 87.01% | 88.50% | 0.9422 | 0.0862 |
| Logistic Regression | 72.10% | 79.15% | 60.00% | 68.26% | 0.7967 | 0.1820 |

- **Post-Calibration (Isotonic on 15% train-validation split):** Test Accuracy **90.40%**, F1-Score **90.43%**, ROC-AUC **0.9677**, Brier Score improved from `0.0768` to **`0.0702`**.

---

## Project Structure

```text
phishguard-ai/
├── ml/                              # ML dataset download, feature engineering & training
│   ├── download_dataset.py          # Downloads official UCI PhiUSIIL dataset
│   ├── feature_extraction.py        # 29-feature deterministic URL parser
│   ├── train.py                     # Trains, compares, calibrates & exports model artifacts
│   ├── evaluate_samples.py          # Sample URL prediction verification script
│   └── requirements.txt
├── ml-service/                      # Standalone Python REST ML inference service
│   ├── app.py                       # Starlette + Uvicorn API (/health, /predict, /metrics)
│   ├── feature_extraction.py        # Identical shared feature extraction module
│   ├── saved_models/
│   │   ├── phishguard_model.joblib  # Serialized calibrated Random Forest artifact
│   │   └── model_metrics.json       # Measured evaluation metrics & ROC/confusion data
│   ├── Dockerfile
│   ├── Procfile
│   └── requirements.txt
├── src/
│   ├── app/
│   │   ├── api/                     # Next.js API routes (/scan, /history, /stats, /model-performance)
│   │   ├── scanner/                 # Dedicated URL Scanner page
│   │   ├── samples/                 # Sample URL Library page
│   │   ├── history/                 # Persistent Scan History page
│   │   ├── performance/             # ML Model Performance & Comparison page
│   │   ├── about/                   # Academic Project Documentation page
│   │   ├── help/                    # Help / How It Works page
│   │   └── page.tsx                 # Main Security Dashboard
│   ├── components/                  # Navbar, ScannerWidget, ScanResultPanel, CircularGauge
│   └── lib/                         # DB layer (Postgres/SQLite), ML client, PDF generator, types
├── render.yaml                      # Render blueprint for ml-service
├── vercel.json                      # Vercel Next.js configuration
└── .env.example
```

---

## Local Setup & Running

### 1. Start the Python ML Inference Service (Terminal 1)

```bash
cd ml-service
pip install -r requirements.txt
uvicorn app:app --host 127.0.0.1 --port 8000
```

Verify ML service health at `http://127.0.0.1:8000/health`.

### 2. Start the Next.js Application (Terminal 2)

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open **`http://localhost:3000`** in your browser.

### Optional: Re-download Datasets & Re-train Models

```bash
cd ml
pip install -r requirements.txt
python download_dataset.py
python train.py
```

---

## Environment Variables

Configure these in `.env.local` (locally) and in Vercel Project Settings (production):

| Variable | Description | Default |
| --- | --- | --- |
| `ML_SERVICE_URL` | Base URL of the deployed Python ML service (e.g., `https://phishguard-ai-ml-service.onrender.com`) | `http://127.0.0.1:8000` |
| `ML_API_KEY` | Optional shared secret sent via `X-API-Key` header between Vercel and `ml-service` | *(empty)* |
| `DATABASE_URL` | PostgreSQL connection string (Neon / Vercel Postgres / Supabase) for persistent Scan History | *(local SQLite fallback)* |

---

## Production Deployment (Vercel + Render)

Because full Scikit-learn + NumPy + Joblib exceeds Vercel's 250 MB Python serverless function limit and Vercel does not run persistent Python servers, deploy using this two-service architecture:

### Step 1: Push Repository to GitHub

```bash
git init
git add .
git commit -m "Initial commit: PhishGuard AI"
git branch -M main
git remote add origin https://github.com/<your-username>/phishguard-ai.git
git push -u origin main
```

### Step 2: Deploy Python ML Service (`ml-service/`) on Render (or Railway / Docker)

1. Go to [Render](https://render.com) → **New Web Service** (or **Blueprint** using `render.yaml`).
2. Connect your `phishguard-ai` GitHub repository.
3. Set **Root Directory** to `ml-service`.
4. **Build Command:** `pip install -r requirements.txt`
5. **Start Command:** `uvicorn app:app --host 0.0.0.0 --port $PORT`
6. Add environment variable `ML_API_KEY` (generate a strong random secret).
7. Copy your deployed Render URL (e.g., `https://phishguard-ai-ml-service.onrender.com`).

### Step 3: Deploy Next.js Frontend + API Routes on Vercel

1. Go to [Vercel](https://vercel.com) → **Add New Project** → Import your `phishguard-ai` GitHub repo.
2. Keep **Root Directory** as `.` (project root) — Vercel auto-detects Next.js.
3. Add Environment Variables in Vercel:
   - `ML_SERVICE_URL` = `https://phishguard-ai-ml-service.onrender.com`
   - `ML_API_KEY` = *(same secret set on Render)*
   - `DATABASE_URL` = *(optional Neon / Supabase / Vercel Postgres URL for persistent Scan History)*
4. Click **Deploy**.

---

## Testing Instructions

1. **ML Model Sanity Check:**
   ```bash
   python ml/evaluate_samples.py
   ```
2. **Production Build Verification:**
   ```bash
   npm run build
   ```
3. **API Endpoint Smoke Tests** (with `ml-service` running on `:8000` and Next.js on `:3000`):
   - `GET http://127.0.0.1:8000/health` → HTTP 200 `{ "status": "ok" }`
   - `POST http://127.0.0.1:3000/api/scan` with `{"url": "https://www.google.com"}` → `SAFE`
   - `POST http://127.0.0.1:3000/api/scan` with `{"url": "http://192.168.1.45/secure-bank/login.php"}` → `PHISHING`
   - `GET http://127.0.0.1:3000/api/stats` → returns incremented scan counts
   - `GET http://127.0.0.1:3000/api/history` → returns persisted scan records
