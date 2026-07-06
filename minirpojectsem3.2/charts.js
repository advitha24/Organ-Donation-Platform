// Medical Compatibility Charts - Complete Version


class MedicalCharts {
    constructor() {
        this.charts = {};
        this.colors = this.getThemeColors();
        this.init();
    }


    init() {
        this.setupChartDefaults();
        this.createSurvivalChart();
        this.createKidneyChart();
        this.createHeartChart();
        this.createLungChart();
        this.createCompatibilityMatrix();
        this.createTestingTimeline();
        this.createUrgencyChart();
        this.setupThemeListener();
        this.setupResizeHandler();
    }


    getThemeColors() {
        const theme = document.documentElement.getAttribute('data-theme') || 'dark';
       
        if (theme === 'dark') {
            return {
                primary: '#00a896',
                primaryLight: '#02c39a',
                primaryDark: '#028090',
                secondary: '#05668d',
                success: '#38b000',
                warning: '#ffb703',
                danger: '#e63946',
                info: '#4361ee',
                background: 'rgba(30, 30, 40, 0.5)',
                grid: 'rgba(255, 255, 255, 0.1)',
                text: 'rgba(255, 255, 255, 0.87)',
                textSecondary: 'rgba(255, 255, 255, 0.6)',
                border: 'rgba(255, 255, 255, 0.12)'
            };
        } else {
            return {
                primary: '#028090',
                primaryLight: '#02c39a',
                primaryDark: '#05668d',
                secondary: '#00a896',
                success: '#2a9d8f',
                warning: '#e9c46a',
                danger: '#e76f51',
                info: '#3a86ff',
                background: 'rgba(255, 255, 255, 0.8)',
                grid: 'rgba(0, 0, 0, 0.1)',
                text: 'rgba(0, 0, 0, 0.87)',
                textSecondary: 'rgba(0, 0, 0, 0.6)',
                border: 'rgba(0, 0, 0, 0.12)'
            };
        }
    }


    setupChartDefaults() {
        // Chart.js global defaults
        Chart.defaults.font.family = "'Manrope', 'Segoe UI', Roboto, sans-serif";
        Chart.defaults.font.size = 12;
        Chart.defaults.color = this.colors.textSecondary;
        Chart.defaults.plugins.legend.labels.padding = 20;
        Chart.defaults.plugins.legend.labels.usePointStyle = true;
       
        // Border radius for bar charts
        Chart.defaults.elements.bar.borderRadius = 6;
       
        // Animation settings
        Chart.defaults.animation.duration = 1000;
        Chart.defaults.animation.easing = 'easeOutQuart';
    }


