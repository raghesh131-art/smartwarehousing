from flask import Flask, render_template, request, jsonify
from datetime import datetime

app = Flask(__name__)

# In-memory storage for the latest sensor data
sensor_data = {
    "temperature": 0.0,
    "humidity": 0.0,
    "co2": 0.0,
    "last_updated": "Waiting for data..."
}

@app.route('/')
def index():
    return render_template('index.html')

@app.route('/api/data', methods=['GET'])
def get_data():
    return jsonify(sensor_data)

@app.route('/api/update', methods=['POST', 'GET'])
def update_data():
    global sensor_data
    
    # Allow GET or POST for ease of use with simple microcontrollers
    if request.method == 'POST':
        if request.is_json:
            data = request.get_json()
        else:
            data = request.form
    else:
        data = request.args

    if 'temperature' in data:
        sensor_data['temperature'] = float(data['temperature'])
    if 'humidity' in data:
        sensor_data['humidity'] = float(data['humidity'])
    if 'co2' in data:
        sensor_data['co2'] = float(data['co2'])
        
    sensor_data['last_updated'] = datetime.now().strftime("%Y-%m-%d %H:%M:%S")
    
    return jsonify({"status": "success", "message": "Data updated successfully"})

if __name__ == '__main__':
    app.run(host='0.0.0.0', port=5000, debug=True)
