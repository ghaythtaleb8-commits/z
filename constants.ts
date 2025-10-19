// FIX: Update type import to use the renamed AppSettings type.
import type { Patient, VitalSign, AppSettings, Task } from './types';
import { addDays, formatISO } from 'date-fns';

// Mock Patients Data
// بيانات وهمية للمرضى
export const MOCK_PATIENTS: Patient[] = [
  { id: 'p1', name: 'John Doe', age: 45, gender: 'Male', medicalHistory: 'Hypertension', profilePicture: null, phoneNumber: '555-0101', hospitalName: 'General Hospital', organNeeded: 'Heart', alertStatus: 'Critical', bloodType: 'A', bloodRh: '+' },
  { id: 'p2', name: 'Jane Smith', age: 34, gender: 'Female', medicalHistory: 'Asthma', profilePicture: null, phoneNumber: '555-0102', hospitalName: 'City Clinic', organNeeded: 'None', alertStatus: 'Stable', bloodType: 'O', bloodRh: '-' },
  { id: 'p3', name: 'Ahmad Ali', age: 62, gender: 'Male', medicalHistory: 'Diabetes Type 2', profilePicture: null, phoneNumber: '555-0103', hospitalName: 'General Hospital', organNeeded: 'Kidney', alertStatus: 'Severe but Stable', bloodType: 'B', bloodRh: '+' },
  { id: 'p4', name: 'Fatima Zahra', age: 28, gender: 'Female', medicalHistory: 'None', profilePicture: null, phoneNumber: '555-0104', hospitalName: 'Wellness Center', organNeeded: 'None', alertStatus: 'Moderate', bloodType: 'AB', bloodRh: '-' },
  { id: 'p5', name: 'Liam Johnson', age: 58, gender: 'Male', medicalHistory: 'Coronary Artery Disease', profilePicture: null, phoneNumber: '555-0105', hospitalName: 'City Clinic', organNeeded: 'None', alertStatus: 'Severe but Stable', bloodType: 'A', bloodRh: '-' },
  { id: 'p6', name: 'Olivia Garcia', age: 42, gender: 'Female', medicalHistory: 'Lupus', profilePicture: null, phoneNumber: '555-0106', hospitalName: 'Wellness Center', organNeeded: 'None', alertStatus: 'Moderate', bloodType: 'O', bloodRh: '+' },
  { id: 'p7', name: 'Noah Martinez', age: 71, gender: 'Male', medicalHistory: 'COPD', profilePicture: null, phoneNumber: '555-0107', hospitalName: 'General Hospital', organNeeded: 'Lung', alertStatus: 'Very Severe', bloodType: 'B', bloodRh: '-' },
  { id: 'p8', name: 'Emma Rodriguez', age: 31, gender: 'Female', medicalHistory: 'Multiple Sclerosis', profilePicture: null, phoneNumber: '555-0108', hospitalName: 'City Clinic', organNeeded: 'None', alertStatus: 'Stable', bloodType: 'AB', bloodRh: '+' },
  { id: 'p9', name: 'Omar Hassan', age: 65, gender: 'Male', medicalHistory: 'Chronic Kidney Disease', profilePicture: null, phoneNumber: '555-0109', hospitalName: 'General Hospital', organNeeded: 'Kidney', alertStatus: 'Severe but Stable', bloodType: 'O', bloodRh: '-' },
  { id: 'p10', name: 'Sophia Nguyen', age: 29, gender: 'Female', medicalHistory: 'Crohn\'s Disease', profilePicture: null, phoneNumber: '555-0110', hospitalName: 'Wellness Center', organNeeded: 'None', alertStatus: 'Moderate', bloodType: 'A', bloodRh: '+' },
  { id: 'p11', name: 'James Wilson', age: 50, gender: 'Male', medicalHistory: 'Liver Cirrhosis', profilePicture: null, phoneNumber: '555-0111', hospitalName: 'Specialty Medical Center', organNeeded: 'Liver', alertStatus: 'Critical', bloodType: 'B', bloodRh: '+' },
  { id: 'p12', name: 'Isabella Brown', age: 38, gender: 'Female', medicalHistory: 'Rheumatoid Arthritis', profilePicture: null, phoneNumber: '555-0112', hospitalName: 'City Clinic', organNeeded: 'None', alertStatus: 'Stable', bloodType: 'O', bloodRh: '+' },
  { id: 'p13', name: 'Youssef Ahmed', age: 75, gender: 'Male', medicalHistory: 'Heart Failure', profilePicture: null, phoneNumber: '555-0113', hospitalName: 'General Hospital', organNeeded: 'Heart', alertStatus: 'Critical', bloodType: 'A', bloodRh: '-' },
  { id: 'p14', name: 'Mia Lee', age: 48, gender: 'Female', medicalHistory: 'Breast Cancer (Remission)', profilePicture: null, phoneNumber: '555-0114', hospitalName: 'Wellness Center', organNeeded: 'None', alertStatus: 'Stable', bloodType: 'AB', bloodRh: '-' },
  { id: 'p15', name: 'Benjamin Davis', age: 60, gender: 'Male', medicalHistory: 'Parkinson\'s Disease', profilePicture: null, phoneNumber: '555-0115', hospitalName: 'Specialty Medical Center', organNeeded: 'None', alertStatus: 'Moderate', bloodType: 'B', bloodRh: '-' },
  { id: 'p16', name: 'Charlotte Chen', age: 33, gender: 'Female', medicalHistory: 'Polycystic Kidney Disease', profilePicture: null, phoneNumber: '555-0116', hospitalName: 'General Hospital', organNeeded: 'Kidney', alertStatus: 'Severe but Stable', bloodType: 'O', bloodRh: '+' },
  { id: 'p17', name: 'Daniel Kim', age: 55, gender: 'Male', medicalHistory: 'Hepatitis C', profilePicture: null, phoneNumber: '555-0117', hospitalName: 'City Clinic', organNeeded: 'Liver', alertStatus: 'Severe but Stable', bloodType: 'A', bloodRh: '+' },
  { id: 'p18', name: 'Ava Taylor', age: 25, gender: 'Female', medicalHistory: 'Type 1 Diabetes', profilePicture: null, phoneNumber: '555-0118', hospitalName: 'Wellness Center', organNeeded: 'None', alertStatus: 'Moderate', bloodType: 'O', bloodRh: '-' },
  { id: 'p19', name: 'Mohammed Khan', age: 68, gender: 'Male', medicalHistory: 'Atrial Fibrillation', profilePicture: null, phoneNumber: '555-0119', hospitalName: 'General Hospital', organNeeded: 'None', alertStatus: 'Severe but Stable', bloodType: 'B', bloodRh: '+' },
  { id: 'p20', name: 'Harper Walker', age: 40, gender: 'Female', medicalHistory: 'Anemia', profilePicture: null, phoneNumber: '555-0120', hospitalName: 'City Clinic', organNeeded: 'None', alertStatus: 'Stable', bloodType: 'A', bloodRh: '-' },
  { id: 'p21', name: 'Ethan Hall', age: 78, gender: 'Male', medicalHistory: 'Alzheimer\'s Disease', profilePicture: null, phoneNumber: '555-0121', hospitalName: 'Specialty Medical Center', organNeeded: 'None', alertStatus: 'Very Severe', bloodType: 'AB', bloodRh: '+' },
  { id: 'p22', name: 'Layla Ibrahim', age: 51, gender: 'Female', medicalHistory: 'Fibromyalgia', profilePicture: null, phoneNumber: '555-0122', hospitalName: 'Wellness Center', organNeeded: 'None', alertStatus: 'Moderate', bloodType: 'O', bloodRh: '+' },
  { id: 'p23', name: 'Alexander Scott', age: 47, gender: 'Male', medicalHistory: 'Lung Fibrosis', profilePicture: null, phoneNumber: '555-0123', hospitalName: 'General Hospital', organNeeded: 'Lung', alertStatus: 'Critical', bloodType: 'A', bloodRh: '+' },
  { id: 'p24', name: 'Grace Green', age: 63, gender: 'Female', medicalHistory: 'Osteoporosis', profilePicture: null, phoneNumber: '555-0124', hospitalName: 'City Clinic', organNeeded: 'None', alertStatus: 'Stable', bloodType: 'B', bloodRh: '-' },
  // Adding p25 and p26 to make the ECG generation logic work for p27 and p28
  { id: 'p25', name: 'Zainab Omar', age: 39, gender: 'Female', medicalHistory: 'Hypertension', profilePicture: null, phoneNumber: '555-0125', hospitalName: 'Wellness Center', organNeeded: 'None', alertStatus: 'Moderate', bloodType: 'A', bloodRh: '-' },
  { id: 'p26', name: 'Ali bin Khalid', age: 67, gender: 'Male', medicalHistory: 'Prostate Cancer (Remission)', profilePicture: null, phoneNumber: '555-0126', hospitalName: 'Specialty Medical Center', organNeeded: 'None', alertStatus: 'Stable', bloodType: 'B', bloodRh: '+' },
  // New patients requested by user
  { id: 'p27', name: 'Karim Ahmed', age: 41, gender: 'Male', medicalHistory: 'Supraventricular Tachycardia', profilePicture: null, phoneNumber: '555-0127', hospitalName: 'City Clinic', organNeeded: 'None', alertStatus: 'Severe but Stable', bloodType: 'O', bloodRh: '+' }, // Tachycardia ECG
  { id: 'p28', name: 'Lina Said', age: 26, gender: 'Female', medicalHistory: 'Athletic Heart Syndrome', profilePicture: null, phoneNumber: '555-0128', hospitalName: 'Wellness Center', organNeeded: 'None', alertStatus: 'Stable', bloodType: 'A', bloodRh: '-' }, // Bradycardia ECG
];