    createSurvivalChart() {
        const ctx = document.getElementById('survivalChart');
        if (!ctx) return;
       
        const gradient = ctx.getContext('2d').createLinearGradient(0, 0, 0, 400);
        gradient.addColorStop(0, this.hexToRgba(this.colors.success, 0.3));
        gradient.addColorStop(1, this.hexToRgba(this.colors.success, 0.05));
       
        this.charts.survival = new Chart(ctx, {
            type: 'line',
            data: {
                labels: ['1 Year', '2 Years', '3 Years', '4 Years', '5 Years', '10 Years'],
                datasets: [{
                    label: '6/6 HLA Match',
                    data: [98.5, 96.2, 94.1, 91.8, 89.3, 72.5],
                    borderColor: this.colors.success,
                    backgroundColor: gradient,
                    borderWidth: 3,
                    tension: 0.4,
                    fill: true,
                    pointBackgroundColor: this.colors.success,
                    pointBorderColor: '#fff',
                    pointBorderWidth: 2,
                    pointRadius: 6,
                    pointHoverRadius: 8
                }, {
                    label: '5/6 HLA Match',
                    data: [96.8, 94.1, 91.2, 88.4, 85.6, 68.3],
                    borderColor: this.colors.primary,
                    backgroundColor: this.hexToRgba(this.colors.primary, 0.1),
                    borderWidth: 2,
                    tension: 0.4,
                    fill: false,
                    borderDash: [5, 5],
                    pointBackgroundColor: this.colors.primary,
                    pointBorderColor: '#fff',
                    pointBorderWidth: 2,
                    pointRadius: 5
                }, {
                    label: '4/6 HLA Match',
                    data: [94.2, 90.5, 87.1, 83.8, 80.2, 62.7],
                    borderColor: this.colors.warning,
                    backgroundColor: this.hexToRgba(this.colors.warning, 0.1),
                    borderWidth: 2,
                    tension: 0.4,
                    fill: false,
                    pointBackgroundColor: this.colors.warning,
                    pointBorderColor: '#fff',
                    pointBorderWidth: 2,
                    pointRadius: 5
                }, {
                    label: '<4/6 HLA Match',
                    data: [88.3, 82.1, 76.8, 71.5, 66.7, 48.2],
                    borderColor: this.colors.danger,
                    backgroundColor: this.hexToRgba(this.colors.danger, 0.1),
                    borderWidth: 2,
                    tension: 0.4,
                    fill: false,
                    pointBackgroundColor: this.colors.danger,
                    pointBorderColor: '#fff',
                    pointBorderWidth: 2,
                    pointRadius: 5
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        position: 'top',
                        labels: {
                            padding: 20,
                            color: this.colors.text,
                            font: {
                                size: 11,
                                weight: '600'
                            }
                        }
                    },
                    tooltip: {
                        backgroundColor: this.colors.background,
                        titleColor: this.colors.text,
                        bodyColor: this.colors.textSecondary,
                        borderColor: this.colors.border,
                        borderWidth: 1,
                        padding: 12,
                        cornerRadius: 8,
                        displayColors: false,
                        callbacks: {
                            label: (context) => {
                                return `${context.dataset.label}: ${context.parsed.y}% survival`;
                            },
                            title: (tooltipItems) => {
                                return `Time: ${tooltipItems[0].label}`;
                            }
                        }
                    }
                },
                scales: {
                    x: {
                        grid: {
                            color: this.colors.grid,
                            drawBorder: false
                        },
                        ticks: {
                            color: this.colors.textSecondary,
                            font: {
                                size: 11,
                                weight: '500'
                            }
                        }
                    },
                    y: {
                        beginAtZero: true,
                        max: 100,
                        grid: {
                            color: this.colors.grid,
                            drawBorder: false
                        },
                        ticks: {
                            color: this.colors.textSecondary,
                            font: {
                                size: 11,
                                weight: '500'
                            },
                            callback: (value) => `${value}%`
                        }
                    }
                },
                interaction: {
                    intersect: false,
                    mode: 'index'
                },
                animation: {
                    duration: 2000,
                    easing: 'easeOutQuart'
                }
            }
        });
    }


