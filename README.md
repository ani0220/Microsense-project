
# MICROSENSE – Microplastic Detection System

MICROSENSE is a proposed optical-based system designed to screen water samples for potential microplastic contamination. The project combines optical sensing, signal processing, and IoT-based monitoring to provide an interactive and user-friendly way of observing changes in water samples.

The system uses a light source and a photodiode sensor to measure changes in transmitted light intensity when a water sample is placed inside an optical chamber. The collected sensor data can be processed and displayed through a web-based dashboard.

## 🎯 Project Objectives

- Develop an optical-based approach for screening potential microplastic contamination in water.
- Measure changes in light intensity using a photodiode sensor.
- Process sensor readings to calculate optical attenuation.
- Display sensor readings and analysis through a web dashboard.
- Build a system that can be further developed for real-time monitoring and IoT integration.

## ⚙️ Proposed Working Principle

1. A water sample is placed inside the optical sensing chamber.
2. A UV/blue LED acts as the light source.
3. Light passes through the water sample.
4. A BPW34 photodiode detects the transmitted light intensity.
5. The sensor signal is conditioned and processed by the ESP32.
6. The processed readings are sent to the connected laptop or monitoring platform.
7. The website displays the readings, attenuation values, sample status, and analysis.

## 🧰 Hardware Components

- ESP32 Microcontroller
- UV/Blue LED Light Source
- BPW34 Photodiode
- Signal Conditioning / Transimpedance Amplifier
- Optical Sensing Chamber
- Connecting Wires and Supporting Electronic Components

## 💻 Technologies Used

- **Frontend:** React.js, TypeScript
- **Styling:** HTML, CSS, Tailwind CSS
- **Build Tool:** Vite
- **Charts & Visualization:** Recharts
- **Icons:** Lucide Icons
- **Hardware Interface:** ESP32
- **Communication:** USB Serial / Wi-Fi (planned integration)

## ✨ Website Features

- **Dashboard:** Overview of system activity and sample analysis.
- **Live Monitoring:** Displays optical intensity and sensor readings.
- **Sample Analysis:** Presents calculated attenuation and sample observations.
- **Detection History:** Maintains records of previous sample analyses.
- **Analytics:** Visualizes sensor readings and analysis trends.
- **Device Information:** Displays system and device details.
- **Responsive Interface:** Designed for convenient use on different screen sizes.

## 📊 Optical Attenuation

The system uses optical attenuation to observe the reduction in transmitted light intensity.

The attenuation percentage is calculated using:

\[
A(\%) = \frac{I_b-I_m}{I_b}\times100
\]

Where:

- \(I_b\) = Baseline light intensity
- \(I_m\) = Measured light intensity
- \(A\) = Optical attenuation percentage

Higher attenuation indicates a greater reduction in transmitted light. However, this change alone cannot confirm the presence or concentration of microplastics.

## 🚧 Project Status

MICROSENSE is currently under development. The web dashboard demonstrates the proposed monitoring interface and may use simulated sensor readings during the demonstration phase.

Integration with the actual optical sensing hardware, real-time data acquisition, calibration, and experimental validation are planned as part of further development.

## 🔮 Future Scope

- Integration of the complete optical sensing hardware.
- Real-time ESP32 data acquisition.
- USB Serial and Wi-Fi communication.
- Improved sensor calibration and signal processing.
- Testing with controlled water samples.
- Validation against established microplastic identification methods.
- Cloud-based data storage and remote monitoring.

## ⚠️ Important Note

Optical attenuation is not a direct or specific measurement of microplastics. Other suspended particles, turbidity, bubbles, and dissolved or coloured substances may also affect light transmission. Reliable microplastic detection requires controlled experiments, calibration, and validation using appropriate reference methods.

## 👨‍💻 Project

**Project Name:** MICROSENSE  
**Project Title:** Development of a System for Detection of Microplastics  
**Domain:** Embedded Systems | IoT | Optical Sensing | Water Quality Monitoring

---

*MICROSENSE aims to explore an accessible optical sensing approach for monitoring potential microplastic contamination in water.*