// Mock Vital Signs Data
// This data is structured to tell a story for each patient, reflecting the kinds of trends,
// variations, and anomalies that a biomedical monitoring platform would track, as inspired by the user-provided image.
export const MOCK_VITALS: VitalSign[] = [
  // Patient 1: John Doe (Critical, Hypertension) - Shows a worsening condition leading to a critical event.
  ...Array.from({ length: 10 }).map((_, i) => {
    const day = addDays(new Date(), -10 + i);
    let heartRate = 95 + i * 2 + Math.round(Math.random() * 5);
    let systolic = 145 + i * 2 + Math.round(Math.random() * 5);
    let diastolic = 95 + i + Math.round(Math.random() * 3);
    let spo2 = 95 - Math.floor(i / 3) - Math.round(Math.random());
    
    if (i > 6) { // Simulating a response to treatment before a final crisis
        heartRate -= 10;
        systolic -= 15;
        diastolic -= 10;
        spo2 = 95;
    }

    return {
      id: `p1-v${i}`,
      patientId: 'p1',
      date: formatISO(day),
      heartRate,
      bloodPressure: { systolic, diastolic },
      temperature: 36.8 + Math.random() * 0.5,
      spo2,
    };
  }),
  { // Critical event for John Doe on the most recent day
    id: 'p1-vcritical',
    patientId: 'p1',
    date: formatISO(new Date()),
    heartRate: 125,
    bloodPressure: { systolic: 180, diastolic: 100 },
    temperature: 37.1,
    spo2: 91,
  },

  // Patient 2: Jane Smith (Stable, Asthma) - Mostly stable with slight, realistic variations.
  ...Array.from({ length: 10 }).map((_, i) => ({
    id: `p2-v${i}`,
    patientId: 'p2',
    date: formatISO(addDays(new Date(), -10 + i)),
    heartRate: 70 + Math.round(Math.random() * 10 - 5),
    bloodPressure: {
      systolic: 115 + Math.round(Math.random() * 10 - 5),
      diastolic: 75 + Math.round(Math.random() * 6 - 3),
    },
    temperature: 36.7 + Math.random() * 0.3,
    spo2: (i === 5) ? 94 : 97 + Math.round(Math.random() * 2), // Simulates a slight dip due to asthma
  })),

  // Patient 3: Ahmad Ali (Severe but Stable, Diabetes) - Consistently borderline high vitals.
  ...Array.from({ length: 10 }).map((_, i) => ({
    id: `p3-v${i}`,
    patientId: 'p3',
    date: formatISO(addDays(new Date(), -10 + i)),
    heartRate: 85 + Math.round(Math.random() * 6 - 3),
    bloodPressure: {
      systolic: 138 + Math.round(Math.random() * 8 - 4),
      diastolic: 88 + Math.round(Math.random() * 4 - 2),
    },
    temperature: 36.6 + Math.random() * 0.2,
    spo2: 96 + Math.round(Math.random()),
  })),
  
  // Patient 4: Fatima Zahra (Moderate) - Mostly healthy, with a temporary anomaly.
  ...Array.from({ length: 10 }).map((_, i) => {
    // Anomaly on day 7
    const isAnomalyDay = i === 7;
    return {
      id: `p4-v${i}`,
      patientId: 'p4',
      date: formatISO(addDays(new Date(), -10 + i)),
      heartRate: isAnomalyDay ? 105 : 65 + Math.round(Math.random() * 6 - 3),
      bloodPressure: {
        systolic: isAnomalyDay ? 139 : 112 + Math.round(Math.random() * 8 - 4),
        diastolic: isAnomalyDay ? 91 : 72 + Math.round(Math.random() * 6 - 3),
      },
      temperature: 36.8 + Math.random() * 0.2,
      spo2: 99,
    };
  }),
  
  // Vitals for new patients (p5-p26)
  ...Array.from({ length: 22 }).flatMap((_, patientIndex) => {
    const patientId = `p${patientIndex + 5}`;
    // Find the patient to determine their general condition from their alert status
    const patient = MOCK_PATIENTS.find(p => p.id === patientId);
    if (!patient) return [];

    // Set base vital signs based on alert status
    let baseHr = 75, hrVar = 10;
    let baseSys = 120, sysVar = 10;
    let baseDia = 80, diaVar = 5;
    let baseSpo2 = 98, spo2Var = 1;
    let spo2DipChance = 0.1;

    switch (patient.alertStatus) {
        case 'Critical':
            baseHr = 110; hrVar = 15; baseSys = 160; sysVar = 20; baseSpo2 = 92; spo2Var = 3;
            break;
        case 'Very Severe':
            baseHr = 100; hrVar = 10; baseSys = 150; sysVar = 15; baseSpo2 = 93; spo2Var = 2;
            break;
        case 'Severe but Stable':
            baseHr = 90; hrVar = 8; baseSys = 140; sysVar = 10; baseSpo2 = 95; spo2Var = 1;
            break;
        case 'Moderate':
            baseHr = 85; hrVar = 8; baseSys = 130; sysVar = 8; spo2DipChance = 0.2;
            break;
    }
    
    // Generate 10 days of vital data for the patient
    return Array.from({ length: 10 }).map((_, i) => ({
      id: `${patientId}-v${i}`,
      patientId: patientId,
      date: formatISO(addDays(new Date(), -10 + i)),
      heartRate: baseHr + Math.round(Math.random() * hrVar - hrVar/2),
      bloodPressure: {
        systolic: baseSys + Math.round(Math.random() * sysVar - sysVar/2),
        diastolic: baseDia + Math.round(Math.random() * diaVar - diaVar/2),
      },
      temperature: 36.6 + Math.random() * 0.5,
      spo2: (Math.random() < spo2DipChance) ? (baseSpo2 - 3) : baseSpo2 + Math.round(Math.random() * spo2Var),
    }));
  }),

  // Patient 27: Karim Ahmed (Tachycardia) - High heart rate
  ...Array.from({ length: 10 }).map((_, i) => ({
    id: `p27-v${i}`,
    patientId: 'p27',
    date: formatISO(addDays(new Date(), -10 + i)),
    heartRate: 110 + Math.round(Math.random() * 10 - 5), // Tachycardia
    bloodPressure: {
      systolic: 130 + Math.round(Math.random() * 10 - 5),
      diastolic: 85 + Math.round(Math.random() * 5 - 2),
    },
    temperature: 36.8 + Math.random() * 0.3,
    spo2: 97 + Math.round(Math.random() * 2),
  })),

  // Patient 28: Lina Said (Bradycardia) - Slow heart rate
  ...Array.from({ length: 10 }).map((_, i) => ({
    id: `p28-v${i}`,
    patientId: 'p28',
    date: formatISO(addDays(new Date(), -10 + i)),
    heartRate: 52 + Math.round(Math.random() * 6 - 3), // Bradycardia
    bloodPressure: {
      systolic: 105 + Math.round(Math.random() * 8 - 4),
      diastolic: 65 + Math.round(Math.random() * 6 - 3),
    },
    temperature: 36.6 + Math.random() * 0.2,
    spo2: 99,
  })),
];


