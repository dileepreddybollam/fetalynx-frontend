import { motion } from 'framer-motion';
import Navbar from '../components/Navbar';

const sections = [
  {
    id: 'overview',
    title: 'Overview',
    content: `Fetalynx is a real-time fetal monitoring platform that combines hardware sensors (Doppler + Piezo) with cloud-based analytics. Data streams from ESP32 devices to a Convex real-time backend, where clinicians can monitor waveforms, manage patients, and receive AI-generated risk reports.`,
  },
  {
    id: 'architecture',
    title: 'Architecture',
    content: `The system uses a hybrid architecture:
• Java Spring Boot – Handles authentication (JWT + BCrypt). Runs on port 8100.
• Convex – Real-time data layer for patients, readings, and AI reports. All domain queries use live subscriptions via \`useQuery\`.
• React + Vite – Frontend with TailwindCSS v4, Framer Motion, GSAP, and Recharts.
• ESP32 – Hardware device that streams Doppler and piezo readings to the backend.`,
  },
  {
    id: 'api-auth',
    title: 'Authentication API',
    content: `All auth goes through the Java backend:

POST /api/auth/register
  Body: { "email": "...", "password": "..." }
  Response: { "token": "jwt...", "email": "...", "role": "USER" }

POST /api/auth/login
  Body: { "email": "...", "password": "..." }
  Response: { "token": "jwt...", "email": "...", "role": "USER" }

GET /api/auth/me
  Headers: Authorization: Bearer <token>
  Response: { "email": "...", "role": "USER" }

Demo credentials: demo@fetalynx.com / demo123`,
  },
  {
    id: 'convex',
    title: 'Convex Data Layer',
    content: `All domain data is managed via Convex real-time queries and mutations:

Patients – patients.list, patients.get, patients.create, patients.update, patients.remove
Readings – readings.listByPatient, readings.latest, readings.ingest, readings.ingestBatch
AI Reports – aiReports.listByPatient, aiReports.create

The frontend subscribes to these queries; changes are reflected instantly without polling.`,
  },
  {
    id: 'hardware',
    title: 'ESP32 Setup',
    content: `The ESP32 device connects via Wi-Fi and sends readings to the Convex HTTP Actions endpoint:

POST https://<deployment>.convex.site/ingest
  Body: { "patientId": "...", "doppler": 142.5, "piezo": 0.87 }

Refer to _reference/upload-esp32.ino for the complete firmware source.`,
  },
  {
    id: 'getting-started',
    title: 'Getting Started',
    content: `1. Start the Java backend:
   cd backend-java && ./mvnw spring-boot:run

2. Start the frontend:
   cd frontend-react && bun run dev

3. Open http://localhost:5173 and sign in with demo@fetalynx.com / demo123.

4. (Optional) Deploy Convex functions:
   cd frontend-react && bunx convex deploy`,
  },
];

export default function Docs() {
  return (
    <div className="grain min-h-screen">
      <Navbar />

      <div className="max-w-4xl mx-auto px-6 pt-28 pb-20">
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="brand-title text-4xl text-ash-900 mb-2"
        >
          Documentation
        </motion.h1>
        <p className="text-ash-500 mb-12">Technical reference for the Fetalynx platform.</p>

        {/* TOC */}
        <div className="glass rounded-2xl p-5 mb-10">
          <p className="text-xs font-semibold text-ash-400 uppercase tracking-wider mb-3">Contents</p>
          <div className="flex flex-wrap gap-2">
            {sections.map((s) => (
              <a
                key={s.id}
                href={`#${s.id}`}
                className="btn-glass rounded-lg px-3 py-1 text-xs font-medium text-ash-600 no-underline"
              >
                {s.title}
              </a>
            ))}
          </div>
        </div>

        {/* Sections */}
        <div className="flex flex-col gap-8">
          {sections.map((s, i) => (
            <motion.section
              key={s.id}
              id={s.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ delay: i * 0.05, duration: 0.5 }}
              className="glass rounded-2xl p-6"
            >
              <h2 className="font-display text-xl font-semibold text-ash-800 mb-3">{s.title}</h2>
              <pre className="whitespace-pre-wrap text-sm text-ash-600 leading-relaxed font-sans">{s.content}</pre>
            </motion.section>
          ))}
        </div>
      </div>
    </div>
  );
}
