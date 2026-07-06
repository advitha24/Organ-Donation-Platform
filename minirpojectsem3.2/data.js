// Medical Data and Algorithms for OrganMatch AI - Complete Version


class MedicalData {
    constructor() {
        this.bloodTypes = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'];
        this.hlaTypes = this.generateHLATypes();
        this.organTypes = ['Kidney', 'Heart', 'Liver', 'Lungs', 'Pancreas', 'Intestine'];
        this.compatibilityData = this.generateCompatibilityData();
        this.testingStandards = this.getTestingStandards();
        this.survivalRates = this.getSurvivalRates();
        this.emergencyLevels = this.getEmergencyLevels();
        this.sampleDonors = this.generateSampleDonors(12);
        this.sampleRecipients = this.generateSampleRecipients(6);
        this.currentMatches = [];
    }


    // Generate comprehensive HLA types database
    generateHLATypes() {
        return {
            'A': [
                'A*01:01', 'A*01:02', 'A*02:01', 'A*02:02', 'A*02:03', 'A*02:04', 'A*02:05',
                'A*02:06', 'A*02:07', 'A*02:08', 'A*02:09', 'A*02:10', 'A*02:11', 'A*02:12',
                'A*03:01', 'A*03:02', 'A*11:01', 'A*11:02', 'A*23:01', 'A*24:02', 'A*24:03',
                'A*25:01', 'A*26:01', 'A*26:02', 'A*29:01', 'A*29:02', 'A*30:01', 'A*30:02',
                'A*31:01', 'A*32:01', 'A*33:01', 'A*33:02', 'A*34:01', 'A*34:02', 'A*36:01',
                'A*43:01', 'A*66:01', 'A*68:01', 'A*68:02', 'A*69:01', 'A*74:01', 'A*80:01'
            ],
            'B': [
                'B*07:02', 'B*07:04', 'B*08:01', 'B*08:02', 'B*13:01', 'B*13:02', 'B*14:01',
                'B*14:02', 'B*15:01', 'B*15:02', 'B*15:03', 'B*15:04', 'B*18:01', 'B*18:02',
                'B*27:02', 'B*27:04', 'B*27:05', 'B*35:01', 'B*35:02', 'B*35:03', 'B*37:01',
                'B*38:01', 'B*39:01', 'B*39:02', 'B*40:01', 'B*40:02', 'B*41:01', 'B*42:01',
                'B*44:02', 'B*44:03', 'B*45:01', 'B*46:01', 'B*47:01', 'B*48:01', 'B*49:01',
                'B*50:01', 'B*51:01', 'B*51:02', 'B*52:01', 'B*53:01', 'B*54:01', 'B*55:01',
                'B*55:02', 'B*56:01', 'B*57:01', 'B*57:02', 'B*58:01', 'B*58:02', 'B*59:01',
                'B*67:01', 'B*73:01', 'B*78:01', 'B*81:01', 'B*82:01'
            ],
            'C': [
                'C*01:02', 'C*01:03', 'C*02:02', 'C*02:03', 'C*03:02', 'C*03:03', 'C*03:04',
                'C*04:01', 'C*04:03', 'C*05:01', 'C*06:02', 'C*07:01', 'C*07:02', 'C*08:01',
                'C*12:02', 'C*12:03', 'C*14:02', 'C*15:02', 'C*15:04', 'C*16:01', 'C*17:01',
                'C*18:01'
            ],
            'DRB1': [
                'DRB1*01:01', 'DRB1*01:02', 'DRB1*01:03', 'DRB1*03:01', 'DRB1*03:02',
                'DRB1*04:01', 'DRB1*04:02', 'DRB1*04:03', 'DRB1*04:04', 'DRB1*04:05',
                'DRB1*04:06', 'DRB1*04:07', 'DRB1*04:08', 'DRB1*07:01', 'DRB1*08:01',
                'DRB1*08:02', 'DRB1*08:03', 'DRB1*08:04', 'DRB1*09:01', 'DRB1*10:01',
                'DRB1*11:01', 'DRB1*11:02', 'DRB1*11:03', 'DRB1*11:04', 'DRB1*12:01',
                'DRB1*12:02', 'DRB1*13:01', 'DRB1*13:02', 'DRB1*13:03', 'DRB1*14:01',
                'DRB1*14:02', 'DRB1*14:03', 'DRB1*15:01', 'DRB1*15:02', 'DRB1*15:03',
                'DRB1*16:01', 'DRB1*16:02'
            ],
            'DQB1': [
                'DQB1*02:01', 'DQB1*02:02', 'DQB1*03:01', 'DQB1*03:02', 'DQB1*03:03',
                'DQB1*03:04', 'DQB1*03:05', 'DQB1*04:01', 'DQB1*04:02', 'DQB1*05:01',
                'DQB1*05:02', 'DQB1*05:03', 'DQB1*06:01', 'DQB1*06:02', 'DQB1*06:03',
                'DQB1*06:04'
            ]
        };
    }