// Mock Tasks Data
// بيانات وهمية للمهام
export const MOCK_TASKS: Task[] = [
  { id: 't1', title: 'مراجعة العلامات الحيوية للمريض p1', description: 'مراجعة أحدث العلامات الحيوية الحرجة لجون دو والتوصية بالإجراءات اللازمة.', dueDate: formatISO(addDays(new Date(), 2)), priority: 'High', status: 'To Do' },
  { id: 't2', title: 'إعداد تقرير التحليلات الأسبوعي', description: 'إنشاء وتحليل تقرير بيانات المرضى الأسبوعي لاجتماع الإدارة.', dueDate: formatISO(addDays(new Date(), 4)), priority: 'Medium', status: 'In Progress' },
  { id: 't3', title: 'طلب مستشعرات SpO2 جديدة', description: 'المخزون منخفض. يجب طلب 20 مقياس تأكسج نبضي جديد على الأقل.', dueDate: formatISO(addDays(new Date(), 7)), priority: 'Low', status: 'To Do' },
  { id: 't4', title: 'متابعة مع جين سميث', description: 'التواصل مع جين سميث بخصوص خطة إدارة الربو الخاصة بها.', dueDate: formatISO(addDays(new Date(), -1)), priority: 'Medium', status: 'Done' },
];


