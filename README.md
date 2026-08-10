# 🔍 Crime Prediction & Criminal Identification System

A comprehensive full-stack machine learning application for **crime prediction, criminal identification, and crime analytics** using advanced machine learning algorithms, a Flask backend, React.js frontend, and MongoDB database.

---

## 🎯 Features

### 1. Crime Type Prediction

- **6 ML Algorithms**:
  - Logistic Regression
  - Decision Tree
  - Random Forest
  - XGBoost
  - Support Vector Machine (SVM)
  - Naive Bayes
- **Automatic Model Selection**: Trains multiple models and selects the best-performing model.
- **Multi-factor Analysis**: Uses location, time, weapon, victim age, suspect age, and district.
- **Prediction API**: Provides REST API endpoints for crime type prediction with confidence scores.

### 2. Criminal Identification

- **KNN Algorithm**: Uses K-Nearest Neighbors for suspect matching.
- **Pattern Recognition**: Uses crime type, location, time, modus operandi, and district for matching.
- **Top 5 Suspects**: Provides ranked suspect matches based on similarity.
- **Suspect Database**: Uses historical crime patterns for suspect identification.

### 3. Crime Analytics

- **Interactive Visualizations**: Heatmaps, bar charts, pie charts, and trend analysis.
- **Statistical Insights**: Crime analysis by hour, month, location, and crime type.
- **Dynamic Analytics**: Processes crime data and generates analytical visualizations.
- **Export-ready Visualizations**: Generates visualization images through the backend.

---

## 📌 Introduction

- Crime data contains valuable information about crime types, locations, time, districts, victims, suspects, and weapons.
- Manual analysis of large crime datasets can be difficult and time-consuming.
- Machine learning can be used to identify patterns and relationships within historical crime data.
- The proposed system combines machine learning, data processing, database management, REST APIs, and web technologies.
- The system provides three major capabilities:
  - Crime type prediction
  - Criminal identification
  - Crime analytics and visualization
- The application is implemented as a full-stack system using Flask, React.js, MongoDB, and machine learning libraries.

---

## ❗ Problem Statement

- Traditional crime analysis mainly depends on historical crime records and manual analysis.
- Large datasets are difficult to process and analyze manually.
- Identifying relationships between crime type, location, time, weapon, and other factors can be challenging.
- There is a need for an automated system capable of analyzing multiple crime-related factors.
- Identifying similar suspects from historical crime patterns can also be difficult without computational assistance.
- A machine-learning-based system can help process crime data and provide predictive and analytical information.

---

## 💡 Motivation

- To make crime data analysis more systematic and efficient.
- To use machine learning for identifying patterns in historical crime records.
- To provide crime type predictions based on multiple input factors.
- To assist in identifying suspects through similarity-based matching.
- To make crime statistics easier to understand through visual analytics.
- To combine prediction, identification, and analytics into a single web-based platform.

---

## 🎯 Objectives

- To collect and process crime-related datasets.
- To preprocess crime data for machine learning.
- To perform feature encoding and scaling where required.
- To train multiple machine learning algorithms for crime type prediction.
- To automatically select the best-performing crime prediction model.
- To predict crime types based on user-provided crime information.
- To use KNN for criminal/suspect identification.
- To provide ranked suspect matches based on similarity.
- To generate crime statistics and visualizations.
- To provide REST APIs for training, prediction, and visualization.
- To provide an interactive React.js frontend.
- To store crime records and related information using MongoDB.

---

## 🔎 Gap Analysis

| Existing Limitation | Proposed System |
|---|---|
| Manual analysis of crime data | Automated machine learning analysis |
| Mainly descriptive historical analysis | Predictive crime type analysis |
| Difficult processing of multiple crime attributes | Multi-factor machine learning analysis |
| Limited suspect matching | KNN-based suspect matching |
| Limited visualization | Heatmaps, charts, and trend analysis |
| Separate analysis tools | Integrated full-stack application |
| Limited prediction support | REST API-based prediction |
| Difficult comparison of ML models | Automatic model training and selection |

### Identified Gaps

- Lack of an integrated crime prediction and criminal identification platform.
- Difficulty in analyzing multiple crime attributes simultaneously.
- Limited automation in selecting an appropriate prediction model.
- Limited use of similarity-based suspect identification.
- Need for an accessible web interface for crime analytics.

---

## ⚙️ Methodology

### 1. Data Collection