    // Generate comprehensive compatibility data
    generateCompatibilityData() {
        return {
            bloodTypeCompatibility: {
                'O-': ['O-', 'O+', 'A-', 'A+', 'B-', 'B+', 'AB-', 'AB+'], // Universal donor
                'O+': ['O+', 'A+', 'B+', 'AB+'],
                'A-': ['A-', 'A+', 'AB-', 'AB+'],
                'A+': ['A+', 'AB+'],
                'B-': ['B-', 'B+', 'AB-', 'AB+'],
                'B+': ['B+', 'AB+'],
                'AB-': ['AB-', 'AB+'],
                'AB+': ['AB+'] // Universal recipient
            },
           
            hlaMatchingWeights: {
                'A': { weight: 0.25, critical: true },
                'B': { weight: 0.30, critical: true },
                'DRB1': { weight: 0.35, critical: true },
                'C': { weight: 0.05, critical: false },
                'DQB1': { weight: 0.05, critical: false }
            },
           
            crossmatchThresholds: {
                'flowCytometry': { threshold: 100, critical: true },
                'cdc': { threshold: 20, critical: true },
                'virtual': { threshold: 0, critical: false }
            },
           
            organSpecificRequirements: {
                'Kidney': {
                    hlaImportance: 0.9,
                    crossmatchRequired: true,
                    sizeMatching: 0.7,
                    coldIschemiaTime: 24,
                    weightRange: [0.8, 1.2],
                    ageRange: [18, 70]
                },
                'Heart': {
                    hlaImportance: 0.6,
                    crossmatchRequired: false,
                    sizeMatching: 0.9,
                    coldIschemiaTime: 4,
                    weightRange: [0.9, 1.1],
                    ageRange: [18, 65]
                },
                'Liver': {
                    hlaImportance: 0.4,
                    crossmatchRequired: false,
                    sizeMatching: 0.8,
                    coldIschemiaTime: 12,
                    weightRange: [0.7, 1.3],
                    ageRange: [18, 70]
                },
                'Lungs': {
                    hlaImportance: 0.7,
                    crossmatchRequired: false,
                    sizeMatching: 0.95,
                    coldIschemiaTime: 6,
                    weightRange: [0.85, 1.15],
                    ageRange: [18, 65]
                },
                'Pancreas': {
                    hlaImportance: 0.8,
                    crossmatchRequired: true,
                    sizeMatching: 0.6,
                    coldIschemiaTime: 18,
                    weightRange: [0.7, 1.3],
                    ageRange: [18, 60]
                },
                'Intestine': {
                    hlaImportance: 0.5,
                    crossmatchRequired: false,
                    sizeMatching: 0.7,
                    coldIschemiaTime: 8,
                    weightRange: [0.8, 1.2],
                    ageRange: [18, 60]
                }
            },
           
            geographicalPriority: {
                'local': { radius: 100, priority: 1.0 },
                'regional': { radius: 250, priority: 0.8 },
                'national': { radius: 500, priority: 0.6 },
                'international': { radius: 1000, priority: 0.4 }
            }
        };
    }


    // Get comprehensive testing standards
    getTestingStandards() {
        return {
            mandatoryTests: [
                {
                    id: 'abo_rh',
                    name: 'ABO/Rh Typing',
                    method: 'Serology',
                    time: '15-30 min',
                    critical: true,
                    description: 'Determines blood group compatibility',
                    parameters: ['A antigen', 'B antigen', 'Rh factor'],
                    equipment: ['Blood typing kit', 'Centrifuge', 'Microscope'],
                    accuracy: 99.9
                },
                {
                    id: 'hla_typing',
                    name: 'HLA Typing',
                    method: 'Molecular (PCR-SSO/SSP)',
                    time: '4-6 hours',
                    critical: true,
                    description: 'Identifies human leukocyte antigens',
                    parameters: ['HLA-A', 'HLA-B', 'HLA-DRB1', 'HLA-C', 'HLA-DQB1'],
                    equipment: ['PCR machine', 'Sequence analyzer', 'Electrophoresis'],
                    accuracy: 99.5
                },
                {
                    id: 'crossmatch',
                    name: 'Crossmatch',
                    method: 'Flow Cytometry/CDC',
                    time: '3-4 hours',
                    critical: true,
                    description: 'Detects donor-specific antibodies',
                    parameters: ['T-cell', 'B-cell', 'Complement', 'IgG antibodies'],
                    equipment: ['Flow cytometer', 'Centrifuge', 'Microscope'],
                    accuracy: 98.0
                },
                {
                    id: 'infectious',
                    name: 'Infectious Disease Panel',
                    method: 'Serology/PCR',
                    time: '2-4 hours',
                    critical: true,
                    description: 'Screens for transmissible diseases',
                    parameters: ['HIV', 'Hepatitis B', 'Hepatitis C', 'CMV', 'EBV', 'Syphilis'],
                    equipment: ['ELISA reader', 'PCR machine', 'Incubator'],
                    accuracy: 99.0
                }
            ],
           
            additionalTests: [
                {
                    id: 'pra',
                    name: 'PRA Screening',
                    method: 'Luminex',
                    time: '2 hours',
                    critical: false,
                    description: 'Measures panel reactive antibodies',
                    parameters: ['Class I PRA', 'Class II PRA', 'Specificity'],
                    equipment: ['Luminex analyzer', 'Incubator'],
                    accuracy: 95.0
                },
                {
                    id: 'dsa',
                    name: 'DSA Identification',
                    method: 'Single Antigen Bead',
                    time: '6-8 hours',
                    critical: false,
                    description: 'Identifies specific donor antibodies',
                    parameters: ['MFI value', 'Antibody specificity', 'IgG subclass'],
                    equipment: ['Luminex analyzer', 'Incubator'],
                    accuracy: 97.5
                },
                {
                    id: 'virtual_crossmatch',
                    name: 'Virtual Crossmatch',
                    method: 'Algorithm-based',
                    time: '30 min',
                    critical: false,
                    description: 'Predicts crossmatch based on antibody history',
                    parameters: ['HLA antibody profile', 'Donor HLA type'],
                    equipment: ['Computer system', 'Database'],
                    accuracy: 92.0
                },
                {
                    id: 'killer_cell',
                    name: 'Killer Cell IgG',
                    method: 'Flow Cytometry',
                    time: '2-3 hours',
                    critical: false,
                    description: 'Measures anti-HLA antibodies',
                    parameters: ['KIR antibodies', 'NK cell activation'],
                    equipment: ['Flow cytometer', 'Centrifuge'],
                    accuracy: 96.0
                }
            ],
           
            organSpecificTests: {
                'Heart': [
                    { name: 'Echocardiogram', duration: '30 min', critical: true },
                    { name: 'Cardiac Catheterization', duration: '1-2 hours', critical: true },
                    { name: 'ECG', duration: '10 min', critical: false },
                    { name: 'Stress Test', duration: '45 min', critical: false }
                ],
                'Lungs': [
                    { name: 'Pulmonary Function Tests', duration: '1 hour', critical: true },
                    { name: 'Arterial Blood Gas', duration: '15 min', critical: true },
                    { name: 'CT Scan', duration: '30 min', critical: false },
                    { name: 'Bronchoscopy', duration: '1 hour', critical: false }
                ],
                'Liver': [
                    { name: 'Liver Function Tests', duration: '2 hours', critical: true },
                    { name: 'Ultrasound', duration: '30 min', critical: true },
                    { name: 'Biopsy', duration: '1 hour', critical: false },
                    { name: 'Fibroscan', duration: '20 min', critical: false }
                ],
                'Kidney': [
                    { name: 'Renal Function Tests', duration: '2 hours', critical: true },
                    { name: 'Ultrasound', duration: '30 min', critical: true },
                    { name: 'Glomerular Filtration Rate', duration: '4 hours', critical: false },
                    { name: 'Renal Scan', duration: '1 hour', critical: false }
                ]
            },
           
            testingProtocols: {
                'urgent': {
                    totalTime: 6,
                    parallelTests: true,
                    priority: 'STAT',
                    notification: 'Immediate'
                },
                'standard': {
                    totalTime: 24,
                    parallelTests: true,
                    priority: 'High',
                    notification: '4 hours'
                },
                'routine': {
                    totalTime: 48,
                    parallelTests: false,
                    priority: 'Normal',
                    notification: '24 hours'
                }
            }
        };
    }


