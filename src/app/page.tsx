export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-black text-white">

      {/* Hero */}
      <section className="flex min-h-screen flex-col items-center justify-center px-6 text-center">
        <p className="mb-4 rounded-full border border-cyan-500/30 bg-cyan-500/10 px-4 py-2 text-sm text-cyan-400">
          B.Tech CSE • CGPA 9.06 • JEE Advanced AIR EWS 4868
        </p>

        <h1 className="bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600 bg-clip-text text-7xl font-extrabold text-transparent md:text-8xl">
          S. Udhitha Reddy
        </h1>

        <h2 className="mt-6 text-2xl font-semibold text-slate-300">
          Full Stack Developer • AI/ML Enthusiast • ServiceNow Learner
        </h2>

        <p className="mt-6 max-w-3xl text-lg leading-8 text-slate-400">
          Computer Science undergraduate at Puducherry Technological University
          passionate about Full Stack Development, Artificial Intelligence,
          Machine Learning, Cloud Technologies, and building scalable software
          solutions.
        </p>

        <div className="mt-10 flex flex-wrap justify-center gap-4">
          <a
            href="/resume.pdf"
            target="_blank"
            className="rounded-xl bg-cyan-600 px-6 py-3 font-medium hover:bg-cyan-700"
          >
            Download Resume
          </a>

          <a
            href="https://github.com/udhitha29"
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-xl border border-slate-700 px-6 py-3 font-medium hover:bg-slate-800"
          >
            GitHub
          </a>

          <a
            href="https://www.linkedin.com/in/s-udhitha-reddy-3968442a3"
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-xl border border-slate-700 px-6 py-3 font-medium hover:bg-slate-800"
          >
            LinkedIn
          </a>
        </div>

        <div className="mt-16 grid gap-6 md:grid-cols-3">
          <div className="rounded-2xl border border-slate-800 bg-slate-900/50 p-6">
            <h3 className="text-3xl font-bold text-cyan-400">9.06</h3>
            <p className="mt-2 text-slate-400">Current CGPA</p>
          </div>

          <div className="rounded-2xl border border-slate-800 bg-slate-900/50 p-6">
            <h3 className="text-3xl font-bold text-cyan-400">4868(ews)</h3>
            <p className="mt-2 text-slate-400">JEE Advanced Rank</p>
          </div>

          <div className="rounded-2xl border border-slate-800 bg-slate-900/50 p-6">
            <h3 className="text-3xl font-bold text-cyan-400">6+</h3>
            <p className="mt-2 text-slate-400">Major Projects</p>
          </div>
        </div>
      </section>

      {/* About */}
      <section className="bg-slate-900/40 px-6 py-24">
        <div className="mx-auto max-w-5xl">
          <h2 className="mb-8 text-4xl font-bold text-cyan-400">
            About Me
          </h2>

          <p className="text-lg leading-8 text-slate-300">
            I am a Computer Science undergraduate with strong interests in
            Full Stack Development, Artificial Intelligence, Machine Learning,
            ServiceNow, and cloud-native applications. I enjoy building
            scalable software systems and solving real-world problems through
            technology.
          </p>
        </div>
      </section>

      {/* Skills */}
      <section className="px-6 py-24">
        <div className="mx-auto max-w-6xl">
          <h2 className="mb-10 text-4xl font-bold text-cyan-400">
            Technical Skills
          </h2>

          <div className="grid gap-6 md:grid-cols-4">
            <div className="rounded-2xl border border-slate-800 p-6">
              <h3 className="font-semibold">Languages</h3>
              <p className="mt-3 text-slate-400">
                Java, Python, C, SQL
              </p>
            </div>

            <div className="rounded-2xl border border-slate-800 p-6">
              <h3 className="font-semibold">Frontend</h3>
              <p className="mt-3 text-slate-400">
                React.js, Next.js, HTML, CSS, Tailwind
              </p>
            </div>

            <div className="rounded-2xl border border-slate-800 p-6">
              <h3 className="font-semibold">Backend</h3>
              <p className="mt-3 text-slate-400">
                Node.js, REST APIs, Docker
              </p>
            </div>
<div className="rounded-2xl border border-slate-800 p-6">
  <h3 className="font-semibold">AI & ML</h3>
  <p className="mt-3 text-slate-400">
    Generative AI, Multi-Agent Systems, Prompt Engineering, NLP
  </p>
</div>
            <div className="rounded-2xl border border-slate-800 p-6">
              <h3 className="font-semibold">Tools</h3>
              <p className="mt-3 text-slate-400">
                GitHub, Linux, ServiceNow
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Projects */}
      <section className="bg-slate-900/40 px-6 py-24">
        <div className="mx-auto max-w-6xl">
          <h2 className="mb-10 text-4xl font-bold text-cyan-400">
            Projects
          </h2>

          <div className="grid gap-6 md:grid-cols-2">
            <div className="rounded-2xl border border-slate-800 p-6">
  <h3 className="text-2xl font-semibold">
    🤖 Multi-Agent AI Software Engineer Simulator
  </h3>

  <p className="mt-4 text-slate-400">
    Multi-Agent AI system that simulates a software engineering team
    to generate requirements, architecture, database schemas, code,
    reviews, and test cases automatically.
  </p>

  <ul className="mt-4 list-disc pl-5 text-slate-400">
    <li>React.js + FastAPI</li>
    <li>Multi-Agent AI Workflow</li>
    <li>Code & Test Generation</li>
    <li>PDF & JSON Export</li>
  </ul>

  <a
    href="https://github.com/udhitha29/ai-software-simulator"
    target="_blank"
    rel="noopener noreferrer"
    className="mt-4 inline-block text-cyan-400 hover:underline"
  >
    View Project →
  </a>