- The system works with crime datasets containing information such as:
  - Crime type
  - Location
  - Latitude and longitude
  - Date
  - Time
  - Victim age
  - Suspect age
  - Weapon used
  - District
  - Crime category

### 2. Data Preprocessing

- Crime datasets are prepared for machine learning.
- Relevant attributes are extracted.
- Categorical features are encoded.
- Numerical features are scaled where required.
- Dataset merging and preprocessing are handled through backend utilities.

### 3. Crime Type Model Training

The system trains six machine learning algorithms:

1. Logistic Regression
2. Decision Tree
3. Random Forest
4. XGBoost
5. Support Vector Machine
6. Naive Bayes

### 4. Model Evaluation and Selection

- Models are evaluated using:
  - Accuracy
  - Precision
  - Recall
  - F1-score
- The best-performing model is automatically selected based on accuracy.

### 5. Criminal Identification

- K-Nearest Neighbors (KNN) is used for suspect matching.
- Features are scaled before distance-based matching.
- Euclidean distance is used.
- The system uses five nearest neighbors.
- Suspects are ranked using distance-based weighting.

### 6. Prediction

- Users enter crime-related information through the React frontend.
- The frontend sends the information to Flask REST APIs.
- The trained model processes the input.
- The prediction result and confidence information are returned to the frontend.

### 7. Visualization

The system generates:

- Crime heatmaps
- Hourly crime distribution
- Crime type distribution
- Monthly crime trends
- Top locations
- Top crime types

---

## 🏗️ System Architecture

```text
                    ┌──────────────────────────┐
                    │      Crime Datasets      │
                    │   India + Public Data    │
                    └────────────┬─────────────┘
                                 │
                                 ▼
                    ┌──────────────────────────┐
                    │ Data Preprocessing &      │
                    │ Feature Engineering      │
                    └────────────┬─────────────┘
                                 │
                  ┌──────────────┴──────────────┐
                  │                             │
                  ▼                             ▼
       ┌─────────────────────┐       ┌─────────────────────┐
       │ Crime Type Models   │       │ KNN Criminal Model  │
       │                     │       │                     │
       │ LR                  │       │ K-Nearest Neighbors │
       │ DT                  │       │                     │
       │ RF                  │       └──────────┬──────────┘
       │ XGBoost             │                  │
       │ SVM                 │                  │
       │ Naive Bayes         │                  │
       └──────────┬──────────┘                  │
                  │                             │
                  └──────────────┬──────────────┘
                                 │
                                 ▼
                    ┌──────────────────────────┐
                    │       Flask REST API     │
                    │                          │
                    │ Training                 │
                    │ Prediction               │
                    │ Visualization            │
                    └────────────┬─────────────┘
                                 │
                ┌────────────────┴────────────────┐
                │                                 │
                ▼                                 ▼
     ┌──────────────────────┐         ┌──────────────────────┐
     │      MongoDB         │         │     React.js         │
     │      Database        │         │     Frontend         │
     └──────────────────────┘         └───────────┬──────────┘
                                                  │
                                                  ▼
                                     ┌────────────────────────┐
                                     │ Predictions & Analytics│
                                     │ Heatmaps / Charts      │
                                     └────────────────────────┘
```

---

## 🚀 Proposed System

The proposed system integrates machine learning and full-stack web technologies into a single crime analysis platform.

### 1. Crime Type Prediction

- Users provide crime-related input.
- The system analyzes multiple factors.
- Six ML algorithms can be trained.
- The best-performing model is selected automatically.
- The selected model predicts the crime type.
- Prediction results include confidence scores.

### 2. Criminal Identification

- Users provide:
  - Crime type
  - Location
  - Time
  - Modus operandi
  - District
- KNN compares the input against historical crime patterns.
- The system returns the top five matched suspects.

### 3. Crime Analytics

The analytics dashboard provides:

- Crime heatmap
- Hourly crime distribution
- Crime type distribution
- Monthly crime trends
- Top locations
- Top crime types

### 4. Web Application

- **Frontend**: React.js
- **Backend**: Flask
- **Database**: MongoDB
- **API Communication**: REST API
- **Machine Learning**: Scikit-learn and XGBoost

---

## 📊 Comparative Analysis

