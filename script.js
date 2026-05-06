let currentValues = {
    temp: 0,
    hum: 0,
    co2: 0
};

const THRESHOLDS = {
    tempMax: 39,
    humMin: 30,
    co2Max: 800
};

// Common options for all gauges
const commonOptions = {
    chart: {
        type: 'radialBar',
        height: 280,
        animations: {
            enabled: true,
            easing: 'easeinout',
            speed: 800,
            dynamicAnimation: {
                enabled: true,
                speed: 350
            }
        }
    },
    plotOptions: {
        radialBar: {
            startAngle: -120,
            endAngle: 120,
            hollow: {
                margin: 15,
                size: '65%',
                background: 'transparent',
            },
            track: {
                background: 'rgba(255, 255, 255, 0.05)',
                strokeWidth: '100%',
                margin: 0, 
                dropShadow: {
                    enabled: true,
                    top: 0,
                    left: 0,
                    blur: 3,
                    opacity: 0.5
                }
            },
            dataLabels: {
                show: true,
                name: {
                    show: false,
                },
                value: {
                    color: '#fff',
                    fontSize: '28px',
                    fontWeight: 600,
                    show: true,
                    offsetY: 10,
                }
            }
        }
    },
    fill: {
        type: 'solid',
    },
    stroke: {
        lineCap: 'round'
    }
};

// Double V0 - Temp
const tempOptions = {
    ...commonOptions,
    series: [0],
    colors: ['#8b5cf6'], // Purple
    plotOptions: {
        radialBar: {
            ...commonOptions.plotOptions.radialBar,
            dataLabels: {
                ...commonOptions.plotOptions.radialBar.dataLabels,
                value: {
                    ...commonOptions.plotOptions.radialBar.dataLabels.value,
                    formatter: function (val) {
                        return currentValues.temp.toFixed(1) + " °C";
                    }
                }
            }
        }
    }
};

// Double V1 - Hum
const humOptions = {
    ...commonOptions,
    series: [0],
    colors: ['#22c55e'], // Green
    plotOptions: {
        radialBar: {
            ...commonOptions.plotOptions.radialBar,
            dataLabels: {
                ...commonOptions.plotOptions.radialBar.dataLabels,
                value: {
                    ...commonOptions.plotOptions.radialBar.dataLabels.value,
                    formatter: function (val) {
                        return currentValues.hum.toFixed(1) + " %";
                    }
                }
            }
        }
    }
};

// Double V2 - CO2
const co2Options = {
    ...commonOptions,
    series: [0],
    colors: ['#a3e635'], // Light Green
    plotOptions: {
        radialBar: {
            ...commonOptions.plotOptions.radialBar,
            dataLabels: {
                ...commonOptions.plotOptions.radialBar.dataLabels,
                value: {
                    ...commonOptions.plotOptions.radialBar.dataLabels.value,
                    formatter: function (val) {
                        return currentValues.co2.toFixed(0) + " ppm";
                    }
                }
            }
        }
    }
};

// Initialize Charts
let tempChart = new ApexCharts(document.querySelector("#temp-chart"), tempOptions);
let humChart = new ApexCharts(document.querySelector("#hum-chart"), humOptions);
let co2Chart = new ApexCharts(document.querySelector("#co2-chart"), co2Options);

tempChart.render();
humChart.render();
co2Chart.render();

function updateDashboard() {
    fetch('/api/data')
        .then(response => response.json())
        .then(data => {
            // Update actual values
            currentValues.temp = data.temperature;
            currentValues.hum = data.humidity;
            currentValues.co2 = data.co2;

            // Update charts with percentages
            tempChart.updateSeries([data.temperature]); // 0-100% scale works for temp directly in this case
            humChart.updateSeries([data.humidity]);     // 0-100% scale works for humidity
            
            let co2Percentage = (data.co2 / 1024) * 100;
            if (co2Percentage > 100) co2Percentage = 100;
            co2Chart.updateSeries([co2Percentage]);
            
            // Update timestamp
            document.getElementById('last-updated').textContent = `System Active - ${data.last_updated}`;
            
            // Evaluate conditions
            evaluateStatus(data.temperature, data.humidity, data.co2);
        })
        .catch(error => console.error('Error fetching data:', error));
}

function evaluateStatus(temp, hum, co2) {
    let alertMessages = [];
    let isAlert = false;

    if (temp > THRESHOLDS.tempMax) {
        alertMessages.push('High Temperature (> 39°C)');
        isAlert = true;
    }

    if (hum < THRESHOLDS.humMin && hum > 0) { 
        alertMessages.push('Low Humidity (< 30%)');
        isAlert = true;
    }

    if (co2 > THRESHOLDS.co2Max) {
        alertMessages.push('High CO2 - Possible Weevil Infestation (> 800 ppm)');
        isAlert = true;
    }

    const alertBanner = document.getElementById('alert-banner');
    const alertMessage = document.getElementById('alert-message');
    
    if (isAlert) {
        alertMessage.innerHTML = alertMessages.join('<br>') + '<br><b>Action: Aeration fans and alerts triggered.</b>';
        alertBanner.style.display = 'block';
    } else {
        alertBanner.style.display = 'none';
    }
}

// Fetch data every 2 seconds
setInterval(updateDashboard, 2000);

// Initial fetch
updateDashboard();