// Default Application Settings
// الإعدادات الافتراضية للتطبيق
// FIX: Use the renamed AppSettings type for the default settings object.
export const DEFAULT_SETTINGS: AppSettings = {
  language: 'ar',
  theme: 'light',
  font: {
    size: 16,
    weight: 400,
  },
  alertThresholds: {
    heartRate: { min: 60, max: 100 },
    spo2: { min: 94, max: 100 },
    bloodPressure: {
      systolic: { min: 90, max: 140 },
      diastolic: { min: 60, max: 90 },
    },
  },
  hospitalLogo: null,
  hospitalName: 'General Hospital',
};

// --- Plotting Page Data ---

// Helper for deterministic randomness based on a string seed (like patientId)
const seededRandom = (seed: string) => {
    let h = 1779033703, i = 0, l = seed.length;
    for (; i < l; i++) h = Math.imul(h ^ seed.charCodeAt(i), 3432918353);
    h = h << 13 | h >>> 19;
    return () => {
        h = Math.imul(h ^ h >>> 16, 2246822507);
        h = Math.imul(h ^ h >>> 13, 3266489909);
        return ((h ^= h >>> 16) >>> 0) / 4294967296;
    };
};

// Enum to define different cardiac conditions for ECG simulation
export enum EcgCondition {
    NormalSinus,
    Tachycardia,
    Bradycardia,
    AtrialFibrillation,
    MyocardialInfarction,
    STDepression,
}