| Parameter | Traditional / Existing Approach | Proposed System |
|---|---|---|
| Data Analysis | Manual / descriptive | Automated ML-based analysis |
| Crime Prediction | Limited | Available |
| ML Model Comparison | Limited | Six models |
| Model Selection | Manual | Automatic based on accuracy |
| Suspect Identification | Manual investigation | KNN-based matching |
| Crime Pattern Analysis | Manual | Automated analytics |
| Visualization | Limited | Heatmaps and charts |
| API Support | Limited | RESTful API |
| Web Interface | Not integrated | React.js frontend |
| Database | Separate / traditional storage | MongoDB |
| Prediction Confidence | Limited | Confidence scores |

---

## 💻 Implementation

### Backend Implementation

The backend is developed using:

- Python
- Flask 3.0
- MongoDB
- Scikit-learn
- XGBoost
- Pandas
- NumPy
- Matplotlib
- Seaborn

### Frontend Implementation

The frontend is developed using:

- React.js 18
- Vite 5
- React Router DOM
- Axios
- Custom responsive CSS

### Machine Learning Implementation

#### Crime Type Prediction

| Algorithm | Purpose |
|---|---|
| Logistic Regression | Linear classification |
| Decision Tree | Rule-based classification |
| Random Forest | Ensemble classification |
| XGBoost | Gradient boosting classification |
| SVM | Support vector classification |
| Naive Bayes | Probabilistic classification |

#### Criminal Identification

- **Algorithm**: K-Nearest Neighbors
- **Distance Metric**: Euclidean distance
- **K Value**: 5 neighbors
- **Weighting**: Distance-based
- **Preprocessing**: Feature scaling

### Evaluation Metrics

- Accuracy
- Precision
- Recall
- F1-score

---

## 🛠️ Technology Stack

### Backend

- **Framework**: Flask 3.0
- **Programming Language**: Python
- **Database**: MongoDB
- **ML Libraries**: Scikit-learn, XGBoost
- **Data Processing**: Pandas, NumPy
- **Visualization**: Matplotlib, Seaborn
- **API**: RESTful API with CORS support

### Frontend

- **Framework**: React.js 18
- **Build Tool**: Vite 5
- **Routing**: React Router DOM
- **HTTP Client**: Axios
- **Styling**: Custom CSS
- **Design**: Responsive interface

### Machine Learning

- Logistic Regression
- Decision Tree
- Random Forest
- XGBoost
- SVM
- Naive Bayes
- KNN

---

## 🖥️ Hardware and Software Requirements

### Hardware Requirements

- **Processor**: Intel Core i5 / AMD Ryzen or higher
- **RAM**: Minimum 8 GB
- **Recommended RAM**: 16 GB
- **Storage**: Minimum 256 GB
- **Internet**: Required for setup and external resources
- **Display**: Standard monitor
- **Input Devices**: Keyboard and mouse

### Software Requirements

| Software | Requirement |
|---|---|
| Operating System | Windows / Linux |
| Python | 3.8+ |
| Node.js | 16+ |
| MongoDB | Local or Cloud |
| Flask | 3.0 |
| React.js | 18 |
| Vite | 5 |
| Scikit-learn | Required |
| XGBoost | Required |
| Pandas | Required |
| NumPy | Required |
| Matplotlib | Required |
| Seaborn | Required |
| VS Code / Jupyter | Development environment |

---

## 📈 Results

The implemented system provides the following results:

- Successfully supports crime type prediction.
- Supports training and comparison of six machine learning models.
- Automatically selects the best-performing model based on accuracy.
- Provides prediction results with confidence scores.
- Performs suspect identification using KNN.
- Produces top five suspect matches.
- Generates crime heatmaps and statistical charts.
- Provides hourly crime distribution.
- Provides crime type distribution.
- Provides monthly crime trends.
- Provides top locations and crime types.
- Provides an interactive web interface.
- Integrates machine learning, database, REST API, and frontend components into one application.

---

## 📊 Analytics Dashboard

The system provides an analytics dashboard containing:

### Crime Heatmap

- Shows crime distribution based on location and hour.

### Hourly Crime Distribution

- Displays how crime occurrences are distributed across different hours.

### Crime Type Distribution

- Displays the distribution of different crime types.

### Monthly Trends

- Shows changes in crime occurrences across months.

### Location Analysis

- Identifies locations with higher crime occurrences.

---

## 📁 Project Structure