    // Get survival rates based on compatibility
    getSurvivalRates() {
        return {
            kidney: {
                '6/6 HLA Match': {
                    '1year': 98.5, '2year': 96.2, '3year': 94.1,
                    '4year': 91.8, '5year': 89.3, '10year': 72.5
                },
                '5/6 HLA Match': {
                    '1year': 96.8, '2year': 94.1, '3year': 91.2,
                    '4year': 88.4, '5year': 85.6, '10year': 68.3
                },
                '4/6 HLA Match': {
                    '1year': 94.2, '2year': 90.5, '3year': 87.1,
                    '4year': 83.8, '5year': 80.2, '10year': 62.7
                },
                '3/6 HLA Match': {
                    '1year': 91.5, '2year': 86.8, '3year': 82.4,
                    '4year': 78.1, '5year': 74.3, '10year': 56.9
                },
                '2/6 HLA Match': {
                    '1year': 88.3, '2year': 82.1, '3year': 76.8,
                    '4year': 71.5, '5year': 66.7, '10year': 48.2
                }
            },
           
            heart: {
                'Excellent Match': {
                    '1year': 92.5, '2year': 89.2, '3year': 85.8,
                    '4year': 82.1, '5year': 78.4, '10year': 58.7
                },
                'Good Match': {
                    '1year': 89.8, '2year': 85.6, '3year': 81.2,
                    '4year': 76.8, '5year': 72.1, '10year': 52.3
                },
                'Average Match': {
                    '1year': 86.3, '2year': 81.1, '3year': 75.8,
                    '4year': 70.5, '5year': 65.2, '10year': 45.6
                },
                'Poor Match': {
                    '1year': 82.1, '2year': 75.4, '3year': 68.9,
                    '4year': 62.3, '5year': 56.1, '10year': 38.2
                }
            },
           
            liver: {
                'Excellent Match': {
                    '1year': 94.2, '2year': 91.5, '3year': 88.2,
                    '4year': 84.8, '5year': 81.3, '10year': 65.4
                },
                'Good Match': {
                    '1year': 91.8, '2year': 88.2, '3year': 84.1,
                    '4year': 80.2, '5year': 76.3, '10year': 58.9
                },
                'Average Match': {
                    '1year': 88.5, '2year': 84.1, '3year': 79.2,
                    '4year': 74.6, '5year': 70.1, '10year': 51.3
                }
            },
           
            lungs: {
                'Excellent Match': {
                    '1year': 90.5, '2year': 86.2, '3year': 81.8,
                    '4year': 77.3, '5year': 72.9, '10year': 52.1
                },
                'Good Match': {
                    '1year': 87.2, '2year': 82.1, '3year': 76.8,
                    '4year': 71.5, '5year': 66.3, '10year': 45.8
                },
                'Average Match': {
                    '1year': 83.6, '2year': 77.4, '3year': 71.2,
                    '4year': 65.1, '5year': 59.3, '10year': 38.7
                }
            }
        };
    }