// Function to generate a realistic P-QRS-T ECG waveform with different patient conditions.
const generateEcgData = (patientId: string): { time: number; voltage: number }[] => {
    const random = seededRandom(patientId);
    const data: { time: number; voltage: number }[] = [];
    const totalTime = 4.0; // Generate 4 seconds of data for a clear view

    // Determine patient condition deterministically based on patient ID
    const patientNumber = parseInt(patientId.replace('p', ''), 10);
    let condition: EcgCondition;
    
    // Assign specific conditions to specific patients for demonstration
    if (patientId === 'p1') { // Assign ST Depression to John Doe
        condition = EcgCondition.STDepression;
    } else if (patientId === 'p23') { // Keep AFib for this patient
        condition = EcgCondition.AtrialFibrillation;
    } else { // Cycle through all 6 conditions for others
        condition = isNaN(patientNumber) ? EcgCondition.NormalSinus : (patientNumber - 1) % 6;
    }

    let baseHeartRate: number;
    let isIrregular = false;
    let hasSTElevation = false;
    let hasPWave = true;
    let hasSTDepression = false;

    // Set parameters based on the assigned cardiac condition
    switch (condition) {
        case EcgCondition.Tachycardia:
            baseHeartRate = 115; // Fast heart rate
            break;
        case EcgCondition.Bradycardia:
            baseHeartRate = 50; // Slow heart rate
            break;
        case EcgCondition.AtrialFibrillation:
            baseHeartRate = 125; // Typically fast and irregular
            isIrregular = true;
            hasPWave = false; // P waves are absent in AFib
            break;
        case EcgCondition.MyocardialInfarction:
            baseHeartRate = 75; // Heart rate can be normal during MI
            hasSTElevation = true; // Key feature is ST elevation
            break;
        case EcgCondition.STDepression:
            baseHeartRate = 80;
            hasSTDepression = true;
            break;
        case EcgCondition.NormalSinus:
        default:
            baseHeartRate = 75; // Normal resting heart rate
            break;
    }

    let currentTime = 0.0;
    while (currentTime < totalTime) {
        // Introduce slight beat-to-beat variability
        const heartRate = baseHeartRate + (random() - 0.5) * 10;
        
        // For AFib, introduce significant irregularity
        const cycleDuration = isIrregular
            ? (60 / (heartRate + (random() - 0.5) * 50)) 
            : (60 / heartRate);

        // Generate points for one cardiac cycle at a 250Hz sampling rate
        for (let t = 0; t < cycleDuration; t += 0.004) {
            if (currentTime + t >= totalTime) break;

            // P wave: Absent in AFib
            const pWave = (t_cycle: number) => hasPWave
                ? 0.12 * Math.exp(-Math.pow((t_cycle - cycleDuration * 0.18) / (cycleDuration * 0.06), 2))
                : 0;

            // QRS complex
            const qrsComplex = (t_cycle: number) =>
                1.0 * Math.exp(-Math.pow((t_cycle - cycleDuration * 0.3) / (cycleDuration * 0.04), 2)) -
                0.15 * Math.exp(-Math.pow((t_cycle - cycleDuration * 0.27) / (cycleDuration * 0.025), 2)) -
                0.25 * Math.exp(-Math.pow((t_cycle - cycleDuration * 0.33) / (cycleDuration * 0.03), 2));

            // T wave
            const tWave = (t_cycle: number) => 0.28 * Math.exp(-Math.pow((t_cycle - cycleDuration * 0.5) / (cycleDuration * 0.1), 2));
            
            // U wave (subtle, often not visible)
            const uWave = (t_cycle: number) => 0.04 * Math.exp(-Math.pow((t_cycle - cycleDuration * 0.65) / (cycleDuration * 0.05), 2));

            // ST segment elevation for simulating myocardial infarction
            const stElevation = (t_cycle: number) => hasSTElevation && (t_cycle > cycleDuration * 0.35 && t_cycle < cycleDuration * 0.48)
                ? 0.15 + 0.1 * Math.exp(-Math.pow((t_cycle - cycleDuration * 0.35) / (cycleDuration * 0.1), 2))
                : 0;
            
            // ST segment depression - made more pronounced for better visibility
            const stDepression = (t_cycle: number) => hasSTDepression && (t_cycle > cycleDuration * 0.34 && t_cycle < cycleDuration * 0.50)
                ? -0.20 // A more significant downward shift
                : 0;

            // Chaotic fibrillatory waves for AFib instead of a P wave
            const fibrillatoryWaves = !hasPWave
                ? (random() - 0.5) * 0.05
                : 0;

            let voltage = pWave(t) + qrsComplex(t) + tWave(t) + uWave(t) + stElevation(t) + stDepression(t) + fibrillatoryWaves;
            
            // Add baseline noise for realism
            voltage += (random() - 0.5) * 0.025;

            data.push({ time: parseFloat((currentTime + t).toFixed(3)), voltage: parseFloat(voltage.toFixed(3)) });
        }
        currentTime += cycleDuration;
    }

    return data;
};