```text
crime-prediction/
│
├── backend/
│   ├── app.py
│   ├── config.py
│   ├── requirements.txt
│   ├── .env
│   │
│   ├── database/
│   │   ├── __init__.py
│   │   └── mongodb.py
│   │
│   ├── models/
│   │   ├── train_crime_type.py
│   │   └── train_criminal_knn.py
│   │
│   ├── routes/
│   │   ├── __init__.py
│   │   ├── train_routes.py
│   │   ├── predict_routes.py
│   │   └── visualization_routes.py
│   │
│   ├── utils/
│   │   ├── __init__.py
│   │   └── dataset_merger.py
│   │
│   └── visualizations/
│       ├── __init__.py
│       └── crime_visualizer.py
│
├── frontend/
│   ├── index.html
│   ├── package.json
│   ├── vite.config.js
│   │
│   └── src/
│       ├── main.jsx
│       ├── App.jsx
│       ├── App.css
│       │
│       ├── services/
│       │   └── api.js
│       │
│       └── pages/
│           ├── HomePage.jsx
│           ├── TrainingPage.jsx
│           ├── CrimeTypePrediction.jsx
│           ├── CriminalPrediction.jsx
│           └── AnalyticsDashboard.jsx
│
└── datasets/
    ├── crime_dataset_india.csv
    ├── Crime_Data_from_2020_to_Present.csv
    └── communities.names
```

---

## 🚀 Installation & Setup

### Prerequisites

- Python 3.8+
- Node.js 16+
- MongoDB
- Git

### Backend Setup

#### 1. Navigate to backend

```powershell
cd backend
```

#### 2. Create virtual environment

```powershell
python -m venv venv
.\venv\Scripts\Activate.ps1
```

#### 3. Install dependencies

```powershell
pip install -r requirements.txt
```

#### 4. Configure environment variables

Create or edit `backend/.env`:

```env
MONGODB_URI=mongodb://localhost:27017/
MONGODB_DB=crime_prediction_db
FLASK_ENV=development
FLASK_DEBUG=True
SECRET_KEY=your-secret-key-here
```

#### 5. Start MongoDB

```powershell
mongod
```

#### 6. Start Flask

```powershell
python app.py
```

Backend server:

```text
http://localhost:5000
```

### Frontend Setup

#### 1. Navigate to frontend

```powershell
cd frontend
```

#### 2. Install dependencies

```powershell
npm install
```

#### 3. Start development server

```powershell
npm run dev
```

Frontend:

```text
http://localhost:5173
```

---

## 📖 Usage

### 1. Train Crime Type Models

1. Open the training page.
2. Select **Train Crime Type Models**.
3. Wait for model training to complete.
4. The system evaluates the available algorithms.
5. The best-performing model is selected.

### 2. Train KNN Model

1. Select **Train KNN Model**.
2. Wait for training to complete.
3. The model becomes available for criminal identification.

### 3. Predict Crime Type

Enter:

- Location
- Time
- Weapon used
- Victim age
- Suspect age
- Month
- Weekday
- District

Then select **Predict Crime Type**.

### 4. Identify Suspects

Enter:

- Crime type
- Location
- Time
- Modus operandi
- District

Then select **Identify Suspects** to view the top five matched suspects.

### 5. View Analytics

Open the Analytics page to view:

- Heatmap
- Hourly distribution
- Crime type distribution
- Monthly trends
- Top locations
- Top crime types

---

## 🔌 API Endpoints

### Training Endpoints

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/train/crime-type` | Train crime type models |
| POST | `/api/train/criminal-knn` | Train KNN model |
| GET | `/api/train/status` | Check training status |

### Prediction Endpoints

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/predict/crime-type` | Predict crime type |
| POST | `/api/predict/criminal` | Identify suspects |
| GET | `/api/predict/models/status` | Check model status |

### Visualization Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/visualization/heatmap` | Get crime heatmap |
| GET | `/api/visualization/statistics` | Get crime statistics |
| GET | `/api/visualization/charts/hour` | Get hourly chart |
| GET | `/api/visualization/charts/type` | Get crime type chart |
| GET | `/api/visualization/charts/monthly` | Get monthly trend |
| GET | `/api/visualization/all` | Get all visualizations |

---

## 🧪 Testing

### Backend Testing

Health check:

```powershell
curl http://localhost:5000/health
```

Root endpoint:

```powershell
curl http://localhost:5000/
```

Training status:

```powershell
curl http://localhost:5000/api/train/status
```

Statistics:

```powershell
curl http://localhost:5000/api/visualization/statistics
```

### Frontend Testing