    // Get emergency levels and criteria
    getEmergencyLevels() {
        return {
            'Status 1A': {
                level: 'Highest',
                criteria: [
                    'Life expectancy < 7 days without transplant',
                    'In ICU with mechanical support',
                    'Requires continuous infusion',
                    'High risk of mortality'
                ],
                maxWaitTime: 72, // hours
                priorityScore: 100,
                notificationInterval: 1 // hours
            },
            'Status 1B': {
                level: 'High',
                criteria: [
                    'Requires continuous medical care',
                    'Hospitalized',
                    'Mechanical support needed intermittently',
                    'Moderate risk of mortality'
                ],
                maxWaitTime: 168, // hours
                priorityScore: 85,
                notificationInterval: 4 // hours
            },
            'Status 2': {
                level: 'Medium',
                criteria: [
                    'Clinically stable',
                    'Can wait at home',
                    'Regular follow-up needed',
                    'Low risk of immediate mortality'
                ],
                maxWaitTime: 720, // hours (30 days)
                priorityScore: 65,
                notificationInterval: 24 // hours
            },
            'Status 3': {
                level: 'Low',
                criteria: [
                    'Clinically stable',
                    'Long-term wait possible',
                    'Minimal symptoms',
                    'Good quality of life'
                ],
                maxWaitTime: 2160, // hours (90 days)
                priorityScore: 40,
                notificationInterval: 168 // hours (7 days)
            }
        };
    }


    // Generate comprehensive donor data
    generateSampleDonors(count = 12) {
        const donors = [];
        const cities = [
            { name: 'New York', lat: 40.7128, lng: -74.0060 },
            { name: 'Los Angeles', lat: 34.0522, lng: -118.2437 },
            { name: 'Chicago', lat: 41.8781, lng: -87.6298 },
            { name: 'Houston', lat: 29.7604, lng: -95.3698 },
            { name: 'Phoenix', lat: 33.4484, lng: -112.0740 },
            { name: 'Philadelphia', lat: 39.9526, lng: -75.1652 },
            { name: 'San Antonio', lat: 29.4241, lng: -98.4936 },
            { name: 'San Diego', lat: 32.7157, lng: -117.1611 },
            { name: 'Dallas', lat: 32.7767, lng: -96.7970 },
            { name: 'San Jose', lat: 37.3382, lng: -121.8863 }
        ];


        for (let i = 0; i < count; i++) {
            const bloodType = this.bloodTypes[Math.floor(Math.random() * this.bloodTypes.length)];
            const organ = this.organTypes[Math.floor(Math.random() * 4)]; // First 4 organs
            const city = cities[Math.floor(Math.random() * cities.length)];
            const age = Math.floor(Math.random() * 45) + 18;
            const weight = Math.floor(Math.random() * 50) + 50;
            const height = Math.floor(Math.random() * 50) + 150;
           
            donors.push({
                id: `DON${1000 + i}`,
                name: `Donor ${1000 + i}`,
                bloodType,
                hla: this.generateRandomHLA(),
                age,
                weight,
                height,
                bmi: (weight / ((height/100) * (height/100))).toFixed(1),
                organ: organ,
                organStatus: this.getOrganStatus(organ),
                location: {
                    city: city.name,
                    lat: city.lat + (Math.random() * 2 - 1),
                    lng: city.lng + (Math.random() * 2 - 1)
                },
                cmv: Math.random() > 0.5 ? 'Positive' : 'Negative',
                ebv: Math.random() > 0.5 ? 'Positive' : 'Negative',
                status: Math.random() > 0.3 ? 'Available' : 'Under Evaluation',
                lastUpdated: new Date(Date.now() - Math.random() * 7 * 24 * 60 * 60 * 1000).toISOString(),
                tests: this.generateDonorTests(organ),
                hospital: `Hospital ${String.fromCharCode(65 + Math.floor(Math.random() * 5))}`,
                distance: Math.floor(Math.random() * 400) + 50,
                matchScore: Math.floor(Math.random() * 30) + 70
            });
        }
       
        return donors;
    }


    getOrganStatus(organ) {
        const statuses = {
            'Kidney': ['Excellent', 'Good', 'Fair'],
            'Heart': ['Excellent', 'Good'],
            'Liver': ['Excellent', 'Good', 'Mild Steatosis'],
            'Lungs': ['Excellent', 'Good']
        };
        const available = statuses[organ] || ['Good'];
        return available[Math.floor(Math.random() * available.length)];
    }


    generateDonorTests(organ) {
        const tests = {
            'Kidney': ['Creatinine: 1.2 mg/dL', 'eGFR: 85 mL/min', 'Proteinuria: Negative'],
            'Heart': ['EF: 65%', 'No CAD', 'Normal valves'],
            'Liver': ['ALT: 25 U/L', 'AST: 28 U/L', 'Bilirubin: 0.8 mg/dL'],
            'Lungs': ['FEV1: 85%', 'FVC: 90%', 'PaO2: 95 mmHg']
        };
        return tests[organ] || ['All tests normal'];
    }


    generateRandomHLA() {
        const hla = {};
        Object.keys(this.hlaTypes).forEach(locus => {
            const alleles = this.hlaTypes[locus];
            hla[locus] = [
                alleles[Math.floor(Math.random() * alleles.length)],
                alleles[Math.floor(Math.random() * alleles.length)]
            ];
        });
        return hla;
    }


    // Generate comprehensive recipient data
    generateSampleRecipients(count = 6) {
        const recipients = [];
        const conditions = this.getEmergencyLevels();
        const conditionKeys = Object.keys(conditions);
       
        for (let i = 0; i < count; i++) {
            const condition = conditionKeys[Math.floor(Math.random() * conditionKeys.length)];
            const organNeeded = this.organTypes[Math.floor(Math.random() * 4)];
            const waitTime = Math.floor(Math.random() * conditions[condition].maxWaitTime);
            const pra = Math.floor(Math.random() * 100);
           
            recipients.push({
                id: `REC${2000 + i}`,
                name: `Recipient ${2000 + i}`,
                bloodType: this.bloodTypes[Math.floor(Math.random() * this.bloodTypes.length)],
                hla: this.generateRandomHLA(),
                age: Math.floor(Math.random() * 60) + 10,
                weight: Math.floor(Math.random() * 50) + 50,
                height: Math.floor(Math.random() * 50) + 150,
                condition,
                organNeeded,
                pra,
                dsa: pra > 80 ? this.generateRandomDSA() : [],
                waitTime, // hours
                location: {
                    city: `City ${i+1}`,
                    lat: 40 + Math.random() * 10,
                    lng: -100 + Math.random() * 40
                },
                hospital: `Medical Center ${String.fromCharCode(65 + i)}`,
                urgency: conditions[condition].priorityScore,
                medicalHistory: this.generateMedicalHistory(organNeeded),
                currentTreatment: this.generateCurrentTreatment(condition),
                lastUpdate: new Date().toISOString()
            });
        }
       
        return recipients;
    }


