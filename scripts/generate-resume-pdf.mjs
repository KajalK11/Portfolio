/**
 * Generates public/assets/resume/Kajal_Katiyar_Resume.pdf from resume data.
 * Run: npm run generate-resume
 */
import { PDFDocument, StandardFonts, rgb } from "pdf-lib";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const outDir = path.join(__dirname, "..", "public", "assets", "resume");
const outFile = path.join(outDir, "Kajal_Katiyar_Resume.pdf");

const content = {
  name: "Kajal Katiyar",
  contact:
    "kajalkatiyar2005@gmail.com | 7303314597 | linkedin.com/in/kajal-katiyar | github.com/KajalK11",
  summary:
    "Computer Science Engineering student seeking Software Engineering and Full Stack Development internships, with hands-on experience building scalable web applications, REST APIs, and machine learning systems. Proficient in React, FastAPI, TensorFlow, and SQL.",
  skills: [
    "Languages: Java, Python, JavaScript, SQL",
    "Frontend: React, HTML5, CSS3, Vite, Framer Motion, Three.js, React Three Fiber",
    "Backend: Spring Boot, FastAPI, Flask, REST APIs",
    "AI/ML: TensorFlow, OpenCV, Scikit-learn, Pandas, NumPy, Matplotlib, Tableau, Power BI",
    "Databases: MySQL, SQLite | Tools: Git, GitHub, Postman, VS Code, IntelliJ IDEA, Android Studio",
  ],
  projects: [
    "Vedroots — Virtual Herbal Garden (2026): 3D herbal garden, React Three Fiber, 6 FastAPI endpoints, 30% faster data load.",
    "AI Data Assistant with RAG (2026): PDF/TXT ingestion, semantic chunking, FastAPI + SQLite indexing.",
    "AI-Based Waste Segregation (2025): MobileNetV2, 90% accuracy, Flask REST API, OpenCV preprocessing.",
    "Real Estate Price Prediction (2024): 10,000+ records, Ridge/Lasso/Gradient Boosting, Streamlit dashboards.",
  ],
  experience: [
    "Frontend Developer Intern, Navodita Infotech (Jun–Aug 2024): 10+ responsive UI components.",
    "Flutter Development Intern, Excelerate (Jan–Mar 2024): Agile sprint docs, 3-member sub-team coordination.",
    "Event Head, CodeCraft Society, ITM University (2023–Present): 4 events, 10 volunteers, 200+ participants.",
  ],
  education: "B.Tech Computer Science Engineering, ITM University Gwalior (2023–2027)",
  achievements:
    "Best Idea Award — GDG Gwalior Build with AI 2.0 (2024); ML Bootcamp (GDSC/TensorFlow); Git/GitHub Bootcamp (LetsUpgrade); Hackathons: Adobe, SIH, IEEE; Data Analytics Certifications — ITM University & IIC ITM Gwalior.",
};

function wrapText(text, maxChars) {
  const words = text.split(" ");
  const lines = [];
  let line = "";
  for (const word of words) {
    const next = line ? `${line} ${word}` : word;
    if (next.length > maxChars) {
      if (line) lines.push(line);
      line = word;
    } else {
      line = next;
    }
  }
  if (line) lines.push(line);
  return lines;
}

const CUSTOM_RESUME_MIN_BYTES = 10_000;

async function main() {
  if (fs.existsSync(outFile)) {
    const { size } = fs.statSync(outFile);
    if (size >= CUSTOM_RESUME_MIN_BYTES) {
      console.log(
        `Custom resume PDF detected (${size} bytes), skipping auto-generation.`,
      );
      return;
    }
  }

  const doc = await PDFDocument.create();
  const font = await doc.embedFont(StandardFonts.Helvetica);
  const bold = await doc.embedFont(StandardFonts.HelveticaBold);

  let page = doc.addPage([612, 792]);
  const margin = 50;
  let y = 742;
  const lineHeight = 14;
  const maxWidth = 90;

  const draw = (text, size = 11, useBold = false, color = rgb(0.1, 0.1, 0.15)) => {
    const f = useBold ? bold : font;
    for (const line of wrapText(text, maxWidth)) {
      if (y < margin + 20) {
        page = doc.addPage([612, 792]);
        y = 742;
      }
      page.drawText(line, { x: margin, y, size, font: f, color });
      y -= lineHeight;
    }
  };

  const section = (title, body, size = 10) => {
    y -= 6;
    draw(title, 12, true, rgb(0.05, 0.2, 0.45));
    y -= 2;
    if (Array.isArray(body)) {
      for (const item of body) {
        draw(`• ${item}`, size);
      }
    } else {
      draw(body, size);
    }
  };

  page.drawText(content.name, {
    x: margin,
    y,
    size: 22,
    font: bold,
    color: rgb(0.05, 0.15, 0.35),
  });
  y -= 28;
  draw(content.contact, 9);
  y -= 8;

  section("PROFESSIONAL SUMMARY", content.summary);
  section("TECHNICAL SKILLS", content.skills);
  section("PROJECTS", content.projects);
  section("EXPERIENCE", content.experience);
  section("EDUCATION", content.education);
  section("CERTIFICATIONS & ACHIEVEMENTS", content.achievements);

  fs.mkdirSync(outDir, { recursive: true });
  const bytes = await doc.save();
  fs.writeFileSync(outFile, bytes);
  console.log(`Resume PDF written: ${outFile} (${bytes.length} bytes)`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