</div>
            <div className="rounded-2xl border border-slate-800 p-6">
              <h3 className="text-2xl font-semibold">
                Smart Farmer Advisory System
              </h3>

              <p className="mt-4 text-slate-400">
                Full-stack agriculture platform built using React.js,
                Node.js, Docker and Microservices architecture.
              </p>

              <ul className="mt-4 list-disc pl-5 text-slate-400">
                <li>Crop recommendation system</li>
                <li>Profit estimation module</li>
                <li>Weather-based advisory</li>
                <li>Government scheme integration</li>
              </ul>
              <a
  href="https://github.com/udhitha29/Smart-Farmer-Advisory-System-"
  target="_blank"
  rel="noopener noreferrer"
  className="mt-4 inline-block text-cyan-400 hover:underline"
>
  View Project →
</a>
            </div>

            <div className="rounded-2xl border border-slate-800 p-6">
              <h3 className="text-2xl font-semibold">
                AI-Based Recommendation System
              </h3>

              <p className="mt-4 text-slate-400">
                Personalized content recommendation system using
                TF-IDF, cosine similarity and Streamlit.
              </p>
              <a
  href="https://github.com/udhitha29/recommendation-system"
  target="_blank"
  rel="noopener noreferrer"
  className="mt-4 inline-block text-cyan-400 hover:underline"
>
  View Project →
</a>
            </div>

            <div className="rounded-2xl border border-slate-800 p-6">
              <h3 className="text-2xl font-semibold">
                Customer Churn Prediction
              </h3>

              <p className="mt-4 text-slate-400">
                Machine learning model using Logistic Regression
                for customer retention analysis.
              </p>
              <a
  href="https://github.com/udhitha29/customer-churn-prediction"
  target="_blank"
  rel="noopener noreferrer"
  className="mt-4 inline-block text-cyan-400 hover:underline"
>
  View Project →
</a>
            </div>

            <div className="rounded-2xl border border-slate-800 p-6">
              <h3 className="text-2xl font-semibold">
                Lost SIM / Wallet Freeze App
              </h3>

              <p className="mt-4 text-slate-400">
                Android application for emergency SIM and bank
                account freeze requests.
              </p>
              <a
  href="https://github.com/udhitha29/WaffleStore"
  target="_blank"
  rel="noopener noreferrer"
  className="mt-4 inline-block text-cyan-400 hover:underline"
>
  View Project →
</a>
            </div>

          </div>
        </div>
      </section>

      {/* Experience */}
      <section className="px-6 py-24">
        <div className="mx-auto max-w-5xl">
          <h2 className="mb-10 text-4xl font-bold text-cyan-400">
            Experience
          </h2>

          <div className="space-y-8">

            <div className="rounded-2xl border border-slate-800 p-6">
              <h3 className="text-2xl font-semibold">
                Design Club, PTU
              </h3>

              <p className="text-slate-400">
                Member • Sep 2023 - Present
              </p>

              <p className="mt-3 text-slate-300">
                Improved algorithmic thinking and coding
                problem-solving skills through real-world challenges.
              </p>
            </div>

            <div className="rounded-2xl border border-slate-800 p-6">
              <h3 className="text-2xl font-semibold">
                NavGurukul Bootcamp (AFE-FFE Scholar)
              </h3>

              <p className="text-slate-400">
                Jun 2024 - Jan 2025
              </p>

              <p className="mt-3 text-slate-300">
                Intensive training in Data Structures and Algorithms
                using Java with mentorship from IIT professors and
                industry experts.
              </p>
            </div>
            <div className="rounded-2xl border border-slate-800 p-6">
  <h3 className="text-2xl font-semibold">
    Intern – OneBill Software
  </h3>

  <p className="text-slate-400">
    june 1- 2026 - Present
  </p>


</div>

          </div>
        </div>
      </section>

      {/* Achievements */}
      <section className="bg-slate-900/40 px-6 py-24">
        <div className="mx-auto max-w-5xl">
          <h2 className="mb-10 text-4xl font-bold text-cyan-400">
            Achievements
          </h2>

          <div className="grid gap-6 md:grid-cols-2">

            <div className="rounded-2xl border border-slate-800 p-6">
              <h3 className="text-xl font-bold">
                JEE Advanced AIR 4868 (EWS)
              </h3>
            </div>

            <div className="rounded-2xl border border-slate-800 p-6">
              <h3 className="text-xl font-bold">
                JEE Mains AIR 10643 (EWS)
              </h3>
            </div>

            <div className="rounded-2xl border border-slate-800 p-6">
              <h3 className="text-xl font-bold">
                2nd Place - Jigyasa Paper Presentation
              </h3>
            </div>

            <div className="rounded-2xl border border-slate-800 p-6">
              <h3 className="text-xl font-bold">
                SIH & Jigyasa Hackathon Participant
              </h3>
            </div>

          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="px-6 py-24 text-center">
        <h2 className="mb-8 text-4xl font-bold text-cyan-400">
          Contact
        </h2>

        <div className="space-y-4 text-lg text-slate-300">
          <a
            href="mailto:udhitha.nmg@gmail.com"
            className="block text-cyan-400 hover:underline"
          >
            📧 udhitha.nmg@gmail.com
          </a>

          <p>📱 +91 7093419472</p>

          <p>📍 Puducherry, India</p>

          <a
            href="https://github.com/udhitha29"
            target="_blank"
            rel="noopener noreferrer"
            className="block text-cyan-400 hover:underline"
          >
            💻 GitHub Profile
          </a>

          <a
            href="https://www.linkedin.com/in/s-udhitha-reddy-3968442a3"
            target="_blank"
            rel="noopener noreferrer"
            className="block text-cyan-400 hover:underline"
          >
            🔗 LinkedIn Profile
          </a>
        </div>
      </section>

    </main>
  );
}