    generateRandomDSA() {
        const antigens = ['A2', 'B7', 'DR4', 'DR17', 'DQ2'];
        const count = Math.floor(Math.random() * 3) + 1;
        const dsa = [];
        for (let i = 0; i < count; i++) {
            dsa.push({
                antigen: antigens[Math.floor(Math.random() * antigens.length)],
                mfi: Math.floor(Math.random() * 15000) + 1000,
                strength: ['Weak', 'Moderate', 'Strong'][Math.floor(Math.random() * 3)]
            });
        }
        return dsa;
    }


    generateMedicalHistory(organ) {
        const histories = {
            'Kidney': ['Hypertension', 'Diabetes Type 2', 'Glomerulonephritis'],
            'Heart': ['Coronary Artery Disease', 'Cardiomyopathy', 'Valvular Disease'],
            'Liver': ['Cirrhosis', 'Hepatitis C', 'Alcoholic Liver Disease'],
            'Lungs': ['COPD', 'Cystic Fibrosis', 'Pulmonary Fibrosis']
        };
        return histories[organ] || ['Chronic condition'];
    }


    generateCurrentTreatment(condition) {
        const treatments = {
            'Status 1A': ['ICU', 'Mechanical Ventilation', 'Vasoactive drugs'],
            'Status 1B': ['Hospital ward', 'Oxygen therapy', 'IV medications'],
            'Status 2': ['Home care', 'Oral medications', 'Regular monitoring'],
            'Status 3': ['Outpatient', 'Conservative management', 'Regular follow-up']
        };
        return treatments[condition] || ['Standard care'];
    }


    // Main compatibility calculation
    calculateCompatibilityScore(donor, recipient, organType) {
        let score = 100;
        const adjustments = [];
        const criticalFailures = [];
       
        // 1. Blood type compatibility (30% weight) - Critical
        const bloodScore = this.calculateBloodCompatibility(donor.bloodType, recipient.bloodType);
        if (bloodScore === 0) {
            criticalFailures.push('Blood type incompatible');
        }
        score *= bloodScore;
        adjustments.push(`Blood type: ${(bloodScore * 100).toFixed(1)}%`);


        // 2. HLA matching (organ-specific weight)
        const hlaWeight = this.compatibilityData.organSpecificRequirements[organType].hlaImportance;
        const hlaScore = this.calculateHLAMatch(donor.hla, recipient.hla);
        if (hlaScore < 0.3) {
            criticalFailures.push('Poor HLA match');
        }
        score *= (1 - hlaWeight + hlaWeight * hlaScore);
        adjustments.push(`HLA match: ${(hlaScore * 100).toFixed(1)}% (weight: ${(hlaWeight * 100).toFixed(0)}%)`);


        // 3. Crossmatch simulation (25% weight)
        const crossmatchScore = this.calculateCrossmatchScore(donor, recipient);
        if (crossmatchScore === 0) {
            criticalFailures.push('Positive crossmatch');
        }
        score *= crossmatchScore;
        adjustments.push(`Crossmatch: ${(crossmatchScore * 100).toFixed(1)}%`);


        // 4. Size matching (10% weight)
        if (donor.weight && recipient.weight) {
            const sizeScore = this.calculateSizeMatch(donor.weight, recipient.weight, organType);
            if (sizeScore < 0.5) {
                criticalFailures.push('Size mismatch');
            }
            score *= (0.9 + 0.1 * sizeScore);
            adjustments.push(`Size match: ${(sizeScore * 100).toFixed(1)}%`);
        }


        // 5. Age compatibility (5% weight)
        if (donor.age && recipient.age) {
            const ageScore = this.calculateAgeCompatibility(donor.age, recipient.age, organType);
            score *= (0.95 + 0.05 * ageScore);
            adjustments.push(`Age compatibility: ${(ageScore * 100).toFixed(1)}%`);
        }


        // 6. CMV/EBV status (5% weight)
        if (donor.cmv && recipient.cmv && donor.ebv && recipient.ebv) {
            const cmvScore = this.calculateViralStatus(donor, recipient);
            score *= cmvScore;
            adjustments.push(`Viral status: ${(cmvScore * 100).toFixed(1)}%`);
        }


        // 7. Geographic proximity (5% weight)
        if (donor.location && recipient.location) {
            const distanceScore = this.calculateDistanceScore(donor.location, recipient.location);
            score *= distanceScore;
            adjustments.push(`Proximity: ${(distanceScore * 100).toFixed(1)}%`);
        }


        // 8. Time urgency bonus (5% max)
        const urgencyBonus = this.calculateUrgencyBonus(recipient.condition);
        score = Math.min(100, score * (1 + urgencyBonus));
        adjustments.push(`Urgency bonus: +${(urgencyBonus * 100).toFixed(1)}%`);


        // Final score calculation
        score = Math.max(0, Math.min(100, Math.round(score * 100) / 100));
       
        return {
            score: score,
            adjustments: adjustments,
            criticalFailures: criticalFailures,
            matchLevel: this.getMatchLevel(score),
            survivalEstimate: this.estimateSurvival(score, organType),
            recommendation: this.getRecommendation(score, criticalFailures),
            timestamp: new Date().toISOString()
        };
    }


