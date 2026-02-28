import { FaGithub, FaLinkedin, FaEnvelope, FaGamepad } from "react-icons/fa";

// Animations added via Tailwind utility classes
export default function App() {
  return (
    <div className="min-h-screen bg-slate-950 text-white">

      {/* Navbar */}
      <header className="fixed top-0 w-full bg-slate-900/80 backdrop-blur border-b border-slate-800 z-50">
        <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-4">
          <h1 className="text-2xl font-bold text-cyan-400">Milan Yogi</h1>
          <nav className="hidden md:flex gap-6">
            <a href="#home" className="hover:text-cyan-400">Home</a>
            <a href="#about" className="hover:text-cyan-400">About</a>
            <a href="#skills" className="hover:text-cyan-400">Skills</a>
            <a href="#projects" className="hover:text-cyan-400">Projects</a>
            <a href="#contact" className="hover:text-cyan-400">Contact</a>
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <section id="home" className="min-h-screen flex items-center justify-center pt-24 px-6 bg-gradient from-slate-950 via-slate-900 to-slate-950 relative overflow-hidden">

        {/* Animated gradient blobs */}
        <div className="absolute -top-32 -left-32 w-96 h-96 bg-cyan-500/20 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute -bottom-32 -right-32 w-96 h-96 bg-blue-500/20 rounded-full blur-3xl animate-pulse"></div>

        <div className="grid md:grid-cols-2 gap-12 max-w-6xl items-center relative z-10">

          <div className="space-y-6 animate-fade-in-up">
            <h2 className="text-4xl md:text-6xl font-extrabold leading-tight">
              Hi, I'm <br />
              <span className="text-transparent bg-clip-text bg-gradient from-cyan-400 to-blue-500 animate-gradient">Milan Yogi</span>
            </h2>

            <p className="text-lg text-slate-300">
              <span className="text-cyan-400 font-semibold">QA Trainee</span> | IT Student
            </p>

            <p className="text-slate-400 max-w-lg">
              Passionate about software testing, quality assurance, and building reliable modern applications.
            </p>

            <div className="flex flex-wrap gap-4">
              <a href="#projects" className="bg-cyan-500 hover:bg-cyan-600 text-black px-7 py-3 rounded-xl font-semibold shadow-lg hover:scale-110 transition">View Projects</a>
              <a href="#contact" className="border border-cyan-400 text-cyan-400 px-7 py-3 rounded-xl font-semibold hover:bg-cyan-400 hover:text-black transition">Contact Me</a>
            </div>

            <div className="flex gap-5 pt-3 text-2xl">
              <FaGithub className="hover:text-cyan-400 hover:scale-125 transition" />
              <FaLinkedin className="hover:text-cyan-400 hover:scale-125 transition" />
              <FaEnvelope className="hover:text-cyan-400 hover:scale-125 transition" />
              <FaGamepad className="hover:text-cyan-400 hover:scale-125 transition" />
            </div>
          </div>

          <div className="flex justify-center animate-float">
            <div className="relative group">
              <div className="absolute inset-0 bg-gradient from-cyan-400 to-blue-500 rounded-full blur-xl opacity-50 group-hover:opacity-80 transition"></div>
              <img src="/src/assets/milan.jpg" alt="profile" className="relative w-72 h-72 md:w-80 md:h-80 rounded-full object-cover border-4 border-cyan-400 shadow-2xl transform group-hover:scale-110 transition duration-500" />
            </div>
          </div>
        </div>
      </section>

      {/* About */}
      <section id="about" className="py-24 bg-slate-900 relative overflow-hidden">

        {/* Soft gradient glow */}
        <div className="absolute -top-40 -left-40 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute -bottom-40 -right-40 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl animate-pulse"></div>

        <div className="max-w-6xl mx-auto px-6 relative z-10">
          <div className="bg-slate-950/90 backdrop-blur rounded-3xl p-10 md:p-14 shadow-2xl border border-slate-800 animate-fade-in-up">

            <h3 className="text-3xl md:text-4xl font-bold text-center mb-6">
              About <span className="text-cyan-400">Me</span>
            </h3>

            <p className="text-slate-300 text-center max-w-3xl mx-auto leading-relaxed mb-14 animate-fade-in-up delay-100">
              I am <b>Milan Yogi</b> from Puthna, currently living in Tinkune, Kathmandu. I have completed my SEE, a 3-year diploma from CTEVT (DIT), and a 3-month QA Training. I am passionate about quality assurance, testing, and building reliable applications.
            </p>

            <div className="grid md:grid-cols-2 gap-10">

              {/* Personal Info */}
              <div className="bg-slate-900 rounded-2xl p-8 shadow-xl hover:shadow-cyan-500/30 hover:-translate-y-2 transition duration-500 animate-fade-in-up">
                <h4 className="text-lg font-semibold mb-5 text-cyan-400 flex items-center gap-2">
                  👤 Personal Info
                </h4>

                <table className="w-full text-sm">
                  <tbody className="text-slate-300">
                    <tr className="border-b border-slate-800"><td className="py-2 font-semibold">Name</td><td className="py-2">Milan Yogi</td></tr>
                    <tr className="border-b border-slate-800"><td className="py-2 font-semibold">Age</td><td className="py-2">20</td></tr>
                    <tr className="border-b border-slate-800"><td className="py-2 font-semibold">Permanent</td><td className="py-2">Puthna</td></tr>
                    <tr className="border-b border-slate-800"><td className="py-2 font-semibold">Current</td><td className="py-2">Tinkune, Kathmandu</td></tr>
                    <tr><td className="py-2 font-semibold">Role</td><td className="py-2">QA Trainee / IT Student</td></tr>
                  </tbody>
                </table>
              </div>

              {/* Education */}
              <div className="bg-slate-900 rounded-2xl p-8 shadow-xl hover:shadow-blue-500/30 hover:-translate-y-2 transition duration-500 animate-fade-in-up delay-150">
                <h4 className="text-lg font-semibold mb-5 text-cyan-400 flex items-center gap-2">
                  🎓 Education
                </h4>

                <table className="w-full text-sm">
                  <tbody className="text-slate-300">
                    <tr className="border-b border-slate-800"><td className="py-2 font-semibold">SEE</td><td className="py-2">Completed</td></tr>
                    <tr className="border-b border-slate-800"><td className="py-2 font-semibold">CTEVT</td><td className="py-2">DIT – 3 Years</td></tr>
                    <tr><td className="py-2 font-semibold">QA Training</td><td className="py-2">3 Months</td></tr>
                  </tbody>
                </table>
              </div>

            </div>

          </div>
        </div>
      </section>

      {/* Skills */}
      <section id="skills" className="py-20 bg-slate-950">
        <div className="max-w-6xl mx-auto px-6">
          <h3 className="text-3xl md:text-4xl font-bold text-center mb-12">My <span className="text-cyan-400">Skills</span></h3>
          <div className="grid md:grid-cols-4 sm:grid-cols-2 gap-8">
            {[
  { name: "Manual Testing", level: "90%", icon: "🧪" },
  { name: "Test Cases", level: "85%", icon: "📋" },
  { name: "Bug Reporting", level: "80%", icon: "🐞" },
  { name: "HTML", level: "95%", icon: "🌐" },
  { name: "CSS", level: "90%", icon: "🎨" },
  { name: "JavaScript", level: "85%", icon: "⚡" },
  { name: "React", level: "80%", icon: "⚛️" },
  { name: "QA Tools", level: "75%", icon: "🛠️" }
].map((s,i)=>(
              <div key={i} className="bg-slate-900 rounded-2xl p-6 text-center shadow-xl hover:shadow-cyan-500/30 hover:-translate-y-2 transition duration-300 group">
  <div className="text-4xl mb-3 group-hover:scale-110 transition">{s.icon}</div>
  <h4 className="font-semibold mb-2">{s.name}</h4>
  <div className="w-full bg-slate-800 rounded-full h-2 overflow-hidden">
    <div style={{ width: s.level }} className="h-2 bg-gradient from-cyan-400 to-blue-500 rounded-full"></div>
  </div>
  <p className="text-xs text-slate-400 mt-2">{s.level}</p>
</div>
            ))}
          </div>
        </div>
      </section>

     {/* Projects */}
<section id="projects" className="py-20 bg-gradient from-slate-900 to-black">
  <div className="max-w-6xl mx-auto px-6">
    <h3 className="text-3xl md:text-4xl font-bold text-center mb-12">
      My <span className="text-cyan-400">Projects</span>
    </h3>

    <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-8">
      {[
        {
          title: "QA Test Report",
          desc: "Manual & automation testing reports with real test cases."
        },
        {
          title: "Bug Tracking System",
          desc: "MERN based bug tracking & reporting system."
        },
        {
          title: "Demo Portfolio",
          desc: "Fully responsive animated portfolio website."
        }
      ].map((p, i) => (
        <div
          key={i}
          className="group bg-slate-950 rounded-2xl p-6 border border-slate-800 hover:border-cyan-400 transition-all duration-300 hover:-translate-y-2 hover:shadow-xl hover:shadow-cyan-500/30"
        >
          <h4 className="text-xl font-semibold mb-2 group-hover:text-cyan-400 transition">
            {p.title}
          </h4>
          <p className="text-slate-400 text-sm">{p.desc}</p>

          <button className="mt-4 text-sm text-cyan-400 hover:underline">
            View Details →
          </button>
        </div>
      ))}
    </div>
  </div>
</section>

{/* Contact */}
<section id="contact" className="py-20 bg-black">
  <div className="max-w-4xl mx-auto px-6 text-center">
    <h3 className="text-3xl md:text-4xl font-bold mb-4">
      Let's <span className="text-cyan-400">Connect</span>
    </h3>

    <p className="text-slate-400 mb-10">
      Have a project or opportunity? Let’s talk.
    </p>

    <div className="grid md:grid-cols-2 gap-10 items-center">
      
      {/* Contact Info */}
      <div className="text-left space-y-4">
        <div className="bg-slate-950 p-5 rounded-xl border border-slate-800 hover:border-cyan-400 transition">
          <p className="text-sm text-slate-400">📞 Phone</p>
          <p className="font-semibold text-lg text-cyan-400">9849307098</p>
        </div>

        <div className="bg-slate-950 p-5 rounded-xl border border-slate-800 hover:border-cyan-400 transition">
          <p className="text-sm text-slate-400">💻 GitHub</p>
          <a
            href="https://github.com/yourusername"
            target="_blank"
            className="font-semibold text-lg text-cyan-400 hover:underline"
          >
            github.com/yourusername
          </a>
        </div>

        <div className="bg-slate-950 p-5 rounded-xl border border-slate-800 hover:border-cyan-400 transition">
          <p className="text-sm text-slate-400">🔗 LinkedIn</p>
          <a
            href="https://linkedin.com/in/yourusername"
            target="_blank"
            className="font-semibold text-lg text-cyan-400 hover:underline"
          >
            linkedin.com/in/yourusername
          </a>
        </div>
      </div>

      {/* Contact Form */}
      <form className="bg-slate-950 p-8 rounded-2xl border border-slate-800 shadow-lg space-y-4">
        <input
          type="text"
          placeholder="Your Name"
          className="w-full p-3 rounded bg-black border border-slate-700 focus:border-cyan-400 outline-none transition"
        />
        <input
          type="email"
          placeholder="Your Email"
          className="w-full p-3 rounded bg-black border border-slate-700 focus:border-cyan-400 outline-none transition"
        />
        <textarea
          rows="4"
          placeholder="Message"
          className="w-full p-3 rounded bg-black border border-slate-700 focus:border-cyan-400 outline-none transition"
        ></textarea>

        <button className="w-full bg-cyan-500 hover:bg-cyan-600 text-black font-semibold py-3 rounded-xl transition transform hover:scale-105">
          Send Message 🚀
        </button>
      </form>
    </div>
  </div>
</section>


      {/* Footer */}
      <footer className="bg-slate-950 border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-6 py-12 grid md:grid-cols-3 gap-10">
          <div>
            <h2 className="text-2xl font-bold text-cyan-400 mb-3">Milan Yogi</h2>
            <p className="text-slate-400">QA Trainee & IT Student passionate about software testing and modern web technologies.</p>
          </div>

          <div>
            <h3 className="text-xl font-semibold mb-3">Contact</h3>
            <ul className="space-y-2 text-slate-400">
              <li>📍 Tinkune, Kathmandu, Nepal</li>
              <li>📞 <a href="tel:9999765" className="hover:text-cyan-400">+977 9999765</a></li>
              <li>✉️ yourmail@gmail.com</li>
            </ul>
          </div>

          <div>
            <h3 className="text-xl font-semibold mb-3">Follow Me</h3>
            <div className="flex gap-4">
              <span className="bg-slate-800 p-3 rounded-full">GitHub</span>
              <span className="bg-slate-800 p-3 rounded-full">LinkedIn</span>
            </div>
          </div>
        </div>

        <div className="border-t border-slate-800 py-4 text-center text-slate-500 text-sm">© {new Date().getFullYear()} Milan Yogi. All Rights Reserved.</div>
      </footer>

    </div>
  );
}