// Factory function to generate data based on the selected plot key.
export const generatePlotData = (plotKey: string, patientId: string): any[] => {
    const random = seededRandom(patientId + plotKey);
    switch (plotKey) {
        case 'ecg':
            return generateEcgData(patientId);
        
        // Placeholder data for other plot types to ensure the app is functional.
        case 'filtered_raw':
            return Array.from({ length: 200 }, (_, i) => ({
                time: i * 0.01,
                raw: (Math.sin(i * 0.2) * 2) + (random() - 0.5) * 1.5,
                filtered: Math.sin(i * 0.2) * 2,
            }));
        case 'snr_ber':
            return Array.from({ length: 20 }, (_, i) => ({
                snr: i,
                ber: Math.pow(10, -i / 3) * (0.5 + random() * 0.5),
            }));
        case 'throughput':
             return Array.from({ length: 50 }, (_, i) => ({
                time: i,
                throughput: 800 + (random() * 200) - (Math.sin(i / 5) * 100),
            }));
        case 'packet_loss':
             return Array.from({ length: 50 }, (_, i) => ({
                time: i,
                loss: Math.max(0, (random() * 5) - 2 + (Math.sin(i / 6) * 1.5)),
            }));
        case 'heart_rate_trends':
             return Array.from({ length: 60 }, (_, i) => ({
                time: i,
                hr: 75 + (random() * 10 - 5) + Math.sin(i / 10) * 5,
            }));
        case 'oxygen_level':
             return Array.from({ length: 60 }, (_, i) => ({
                time: i,
                spo2: 97 + (random() * 2 - 1) - (i % 20 === 0 ? random() * 3 : 0),
            }));
        case 'anomaly_detection': {
            const data = Array.from({ length: 150 }, (_, i) => ({
                index: i,
                value: 50 + Math.sin(i / 10) * 20 + (random() * 10 - 5),
                anomaly: 0
            }));
            // Sprinkle in some anomalies
            data[30].value += 30; data[30].anomaly = 1;
            data[95].value -= 25; data[95].anomaly = 1;
            return data;
        }
        case 'accuracy_epoch':
             return Array.from({ length: 30 }, (_, i) => ({
                epoch: i + 1,
                accuracy: 70 + (i * 0.8) + (random() * 2),
                validation_accuracy: 68 + (i * 0.7) + (random() * 3),
            }));
        case 'roc_curve': {
            let fpr = 0;
            const data = [{ fpr: 0, tpr: 0 }];
            while (fpr < 1) {
                fpr += random() * 0.1;
                const lastTpr = data[data.length - 1].tpr;
                const tpr = Math.min(1, lastTpr + (random() * (1 - lastTpr) * 0.5));
                data.push({ fpr: Math.min(1, fpr), tpr });
            }
            data.push({ fpr: 1, tpr: 1 });
            return data;
        }
        default:
            return [];
    }
};