    calculateBloodCompatibility(donorType, recipientType) {
        const compatibility = this.compatibilityData.bloodTypeCompatibility;
       
        if (compatibility[donorType] && compatibility[donorType].includes(recipientType)) {
            return 1.0; // Perfect match
        } else if (donorType === 'O-' && recipientType !== 'O-') {
            return 0.95; // Universal donor with minor adjustment
        } else if (donorType === 'O+' && ['A+', 'B+', 'AB+'].includes(recipientType)) {
            return 0.9; // Compatible with adjustment
        } else {
            return 0; // Incompatible
        }
    }


    calculateHLAMatch(donorHLA, recipientHLA) {
        if (!donorHLA || !recipientHLA) return 0.5;
       
        let totalWeight = 0;
        let weightedScore = 0;
       
        // Check each HLA locus with its weight
        Object.keys(this.compatibilityData.hlaMatchingWeights).forEach(locus => {
            const weight = this.compatibilityData.hlaMatchingWeights[locus].weight;
            totalWeight += weight;
           
            if (donorHLA[locus] && recipientHLA[locus]) {
                let matches = 0;
               
                // Check allele matches
                for (const donorAllele of donorHLA[locus]) {
                    for (const recipientAllele of recipientHLA[locus]) {
                        if (donorAllele === recipientAllele) {
                            matches++;
                            break;
                        }
                    }
                }
               
                const locusScore = matches / 2; // Two alleles per locus
                weightedScore += locusScore * weight;
            }
        });
       
        return totalWeight > 0 ? weightedScore / totalWeight : 0;
    }


    calculateCrossmatchScore(donor, recipient) {
        // Simulate crossmatch based on recipient's PRA and DSA
        if (recipient.dsa && recipient.dsa.length > 0) {
            // Check if any DSA matches donor HLA
            const donorHLASet = new Set();
            Object.values(donor.hla).flat().forEach(allele => {
                donorHLASet.add(allele.split(':')[0]); // Take broad type
            });
           
            for (const dsa of recipient.dsa) {
                if (donorHLASet.has(dsa.antigen)) {
                    return 0; // Positive crossmatch
                }
            }
        }
       
        // Adjust score based on PRA
        if (recipient.pra >= 80) {
            return 0.5; // High PRA
        } else if (recipient.pra >= 50) {
            return 0.7; // Moderate PRA
        } else if (recipient.pra >= 20) {
            return 0.9; // Low PRA
        }
       
        return 1.0; // Negative crossmatch
    }


    calculateSizeMatch(donorWeight, recipientWeight, organType) {
        const weightRatio = donorWeight / recipientWeight;
        const range = this.compatibilityData.organSpecificRequirements[organType].weightRange;
       
        if (weightRatio >= range[0] && weightRatio <= range[1]) {
            return 1.0;
        } else if (weightRatio >= range[0] * 0.9 && weightRatio <= range[1] * 1.1) {
            return 0.8;
        } else if (weightRatio >= range[0] * 0.8 && weightRatio <= range[1] * 1.2) {
            return 0.6;
        } else {
            return 0.3;
        }
    }


    calculateAgeCompatibility(donorAge, recipientAge, organType) {
        const ageDiff = Math.abs(donorAge - recipientAge);
        const maxDiff = 30; // Maximum acceptable age difference
       
        if (ageDiff <= 10) return 1.0;
        if (ageDiff <= 20) return 0.8;
        if (ageDiff <= 30) return 0.6;
        return 0.3;
    }


    calculateViralStatus(donor, recipient) {
        let score = 1.0;
       
        // CMV matching
        if (donor.cmv === 'Positive' && recipient.cmv === 'Negative') {
            score *= 0.9; // Risk of CMV transmission
        }
       
        // EBV matching
        if (donor.ebv === 'Positive' && recipient.ebv === 'Negative') {
            score *= 0.95; // Lower risk than CMV
        }
       
        return score;
    }


    calculateDistanceScore(donorLoc, recipientLoc) {
        if (!donorLoc || !recipientLoc) return 0.8;
       
        const distance = this.calculateDistance(
            donorLoc.lat, donorLoc.lng,
            recipientLoc.lat, recipientLoc.lng
        );
       
        // Score based on distance tiers
        if (distance <= 100) return 1.0;
        if (distance <= 250) return 0.95;
        if (distance <= 500) return 0.85;
        if (distance <= 1000) return 0.70;
        return 0.50;
    }


    calculateDistance(lat1, lon1, lat2, lon2) {
        const R = 6371; // Earth's radius in km
        const dLat = this.toRad(lat2 - lat1);
        const dLon = this.toRad(lon2 - lon1);
        const a =
            Math.sin(dLat/2) * Math.sin(dLat/2) +
            Math.cos(this.toRad(lat1)) * Math.cos(this.toRad(lat2)) *
            Math.sin(dLon/2) * Math.sin(dLon/2);
        const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
        return R * c;
    }


    toRad(degrees) {
        return degrees * (Math.PI / 180);
    }


    calculateUrgencyBonus(condition) {
        const levels = this.getEmergencyLevels();
        if (levels[condition]) {
            return (levels[condition].priorityScore / 100) * 0.05;
        }
        return 0;
    }