    createKidneyChart() {
        const ctx = document.getElementById('kidneyChart');
        if (!ctx) return;
       
        this.charts.kidney = new Chart(ctx, {
            type: 'bar',
            data: {
                labels: ['Living Donor', 'Deceased Donor', 'HLA Identical Sibling', 'Crossmatch Negative', 'High PRA (>80%)'],
                datasets: [{
                    label: '1-Year Survival',
                    data: [98.5, 94.2, 97.8, 96.5, 85.3],
                    backgroundColor: [
                        this.hexToRgba(this.colors.success, 0.9),
                        this.hexToRgba(this.colors.primary, 0.9),
                        this.hexToRgba(this.colors.success, 0.9),
                        this.hexToRgba(this.colors.primary, 0.9),
                        this.hexToRgba(this.colors.warning, 0.9)
                    ],
                    borderColor: [
                        this.colors.success,
                        this.colors.primary,
                        this.colors.success,
                        this.colors.primary,
                        this.colors.warning
                    ],
                    borderWidth: 2,
                    borderRadius: 8,
                    borderSkipped: false
                }, {
                    label: '5-Year Survival',
                    data: [92.1, 84.7, 90.3, 88.6, 72.8],
                    backgroundColor: [
                        this.hexToRgba(this.colors.success, 0.6),
                        this.hexToRgba(this.colors.primary, 0.6),
                        this.hexToRgba(this.colors.success, 0.6),
                        this.hexToRgba(this.colors.primary, 0.6),
                        this.hexToRgba(this.colors.warning, 0.6)
                    ],
                    borderColor: [
                        this.colors.success,
                        this.colors.primary,
                        this.colors.success,
                        this.colors.primary,
                        this.colors.warning
                    ],
                    borderWidth: 2,
                    borderRadius: 8,
                    borderSkipped: false
                }, {
                    label: '10-Year Survival',
                    data: [85.7, 72.5, 82.1, 76.9, 58.4],
                    backgroundColor: [
                        this.hexToRgba(this.colors.success, 0.3),
                        this.hexToRgba(this.colors.primary, 0.3),
                        this.hexToRgba(this.colors.success, 0.3),
                        this.hexToRgba(this.colors.primary, 0.3),
                        this.hexToRgba(this.colors.warning, 0.3)
                    ],
                    borderColor: [
                        this.colors.success,
                        this.colors.primary,
                        this.colors.success,
                        this.colors.primary,
                        this.colors.warning
                    ],
                    borderWidth: 2,
                    borderRadius: 8,
                    borderSkipped: false
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        position: 'top',
                        labels: {
                            color: this.colors.text,
                            font: {
                                size: 11,
                                weight: '600'
                            },
                            padding: 15,
                            usePointStyle: true,
                            pointStyle: 'circle'
                        }
                    },
                    tooltip: {
                        backgroundColor: this.colors.background,
                        titleColor: this.colors.text,
                        bodyColor: this.colors.textSecondary,
                        borderColor: this.colors.border,
                        borderWidth: 1,
                        padding: 12,
                        cornerRadius: 8,
                        callbacks: {
                            label: (context) => {
                                return `${context.dataset.label}: ${context.parsed.y}%`;
                            }
                        }
                    }
                },
                scales: {
                    x: {
                        grid: {
                            display: false,
                            drawBorder: false
                        },
                        ticks: {
                            color: this.colors.textSecondary,
                            font: {
                                size: 10,
                                weight: '500'
                            },
                            maxRotation: 45
                        }
                    },
                    y: {
                        beginAtZero: true,
                        max: 100,
                        grid: {
                            color: this.colors.grid,
                            drawBorder: false
                        },
                        ticks: {
                            color: this.colors.textSecondary,
                            font: {
                                size: 11,
                                weight: '500'
                            },
                            callback: (value) => `${value}%`,
                            padding: 10
                        }
                    }
                },
                animation: {
                    duration: 1500,
                    easing: 'easeOutQuart'
                }
            }
        });
    }