export const PLOT_DEFINITIONS = {
  biomedical: {
    stage: 'biomedical_signal_acquisition',
    plots: {
      ecg: { name: 'plot_name_ecg', description: 'plot_desc_ecg', yAxisLabel: 'plot_yaxis_ecg', xAxisLabel: 'plot_xaxis_ecg', xKey: 'time', yKeys: [{ key: 'voltage', name: 'Voltage', stroke: '#000000' }] },
      filtered_raw: { name: 'plot_name_filtered_raw', description: 'plot_desc_filtered_raw', yAxisLabel: 'plot_yaxis_filtered_raw', xAxisLabel: 'plot_xaxis_filtered_raw', xKey: 'time', yKeys: [{ key: 'raw', name: 'raw_signal', stroke: '#E57373' }, { key: 'filtered', name: 'filtered_signal', stroke: '#6E5DCF' }] },
    },
  },
  iot: {
    stage: 'iot_communication_layer',
    plots: {
      snr_ber: { name: 'plot_name_snr_ber', description: 'plot_desc_snr_ber', yAxisLabel: 'plot_yaxis_snr_ber', xAxisLabel: 'plot_xaxis_snr_ber', xKey: 'snr', yKeys: [{ key: 'ber', name: 'BER', stroke: '#81C784' }] },
      throughput: { name: 'plot_name_throughput', description: 'plot_desc_throughput', yAxisLabel: 'plot_yaxis_throughput', xAxisLabel: 'plot_xaxis_throughput', xKey: 'time', yKeys: [{ key: 'throughput', name: 'Throughput', stroke: '#64B5F6' }] },
      packet_loss: { name: 'plot_name_packet_loss', description: 'plot_desc_packet_loss', yAxisLabel: 'plot_yaxis_packet_loss', xAxisLabel: 'plot_xaxis_packet_loss', xKey: 'time', yKeys: [{ key: 'loss', name: 'Packet Loss', stroke: '#FFB74D' }] },
    },
  },
  cloud: {
    stage: 'cloud_data_analytics',
    plots: {
      heart_rate_trends: { name: 'plot_name_heart_rate_trends', description: 'plot_desc_heart_rate_trends', yAxisLabel: 'plot_yaxis_heart_rate_trends', xAxisLabel: 'plot_xaxis_heart_rate_trends', xKey: 'time', yKeys: [{ key: 'hr', name: 'Heart Rate', stroke: '#6E5DCF' }] },
      oxygen_level: { name: 'plot_name_oxygen_level', description: 'plot_desc_oxygen_level', yAxisLabel: 'plot_yaxis_oxygen_level', xAxisLabel: 'plot_xaxis_oxygen_level', xKey: 'time', yKeys: [{ key: 'spo2', name: 'SpO2', stroke: '#C27DFC' }] },
      anomaly_detection: { name: 'plot_name_anomaly_detection', description: 'plot_desc_anomaly_detection', yAxisLabel: 'plot_yaxis_anomaly_detection', xAxisLabel: 'plot_xaxis_anomaly_detection', xKey: 'index', yKeys: [{ key: 'value', name: 'Signal', stroke: '#4DB6AC' }] },
    },
  },
  ai: {
    stage: 'ai_ml_prediction_layer',
    plots: {
      accuracy_epoch: { name: 'plot_name_accuracy_epoch', description: 'plot_desc_accuracy_epoch', yAxisLabel: 'plot_yaxis_accuracy_epoch', xAxisLabel: 'plot_xaxis_accuracy_epoch', xKey: 'epoch', yKeys: [{ key: 'accuracy', name: 'Accuracy', stroke: '#6E5DCF' }, { key: 'validation_accuracy', name: 'Validation Accuracy', stroke: '#FFB74D' }] },
      roc_curve: { name: 'plot_name_roc_curve', description: 'plot_desc_roc_curve', yAxisLabel: 'plot_yaxis_roc_curve', xAxisLabel: 'plot_xaxis_roc_curve', xKey: 'fpr', yKeys: [{ key: 'tpr', name: 'TPR', stroke: '#BA68C8' }] },
    },
  },
};