    getMatchLevel(score) {
        if (score >= 95) return 'Excellent';
        if (score >= 85) return 'Very Good';
        if (score >= 75) return 'Good';
        if (score >= 65) return 'Fair';
        if (score >= 50) return 'Marginal';
        return 'Poor';
    }


    getRecommendation(score, criticalFailures) {
        if (criticalFailures.length > 0) {
            return {
                status: 'Not Recommended',
                reason: criticalFailures.join(', '),
                action: 'Find alternative donor'
            };
        }
       
        if (score >= 85) {
            return {
                status: 'Strongly Recommended',
                reason: 'Excellent compatibility profile',
                action: 'Proceed with transplant'
            };
        } else if (score >= 70) {
            return {
                status: 'Recommended',
                reason: 'Good compatibility with acceptable risks',
                action: 'Consider for transplant'
            };
        } else if (score >= 50) {
            return {
                status: 'Conditionally Recommended',
                reason: 'Marginal compatibility, requires careful consideration',
                action: 'Review with transplant committee'
            };
        } else {
            return {
                status: 'Not Recommended',
                reason: 'Poor compatibility score',
                action: 'Find better match'
            };
        }
    }


    estimateSurvival(score, organType) {
        const rates = this.survivalRates[organType.toLowerCase()] || this.survivalRates.kidney;
       
        let matchCategory;
        if (score >= 90) matchCategory = organType === 'Kidney' ? '6/6 HLA Match' : 'Excellent Match';
        else if (score >= 80) matchCategory = organType === 'Kidney' ? '5/6 HLA Match' : 'Good Match';
        else if (score >= 70) matchCategory = organType === 'Kidney' ? '4/6 HLA Match' : 'Average Match';
        else if (score >= 60) matchCategory = organType === 'Kidney' ? '3/6 HLA Match' : 'Poor Match';
        else matchCategory = organType === 'Kidney' ? '2/6 HLA Match' : 'Poor Match';
       
        return rates[matchCategory] || { '1year': 85, '5year': 70, '10year': 55 };
    }


    // Find best matches for a recipient
    findBestMatches(recipient, donors, limit = 5) {
        const matches = donors.map(donor => {
            const compatibility = this.calculateCompatibilityScore(
                donor,
                recipient,
                recipient.organNeeded
            );
           
            const distance = this.calculateDistance(
                donor.location.lat, donor.location.lng,
                recipient.location.lat, recipient.location.lng
            );
           
            const transportTime = this.calculateTransportTime(distance, recipient.condition);
            const urgencyMultiplier = this.getEmergencyLevels()[recipient.condition].priorityScore / 100;
           
            // Calculate overall priority score
            const priorityScore = (
                compatibility.score * 0.6 +
                (100 - Math.min(distance, 500) / 5) * 0.2 +
                urgencyMultiplier * 20
            );
           
            return {
                donor,
                recipient,
                compatibility,
                distance: Math.round(distance),
                transportTime,
                priorityScore: Math.round(priorityScore),
                estimatedSurvival: compatibility.survivalEstimate,
                canProceed: compatibility.criticalFailures.length === 0,
                matchDate: new Date().toISOString()
            };
        });
       
        // Filter out incompatible matches
        const compatibleMatches = matches.filter(match => match.canProceed);
       
        // Sort by priority score
        compatibleMatches.sort((a, b) => b.priorityScore - a.priorityScore);
       
        return compatibleMatches.slice(0, limit);
    }


    calculateTransportTime(distance, condition) {
        const baseSpeed = 80; // km/h
        const conditionMultiplier = {
            'Status 1A': 1.5,
            'Status 1B': 1.2,
            'Status 2': 1.0,
            'Status 3': 0.8
        }[condition] || 1.0;
       
        const time = (distance / baseSpeed) * conditionMultiplier;
        return Math.ceil(time); // hours
    }


    // Emergency matching algorithm
    emergencyMatch(recipient, availableDonors) {
        const matches = this.findBestMatches(recipient, availableDonors, 3);
       
        if (matches.length === 0) {
            return null;
        }
       
        const bestMatch = matches[0];
       
        // Add emergency metadata
        bestMatch.emergency = {
            level: recipient.condition,
            timeCritical: this.getEmergencyLevels()[recipient.condition].maxWaitTime,
            notificationSent: new Date().toISOString(),
            requiresImmediateAction: true,
            escalationLevel: 'Hospital Director'
        };
       
        return bestMatch;
    }


    // Generate testing timeline
    generateTestingTimeline(protocol = 'standard') {
        const now = new Date();
        const protocols = this.testingStandards.testingProtocols[protocol];
       
        const timeline = [
            {
                step: 'Blood & Tissue Typing',
                duration: '30 minutes',
                status: 'completed',
                progress: 100,
                critical: true,
                timestamp: new Date(now.getTime() - 4 * 60 * 60 * 1000),
                technician: 'Lab Tech A',
                equipment: 'Blood typing station'
            },
            {
                step: 'Infectious Disease Screen',
                duration: '3 hours',
                status: 'completed',
                progress: 100,
                critical: true,
                timestamp: new Date(now.getTime() - 2 * 60 * 60 * 1000),
                technician: 'Lab Tech B',
                equipment: 'PCR machine'
            },
            {
                step: 'HLA Typing',
                duration: '5 hours',
                status: 'in-progress',
                progress: 75,
                critical: true,
                timestamp: new Date(now.getTime() - 1 * 60 * 60 * 1000),
                technician: 'Molecular Lab',
                equipment: 'Sequence analyzer'
            },
            {
                step: 'Crossmatch Testing',
                duration: '4 hours',
                status: 'pending',
                progress: 0,
                critical: true,
                timestamp: null,
                technician: 'Immunology Lab',
                equipment: 'Flow cytometer'
            },
            {
                step: 'Organ-Specific Tests',
                duration: '2 hours',
                status: 'pending',
                progress: 0,
                critical: false,
                timestamp: null,
                technician: 'Specialty Lab',
                equipment: 'Varies by organ'
            },
            {
                step: 'Final Review & Validation',
                duration: '1 hour',
                status: 'pending',
                progress: 0,
                critical: true,
                timestamp: null,
                technician: 'Medical Director',
                equipment: 'Review system'
            }
        ];
       
        return {
            timeline,
            protocol,
            estimatedCompletion: new Date(now.getTime() + protocols.totalTime * 60 * 60 * 1000),
            parallelTests: protocols.parallelTests,
            priority: protocols.priority
        };
    }