- Open `http://localhost:5173`.
- Navigate through all available pages.
- Test prediction forms.
- Test criminal identification.
- Verify analytics and visualizations.
- Check API responses.
- Verify error handling and loading states.

---

## 🗄️ Database Schema

### Crime Records Collection

```javascript
{
  crime_id: String,
  crime_type: String,
  location: String,
  latitude: Number,
  longitude: Number,
  date: String,
  time: String,
  victim_age: Number,
  suspect_age: Number,
  weapon_used: String,
  district: String,
  hour: Number,
  month: Number,
  weekday: Number,
  crime_category: String
}
```

---

## 🎨 Frontend Features

- **Responsive Design**: Supports desktop, tablet, and mobile layouts.
- **Modern UI**: Uses cards, gradients, animations, and responsive layouts.
- **Real-time Updates**: Provides loading states and error handling.
- **Data Visualization**: Displays crime analytics through charts and images.
- **Form Validation**: Provides client-side validation.
- **Navigation**: Uses React Router with active navigation states.

---

## 🔐 Security Considerations

- Keep the `SECRET_KEY` secure.
- Store sensitive configuration values in environment variables.
- Enable MongoDB authentication for production.
- Use HTTPS in production.
- Implement API rate limiting.
- Avoid exposing database credentials in source code.

---

## 🐛 Troubleshooting

### MongoDB Connection Failed

- Ensure MongoDB is running.
- Check the MongoDB connection string in `.env`.
- Verify the MongoDB port.

### Python Module Not Found

```powershell
pip install -r requirements.txt
```

### Model Not Found

- Train the crime type model first.
- Train the KNN model.
- Verify the model files in the backend model directory.

### Frontend Installation Error

```powershell
rm -rf node_modules package-lock.json
npm install
```

### Blank Frontend Page

- Check the browser console.
- Verify that the Flask backend is running.
- Check the CORS configuration.
- Verify the frontend API configuration.

### API Calls Fail

- Ensure Flask is running on port `5000`.
- Check the API base URL.
- Verify `vite.config.js`.
- Check backend logs.

---

## 🔮 Future Scope

The system can be further enhanced through:

- Integration of real-time crime data.
- Integration with live surveillance systems.
- Integration with IoT-based data sources.
- GIS-based crime mapping.
- Advanced deep learning models.
- Larger and more diverse crime datasets.
- Cloud deployment for scalability.
- Mobile application development.
- Real-time crime hotspot monitoring.
- Integration with additional law enforcement data sources.
- Improved security and privacy mechanisms.
- Explainable AI techniques.
- Bias detection and fairness improvements in predictive models.

---

## ✅ Conclusion

- The Crime Prediction & Criminal Identification System demonstrates the application of machine learning to crime-related data.
- The system integrates crime type prediction, criminal identification, and crime analytics.
- Multiple machine learning algorithms are trained for crime type classification.
- The best-performing model is selected automatically based on accuracy.
- KNN is used to identify similar suspects from historical crime patterns.
- The analytics dashboard provides visual representations of crime information.
- Flask REST APIs connect the machine learning backend with the React.js frontend.
- MongoDB provides database support for crime records.
- The integrated platform provides a practical environment for machine learning-based crime analysis.

---

## 📚 References

### Dataset References

- UCI Machine Learning Repository
- Public Crime Data
- `crime_dataset_india.csv`
- `Crime_Data_from_2020_to_Present.csv`

### Technical References

- Scikit-learn
- Flask
- React.js
- MongoDB
- XGBoost
- Pandas
- NumPy
- Matplotlib
- Seaborn
- GitHub
- Stack Overflow

---

## 🤝 Contributing

1. Fork the repository.
2. Create a new feature branch.
3. Implement your changes.
4. Test the changes.
5. Commit your changes.
6. Push the branch.
7. Create a pull request.

---

## 📄 License

This project is developed for **educational and academic purposes**.

---

## 👥 Authors

**Crime Prediction & Criminal Identification System**

A full-stack machine learning project combining:

- Machine Learning
- Flask
- React.js
- MongoDB
- REST APIs
- Data Analytics

---

## 🙏 Acknowledgments

- UCI Machine Learning Repository
- Public Crime Data
- Scikit-learn community
- Flask community
- React.js community
- MongoDB community
- GitHub community
- Stack Overflow community

---

<p align="center">

### 🔍 Crime Prediction & Criminal Identification System

**Built with ❤️ using Python, Flask, React.js, MongoDB and Machine Learning**

</p>

