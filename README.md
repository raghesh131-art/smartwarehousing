# Smart Warehousing with IoT for Grain Preservation

**Project Specification 147**
**Domain:** Supply Chain / IoT / Post-Harvest Technology

## Societal Problem
FPOs store grains to sell later when prices rise. However, moisture and pests in warehouses cause massive losses (spoilage/infestation).

## UN SDG Mapping
**Goal 2:** Zero Hunger.

## Brief Methodology
Deployment of wireless IoT sensors (Temp, Humidity, CO2) inside grain silos/bags. CO2 spikes indicate pest infestation (respiration). The system automatically triggers Aeration Fans or alerts the manager to fumigate.

## Sample Algorithmic Steps
1. **Data Stream:**
   - Sensor A (Deep inside grain): Temp=35°C, Humidity=70%.
   - Sensor B (Ambient): Temp=25°C, Humidity=50%.
2. **Analysis:**
   - Grain is heating up (hotspot detected).
   - Equilibrium Moisture Content (EMC) calculation.
3. **Control Logic:**
   - If Grain_Temp > Ambient_Temp + 5°C: Turn ON Aeration Fan to cool.
   - If CO2 > 600 ppm: Alert "Possible Weevil Infestation."

## Technical Requirements
- **Sensors:** SHT31 (Temp/Hum) / DHT11, CO2 sensor (Analog).
- **Actuation:** Relay module for fans.
- **Controller/Platform:** ESP8266 + Blynk Platform + I2C LCD Display

## Expected Outcomes
- Reduction in storage losses to <1%.
- Extended shelf life allowing farmers to sell off-season.