    createHeartChart() {
        const ctx = document.getElementById('heartChart');
        if (!ctx) return;
       
        const radarGradient = ctx.getContext('2d').createLinearGradient(0, 0, 0, 400);
        radarGradient.addColorStop(0, this.hexToRgba(this.colors.danger, 0.3));
        radarGradient.addColorStop(1, this.hexToRgba(this.colors.danger, 0.05));
       
        this.charts.heart = new Chart(ctx, {
            type: 'radar',
            data: {
                labels: ['1 Year', '3 Years', '5 Years', '10 Years', 'Rejection Rate', 'Infection Risk', 'Graft Function'],
                datasets: [{
                    label: 'Current Match',
                    data: [92.5, 85.8, 78.4, 58.7, 25, 30, 88],
                    backgroundColor: radarGradient,
                    borderColor: this.colors.danger,
                    pointBackgroundColor: this.colors.danger,
                    pointBorderColor: '#fff',
                    pointBorderWidth: 2,
                    pointRadius: 5,
                    pointHoverRadius: 7,
                    borderWidth: 3
                }, {
                    label: 'National Average',
                    data: [88.0, 82.1, 75.2, 60.0, 30, 35, 82],
                    backgroundColor: this.hexToRgba(this.colors.primary, 0.1),
                    borderColor: this.colors.primary,
                    pointBackgroundColor: this.colors.primary,
                    pointBorderColor: '#fff',
                    pointBorderWidth: 2,
                    pointRadius: 5,
                    pointHoverRadius: 7,
                    borderWidth: 2,
                    borderDash: [5, 5]
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                scales: {
                    r: {
                        angleLines: {
                            color: this.colors.grid,
                            lineWidth: 1
                        },
                        grid: {
                            color: this.colors.grid,
                            circular: true
                        },
                        pointLabels: {
                            color: this.colors.text,
                            font: {
                                size: 11,
                                weight: '600'
                            },
                            padding: 15
                        },
                        ticks: {
                            backdropColor: 'transparent',
                            color: this.colors.textSecondary,
                            font: {
                                size: 10,
                                weight: '500'
                            },
                            callback: (value) => `${value}%`,
                            stepSize: 20,
                            showLabelBackdrop: false
                        },
                        suggestedMin: 0,
                        suggestedMax: 100
                    }
                },
                plugins: {
                    legend: {
                        position: 'top',
                        labels: {
                            color: this.colors.text,
                            font: {
                                size: 11,
                                weight: '600'
                            },
                            padding: 20
                        }
                    },
                    tooltip: {
                        backgroundColor: this.colors.background,
                        titleColor: this.colors.text,
                        bodyColor: this.colors.textSecondary,
                        borderColor: this.colors.border,
                        borderWidth: 1,
                        padding: 12,
                        cornerRadius: 8,
                        callbacks: {
                            label: (context) => {
                                return `${context.dataset.label}: ${context.parsed.r}%`;
                            }
                        }
                    }
                },
                animation: {
                    duration: 2000,
                    easing: 'easeOutQuart'
                }
            }
        });
    }


    createLungChart() {
        const ctx = document.getElementById('lungChart');
        if (!ctx) return;
       
        this.charts.lung = new Chart(ctx, {
            type: 'doughnut',
            data: {
                labels: ['Successful (5+ Years)', 'Chronic Rejection', 'Infection', 'Other Complications', 'Early Failure (<1 Year)'],
                datasets: [{
                    data: [65, 15, 10, 5, 5],
                    backgroundColor: [
                        this.colors.success,
                        this.colors.warning,
                        this.colors.danger,
                        this.colors.primary,
                        this.colors.info
                    ],
                    borderColor: [
                        this.hexToRgba(this.colors.success, 0.8),
                        this.hexToRgba(this.colors.warning, 0.8),
                        this.hexToRgba(this.colors.danger, 0.8),
                        this.hexToRgba(this.colors.primary, 0.8),
                        this.hexToRgba(this.colors.info, 0.8)
                    ],
                    borderWidth: 2,
                    borderRadius: 6,
                    spacing: 3,
                    hoverOffset: 15
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                cutout: '70%',
                plugins: {
                    legend: {
                        position: 'right',
                        labels: {
                            color: this.colors.text,
                            font: {
                                size: 11,
                                weight: '500'
                            },
                            padding: 20,
                            usePointStyle: true,
                            pointStyle: 'circle'
                        }
                    },
                    tooltip: {
                        backgroundColor: this.colors.background,
                        titleColor: this.colors.text,
                        bodyColor: this.colors.textSecondary,
                        borderColor: this.colors.border,
                        borderWidth: 1,
                        padding: 12,
                        cornerRadius: 8,
                        callbacks: {
                            label: (context) => {
                                const total = context.dataset.data.reduce((a, b) => a + b, 0);
                                const percentage = ((context.raw / total) * 100).toFixed(1);
                                return `${context.label}: ${percentage}% (${context.raw}%)`;
                            }
                        }
                    }
                },
                animation: {
                    animateScale: true,
                    animateRotate: true,
                    duration: 2000,
                    easing: 'easeOutQuart'
                }
            }
        });
    }


    createCompatibilityMatrix() {
        const ctx = document.getElementById('compatibilityMatrix');
        if (!ctx) return;
       
        // Simulated compatibility matrix data
        const parameters = ['ABO', 'HLA-A', 'HLA-B', 'HLA-DR', 'Crossmatch', 'Size', 'Age'];
        const donors = ['Donor A', 'Donor B', 'Donor C', 'Donor D'];
       
        const data = {
            labels: parameters,
            datasets: donors.map((donor, i) => ({
                label: donor,
                data: parameters.map(() => Math.floor(Math.random() * 40) + 60),
                backgroundColor: [
                    this.colors.success,
                    this.colors.primary,
                    this.colors.info,
                    this.colors.warning
                ][i],
                borderColor: [
                    this.hexToRgba(this.colors.success, 0.8),
                    this.hexToRgba(this.colors.primary, 0.8),
                    this.hexToRgba(this.colors.info, 0.8),
                    this.hexToRgba(this.colors.warning, 0.8)
                ][i],
                borderWidth: 1
            }))
        };
       
        this.charts.compatibilityMatrix = new Chart(ctx, {
            type: 'radar',
            data: data,
            options: {
                responsive: true,
                maintainAspectRatio: false,
                scales: {
                    r: {
                        angleLines: {
                            color: this.colors.grid
                        },
                        grid: {
                            color: this.colors.grid
                        },
                        pointLabels: {
                            color: this.colors.text,
                            font: {
                                size: 11,
                                weight: '600'
                            }
                        },
                        ticks: {
                            backdropColor: 'transparent',
                            color: this.colors.textSecondary,
                            callback: (value) => `${value}%`,
                            stepSize: 20
                        },
                        suggestedMin: 0,
                        suggestedMax: 100
                    }
                },
                plugins: {
                    legend: {
                        position: 'bottom',
                        labels: {
                            color: this.colors.text,
                            padding: 20
                        }
                    }
                }
            }
        });
    }


    createTestingTimeline() {
        const ctx = document.getElementById('testingTimeline');
        if (!ctx) return;
       
        const timelineData = {
            labels: ['Blood Typing', 'Infection Screen', 'HLA Typing', 'Crossmatch', 'Organ Tests', 'Final Review'],
            datasets: [{
                label: 'Time (hours)',
                data: [0.5, 3, 5, 4, 2, 1],
                backgroundColor: [
                    this.hexToRgba(this.colors.success, 0.8),
                    this.hexToRgba(this.colors.primary, 0.8),
                    this.hexToRgba(this.colors.info, 0.8),
                    this.hexToRgba(this.colors.warning, 0.8),
                    this.hexToRgba(this.colors.danger, 0.8),
                    this.hexToRgba(this.colors.secondary, 0.8)
                ],
                borderColor: [
                    this.colors.success,
                    this.colors.primary,
                    this.colors.info,
                    this.colors.warning,
                    this.colors.danger,
                    this.colors.secondary
                ],
                borderWidth: 2,
                borderRadius: 8
            }]
        };
       
        this.charts.testingTimeline = new Chart(ctx, {
            type: 'bar',
            data: timelineData,
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        display: false
                    },
                    tooltip: {
                        callbacks: {
                            label: (context) => {
                                return `Duration: ${context.parsed.y} hours`;
                            }
                        }
                    }
                },
                scales: {
                    x: {
                        grid: {
                            display: false
                        },
                        ticks: {
                            color: this.colors.text,
                            font: {
                                size: 11,
                                weight: '600'
                            }
                        }
                    },
                    y: {
                        beginAtZero: true,
                        grid: {
                            color: this.colors.grid
                        },
                        ticks: {
                            color: this.colors.textSecondary,
                            callback: (value) => `${value}h`
                        },
                        title: {
                            display: true,
                            text: 'Time (hours)',
                            color: this.colors.textSecondary
                        }
                    }
                }
            }
        });
    }


    createUrgencyChart() {
        const ctx = document.getElementById('urgencyChart');
        if (!ctx) return;
       
        const urgencyData = {
            labels: ['Status 1A', 'Status 1B', 'Status 2', 'Status 3'],
            datasets: [{
                label: 'Wait Time (hours)',
                data: [72, 168, 720, 2160],
                backgroundColor: [
                    this.hexToRgba(this.colors.danger, 0.8),
                    this.hexToRgba(this.colors.warning, 0.8),
                    this.hexToRgba(this.colors.primary, 0.8),
                    this.hexToRgba(this.colors.success, 0.8)
                ],
                borderColor: [
                    this.colors.danger,
                    this.colors.warning,
                    this.colors.primary,
                    this.colors.success
                ],
                borderWidth: 2
            }]
        };
       
        this.charts.urgencyChart = new Chart(ctx, {
            type: 'horizontalBar',
            data: urgencyData,
            options: {
                responsive: true,
                maintainAspectRatio: false,
                indexAxis: 'y',
                plugins: {
                    legend: {
                        display: false
                    },
                    tooltip: {
                        callbacks: {
                            label: (context) => {
                                const hours = context.parsed.x;
                                const days = (hours / 24).toFixed(1);
                                return `Max wait: ${hours}h (${days} days)`;
                            }
                        }
                    }
                },
                scales: {
                    x: {
                        beginAtZero: true,
                        grid: {
                            color: this.colors.grid
                        },
                        ticks: {
                            color: this.colors.textSecondary,
                            callback: (value) => `${value}h`
                        }
                    },
                    y: {
                        grid: {
                            display: false
                        },
                        ticks: {
                            color: this.colors.text,
                            font: {
                                weight: '600'
                            }
                        }
                    }
                }
            }
        });
    }


    setupThemeListener() {
        window.addEventListener('themechange', (e) => {
            this.updateChartsForTheme(e.detail.theme);
        });
    }


    updateChartsForTheme(theme) {
        // Update colors
        this.colors = this.getThemeColors();
       
        // Update Chart.js defaults
        Chart.defaults.color = this.colors.textSecondary;
       
        // Update all charts
        Object.values(this.charts).forEach(chart => {
            if (chart) {
                chart.destroy();
            }
        });
       
        // Recreate charts with new theme
        this.init();
    }


    setupResizeHandler() {
        let resizeTimeout;
        window.addEventListener('resize', () => {
            clearTimeout(resizeTimeout);
            resizeTimeout = setTimeout(() => {
                this.handleResize();
            }, 250);
        });
    }


    handleResize() {
        Object.values(this.charts).forEach(chart => {
            if (chart) {
                chart.resize();
            }
        });
    }


    hexToRgba(hex, alpha) {
        const r = parseInt(hex.slice(1, 3), 16);
        const g = parseInt(hex.slice(3, 5), 16);
        const b = parseInt(hex.slice(5, 7), 16);
       
        return `rgba(${r}, ${g}, ${b}, ${alpha})`;
    }


    // Dynamic chart update methods
    updateSurvivalChart(newData) {
        if (this.charts.survival && newData) {
            this.charts.survival.data.datasets.forEach((dataset, index) => {
                if (newData[index]) {
                    dataset.data = newData[index];
                }
            });
            this.charts.survival.update();
        }
    }


    updateCompatibilityMatrix(matchData) {
        if (this.charts.compatibilityMatrix && matchData) {
            this.charts.compatibilityMatrix.data.datasets[0].data = matchData;
            this.charts.compatibilityMatrix.update();
        }
    }


    // Create animated progress chart
    createProgressChart(canvasId, value, max = 100) {
        const ctx = document.getElementById(canvasId);
        if (!ctx) return null;
       
        const percentage = (value / max) * 100;
       
        return new Chart(ctx, {
            type: 'doughnut',
            data: {
                datasets: [{
                    data: [percentage, 100 - percentage],
                    backgroundColor: [
                        this.colors.success,
                        this.colors.grid
                    ],
                    borderWidth: 0,
                    cutout: '80%'
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: { display: false },
                    tooltip: { enabled: false }
                },
                animation: {
                    animateRotate: true,
                    animateScale: true,
                    duration: 1500,
                    easing: 'easeOutQuart'
                }
            }
        });
    }


    // Export chart as image
    exportChart(chartId, filename = 'chart') {
        const chart = this.charts[chartId];
        if (chart) {
            const link = document.createElement('a');
            link.download = `${filename}.png`;
            link.href = chart.toBase64Image();
            link.click();
        }
    }


    // Print all charts
    printCharts() {
        window.print();
    }
}


// Initialize charts when DOM is loaded
let medicalChartsInstance = null;


function initMedicalCharts() {
    if (!medicalChartsInstance) {
        medicalChartsInstance = new MedicalCharts();
       
        // Dispatch event when charts are ready
        window.dispatchEvent(new CustomEvent('chartsReady', {
            detail: { charts: medicalChartsInstance }
        }));
    }
    return medicalChartsInstance;
}


// Export for global use
window.MedicalCharts = MedicalCharts;
window.initMedicalCharts = initMedicalCharts;


// Initialize when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    // Wait for medical data to be ready
    window.addEventListener('medicalDataReady', () => {
        const charts = initMedicalCharts();
        console.log('Medical Charts System Initialized with', Object.keys(charts.charts).length, 'charts');
    });
});
