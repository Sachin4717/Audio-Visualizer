# Audio Visualizer

## Overview
I developed the **Audio Visualizer** as a real-time web application that analyzes audio input and generates dynamic visual representations synchronized with sound. The project demonstrates my understanding of full-stack development, real-time data handling, and interactive UI rendering using modern web technologies.

The primary focus of this project is performance, real-time communication, and clean separation between frontend and backend components.

---

## Features
- Real-time audio frequency analysis  
- Interactive and dynamic audio visualizations  
- Smooth canvas-based animations  
- Real-time communication using WebSockets  
- AI-assisted processing using the Gemini API  
- Responsive and modern user interface  

---

## Technology Stack

### Frontend
- React.js  
- Canvas API  
- Web Audio API  
- Tailwind CSS  

### Backend
- Spring Boot  
- Spring WebFlux  
- WebSocket  

### AI Integration
- Gemini API  

---

## System Architecture
1. Audio input is captured using the Web Audio API  
2. Frequency and amplitude data are processed in real time  
3. Visual patterns are rendered dynamically using the Canvas API  
4. WebSocket connections ensure low-latency communication between frontend and backend  
5. AI capabilities are integrated using the Gemini API to enhance processing and interaction  

---

## Project Structure
```
Audio-Visualizer/
├── frontend/
│   ├── src/
│   ├── components/
│   └── App.jsx
│
├── backend/
│   ├── src/main/java/
│   ├── controller/
│   ├── websocket/
│   └── AudioVisualizerApplication.java
│
└── README.md
```

---

## Setup and Installation

### Prerequisites
- Node.js  
- Java 17 or higher  
- Maven  
- Gemini API key  

---

### Frontend Setup
```bash
cd frontend
npm install
npm run dev
```

---

### Backend Setup
```bash
cd backend
mvn spring-boot:run
```

---

### Environment Configuration
Create a `.env` file and add:
```env
GEMINI_API_KEY=your_api_key_here
```

---

## Output
- Real-time audio waveform visualization  
- Circular and frequency-based visual patterns  
- Low-latency synchronized animations  

---

## Learning Outcomes
- Implemented real-time WebSocket communication  
- Gained hands-on experience with audio signal processing  
- Built canvas-based animations for interactive UI  
- Integrated frontend and backend using React and Spring Boot  
- Worked with AI APIs in a production-style setup  

---

## Author
**Sachin Kumar**  
GitHub: https://github.com/Sachin4717  

---

## License
This project is developed for educational and demonstration purposes.

---

### Resume-Ready Description
> I developed a real-time Audio Visualizer using React, Canvas API, Web Audio API, and Spring Boot with WebSocket-based communication and AI integration.