    // Update match status
    updateMatchStatus(matchId, status, notes = '') {
        const match = this.currentMatches.find(m => m.id === matchId);
        if (match) {
            match.status = status;
            match.statusNotes = notes;
            match.statusUpdated = new Date().toISOString();
           
            // Log status change
            if (!match.statusHistory) {
                match.statusHistory = [];
            }
            match.statusHistory.push({
                status,
                notes,
                timestamp: new Date().toISOString(),
                updatedBy: 'System'
            });
           
            return match;
        }
        return null;
    }


    // Get statistics for dashboard
    getDashboardStatistics() {
        const totalDonors = this.sampleDonors.length;
        const totalRecipients = this.sampleRecipients.length;
        const availableDonors = this.sampleDonors.filter(d => d.status === 'Available').length;
        const urgentRecipients = this.sampleRecipients.filter(r => r.condition === 'Status 1A').length;
       
        // Calculate average match scores
        const matchScores = this.currentMatches.map(m => m.compatibility.score);
        const avgMatchScore = matchScores.length > 0
            ? Math.round(matchScores.reduce((a, b) => a + b, 0) / matchScores.length)
            : 0;
       
        // Calculate organ distribution
        const organDistribution = {};
        this.sampleDonors.forEach(donor => {
            organDistribution[donor.organ] = (organDistribution[donor.organ] || 0) + 1;
        });
       
        return {
            totals: {
                donors: totalDonors,
                recipients: totalRecipients,
                availableDonors,
                urgentRecipients,
                activeMatches: this.currentMatches.length
            },
            averages: {
                matchScore: avgMatchScore,
                waitTime: Math.round(this.sampleRecipients.reduce((a, b) => a + b.waitTime, 0) / totalRecipients),
                distance: 185, // Average km
                testingTime: 18 // Average hours
            },
            distribution: organDistribution,
            successRate: 92.3,
            lastUpdated: new Date().toISOString()
        };
    }


    // Export data for reporting
    exportCompatibilityReport(match) {
        return {
            reportId: `REPORT-${Date.now()}`,
            generated: new Date().toISOString(),
            matchDetails: {
                donor: {
                    id: match.donor.id,
                    bloodType: match.donor.bloodType,
                    age: match.donor.age,
                    organ: match.donor.organ
                },
                recipient: {
                    id: match.recipient.id,
                    bloodType: match.recipient.bloodType,
                    condition: match.recipient.condition,
                    organNeeded: match.recipient.organNeeded
                }
            },
            compatibility: match.compatibility,
            logistics: {
                distance: match.distance,
                transportTime: match.transportTime,
                estimatedCost: this.calculateTransportCost(match.distance),
                suggestedRoute: this.generateTransportRoute(match.donor.location, match.recipient.location)
            },
            recommendations: match.compatibility.recommendation,
            nextSteps: this.getNextSteps(match),
            disclaimer: 'This report is for informational purposes only. All medical decisions must be made by qualified healthcare professionals.'
        };
    }


    calculateTransportCost(distance) {
        const baseCost = 5000; // Base cost for organ transport
        const perKm = 15; // Cost per km
        return baseCost + (distance * perKm);
    }


    generateTransportRoute(from, to) {
        return {
            start: from.city,
            end: to.city,
            estimatedDistance: Math.round(this.calculateDistance(from.lat, from.lng, to.lat, to.lng)),
            suggestedMode: 'Air ambulance',
            estimatedTime: Math.round(this.calculateDistance(from.lat, from.lng, to.lat, to.lng) / 300 * 60), // minutes at 300 km/h
            requiredPersonnel: ['Pilot', 'Medical escort', 'Transplant coordinator']
        };
    }


    getNextSteps(match) {
        return [
            'Confirm donor availability',
            'Schedule crossmatch test',
            'Arrange organ transport',
            'Prepare recipient for surgery',
            'Notify transplant team',
            'Begin immunosuppression protocol'
        ];
    }
}


// Initialize and export for global use
let medicalDataInstance = null;


function getMedicalData() {
    if (!medicalDataInstance) {
        medicalDataInstance = new MedicalData();
       
        // Generate initial matches
        const recipient = medicalDataInstance.sampleRecipients[0];
        medicalDataInstance.currentMatches = medicalDataInstance.findBestMatches(
            recipient,
            medicalDataInstance.sampleDonors,
            4
        );
    }
    return medicalDataInstance;
}


// Export for use in other modules
window.MedicalData = MedicalData;
window.getMedicalData = getMedicalData;


// Initialize on DOM content loaded
document.addEventListener('DOMContentLoaded', () => {
    const data = getMedicalData();
    console.log('Medical Data System Initialized:', {
        donors: data.sampleDonors.length,
        recipients: data.sampleRecipients.length,
        matches: data.currentMatches.length
    });
   
    // Dispatch event for other components
    window.dispatchEvent(new CustomEvent('medicalDataReady', {
        detail: { data }
    }));
});
