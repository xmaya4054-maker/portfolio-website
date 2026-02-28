import { FaGithub, FaLinkedin, FaEnvelope, FaGamepad } from "react-icons/fa";
import { MdEmail } from "react-icons/md";

export default function App() {
  return (
    <div className="min-h-screen bg-slate-950 text-white">

      {/* Navbar */}
      <header className="fixed top-0 w-full bg-slate-900/80 backdrop-blur border-b border-slate-800 z-50">
        <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-4">
          <h1 className="text-2xl font-bold text-cyan-400">Tuka Rokaya</h1>
          <nav className="hidden md:flex gap-6">
            <a href="#home" className="hover:text-cyan-400">Home</a>
            <a href="#about" className="hover:text-cyan-400">About</a>
            <a href="#skills" className="hover:text-cyan-400">Skills</a>
            <a href="#projects" className="hover:text-cyan-400">Projects</a>
            <a href="#contact" className="hover:text-cyan-400">Contact</a>
          </nav>
        </div>
      </header>










 <section id="home" className="min-h-screen flex items-center justify-center pt-24 px-6 bg-gradient from-slate-950 via-slate-900 to-slate-950 relative overflow-hidden">

        {/* Animated gradient blobs */}
        <div className="absolute -top-32 -left-32 w-96 h-96 bg-cyan-500/20 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute -bottom-32 -right-32 w-96 h-96 bg-blue-500/20 rounded-full blur-3xl animate-pulse"></div>

        <div className="grid md:grid-cols-2 gap-12 max-w-6xl items-center relative z-10">

          <div className="space-y-6 animate-fade-in-up">
            <h2 className="text-4xl md:text-6xl font-extrabold leading-tight">
              Hi, I'm  <br />
              <span className="text-transparent bg-clip-text bg-gradient from-cyan-400 to-blue-500 animate-gradient">  Tuka Rokaya</span>
            </h2>

            <p className="text-lg text-slate-300">
              <span className="text-cyan-400 font-semibold">MERN Stack Developer</span> | React | Node | MongoDB
            </p>

            <p className="text-slate-400 max-w-lg">
        Passionate about building fast, modern, and responsive web applications with clean UI and great user experience.
            </p>

            <div className="flex flex-wrap gap-4">
              <a href="#projects" className="bg-cyan-500 hover:bg-cyan-600 text-black px-7 py-3 rounded-xl font-semibold shadow-lg hover:scale-110 transition">View Projects</a>
              <a href="#contact" className="border border-cyan-400 text-cyan-400 px-7 py-3 rounded-xl font-semibold hover:bg-cyan-400 hover:text-black transition">Contact Me</a>
            </div>

            <div className="flex gap-5 pt-3 text-2xl">
               <a
      href="https://github.com/xmaya4054-maker"
      target="_blank"
      rel="noopener noreferrer"
      className="inline-block"
    >
      <FaGithub className="text-2xl cursor-pointer hover:text-cyan-400 hover:scale-125 transition" />
    </a>
             {/* LinkedIn */}
      <a
        href="https://www.linkedin.com/in/tuka-rokaya-9725763a9/"
        target="_blank"
        rel="noopener noreferrer"
      >
        <FaLinkedin className="text-2xl cursor-pointer hover:text-blue-500 hover:scale-125 transition" />
      </a>

      {/* Email */}
      <a href="mailto:tukarokaya@gmail.com">
        <MdEmail className="text-2xl cursor-pointer hover:text-red-500 hover:scale-125 transition" />
      </a>
              <FaGamepad className="hover:text-cyan-400 hover:scale-125 transition" />
            </div>
          </div>

          <div className="flex justify-center animate-float">
            <div className="relative group">
              <div className="absolute inset-0 bg-gradient from-cyan-400 to-blue-500 rounded-full blur-xl opacity-50 group-hover:opacity-80 transition"></div>
              <img src="/src/assets/tuk.jpeg" alt="profile" className="relative w-72 h-72 md:w-80 md:h-80 rounded-full object-cover border-4 border-cyan-400 shadow-2xl transform group-hover:scale-110 transition duration-500" />
            </div>
          </div>
        </div>
      </section>



    {/* Hero Section */}


   

{/* About */}
<section id="about" className="py-20 bg-slate-900">
  <div className="max-w-6xl mx-auto px-6">

    <div className="bg-slate-950 rounded-2xl p-8 md:p-12 shadow-xl animate-fadeIn">

      <h3 className="text-3xl md:text-4xl font-bold text-center mb-8">
        About <span className="text-cyan-400">Me</span>
      </h3>

      <p className="text-slate-300 text-center max-w-3xl mx-auto leading-relaxed mb-10">
        I am <b>Tuka Rokaya</b> from Dang, currently living in Tinkune, Kathmandu.
        I have completed my SEE with GPA 2.30, a 3-year diploma from CTEVT,
        and a 3-month MERN Stack Development training.
        I am passionate about building modern, fast, and user-friendly web applications.
      </p>

      <div className="grid md:grid-cols-2 gap-8">

        {/* Info Table */}
        <div className="bg-slate-900 rounded-xl p-6 shadow-lg hover:shadow-cyan-500/20 transition">
          <h4 className="text-lg font-semibold mb-4 text-cyan-400">
            Personal Info
          </h4>

          <table className="w-full text-sm">
            <tbody className="text-slate-300">
              <tr className="border-b border-slate-800">
                <td className="py-2 font-semibold">Name</td>
                <td className="py-2">Tuka Rokaya</td>
              </tr>
              <tr className="border-b border-slate-800">
                <td className="py-2 font-semibold">Age</td>
                <td className="py-2">20</td>
              </tr>
              <tr className="border-b border-slate-800">
                <td className="py-2 font-semibold">Address</td>
                <td className="py-2">Tinkune, Kathmandu</td>
              </tr>
              <tr className="border-b border-slate-800">
                <td className="py-2 font-semibold">Email</td>
                <td className="py-2">tukarokaya@gmail.com</td>
              </tr>
              <tr>
                <td className="py-2 font-semibold">Role</td>
                <td className="py-2">MERN Stack Developer</td>
              </tr>
            </tbody>
          </table>
        </div>

        {/* Education Table */}
        <div className="bg-slate-900 rounded-xl p-6 shadow-lg hover:shadow-cyan-500/20 transition">
          <h4 className="text-lg font-semibold mb-4 text-cyan-400">
            Education
          </h4>

          <table className="w-full text-sm">
            <tbody className="text-slate-300">
              <tr className="border-b border-slate-800">
                <td className="py-2 font-semibold">SEE</td>
                <td className="py-2">GPA 2.30</td>
              </tr>
              <tr className="border-b border-slate-800">
                <td className="py-2 font-semibold">CTEVT</td>
                <td className="py-2">3 Years Diploma</td>
              </tr>
              <tr>
                <td className="py-2 font-semibold">MERN Stack</td>
                <td className="py-2">3 Months Training</td>
              </tr>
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
    <h3 className="text-3xl md:text-4xl font-bold text-center mb-12">
      My <span className="text-cyan-400">Skills</span>
    </h3>

    <div className="grid md:grid-cols-4 sm:grid-cols-2 gap-8">

      {[
        { name: "HTML", level: 90, icon: "🌐" },
        { name: "CSS", level: 85, icon: "🎨" },
        { name: "JavaScript", level: 80, icon: "⚡" },
        { name: "React", level: 75, icon: "⚛️" },
        { name: "Node.js", level: 70, icon: "🟢" },
        { name: "Express", level: 70, icon: "🚀" },
        { name: "MongoDB", level: 65, icon: "🍃" },
        { name: "Tailwind", level: 85, icon: "💨" },
      ].map((skill, i) => (
        <div
          key={i}
          className="bg-slate-900 rounded-2xl p-6 text-center shadow-xl 
          hover:shadow-cyan-500/30 hover:-translate-y-2 transition duration-300"
        >
          <div className="text-4xl mb-3 animate-bounce">{skill.icon}</div>

          <h4 className="text-lg font-semibold mb-3">
            {skill.name}
          </h4>

          {/* Progress Bar */}
          <div className="w-full bg-slate-800 rounded-full h-2 overflow-hidden">
            <div
              className="h-2 bg-gradient from-cyan-400 to-blue-500 rounded-full animate-[grow_2s_ease-in-out]"
              style={{ width: `${skill.level}%` }}
            ></div>
          </div>

          <p className="text-xs mt-2 text-slate-400">
            {skill.level}%
          </p>
        </div>
      ))}

    </div>
  </div>
</section>


    {/* Projects */}
<section id="projects" className="py-20 bg-slate-900">
  <div className="max-w-6xl mx-auto px-6">
    <h3 className="text-3xl md:text-4xl font-bold text-center mb-12">
      My <span className="text-cyan-400">Projects</span>
    </h3>

    <div className="grid md:grid-cols-3 gap-8">

      {/* Project Card */}
      {[
       {
  title: "Nepal News Portal",
  desc: "Full MERN stack news portal with admin dashboard, categories, and live updates.",
  img: "https://images.unsplash.com/photo-1504711434969-e33886168f5c",
  link: "https://github.com/xmaya4054-maker/news-portal-nepal"
},
        {
          title: "E-commerce Website",
          desc: "Modern React + Node full stack shopping platform.",
          img: "https://images.unsplash.com/photo-1519389950473-47ba0277781c",
          link: "https://github.com/xmaya4054-maker/full-project"
        },
        {
          title: "Portfolio Website",
          desc: "Personal responsive animated portfolio website.",
          img: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f",
          link: "https://yourprojectlink.com"
        }
      ].map((project, index) => (
        <div
          key={index}
          className="bg-slate-950 rounded-xl overflow-hidden shadow-lg hover:shadow-cyan-500/30 
          transform hover:-translate-y-2 transition duration-300 group"
        >
          <div className="relative overflow-hidden">
            <img
              src={project.img}
              alt={project.title}
              className="h-48 w-full object-cover group-hover:scale-110 transition duration-500"
            />
            <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition flex items-center justify-center">
              <a
                href={project.link}
                target="_blank"
                rel="noreferrer"
                className="px-5 py-2 bg-cyan-500 text-black font-semibold rounded-lg hover:bg-cyan-400"
              >
                Live Demo
              </a>
            </div>
          </div>

          <div className="p-6">
            <h4 className="text-xl font-semibold mb-2 text-white">
              {project.title}
            </h4>
            <p className="text-slate-400 text-sm">
              {project.desc}
            </p>
          </div>
        </div>
      ))}

    </div>
  </div>
</section>


      {/* Contact */}
      <section id="contact" className="py-20">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h3 className="text-3xl font-bold mb-6">Contact Me</h3>
          <p className="text-slate-300 mb-6">Feel free to contact me for any project or collaboration.</p>
          <form className="grid gap-4 max-w-md mx-auto">
            <input type="text" placeholder="Your Name" className="p-3 rounded bg-slate-900 border border-slate-700" />
            <input type="email" placeholder="Your Email" className="p-3 rounded bg-slate-900 border border-slate-700" />
            <textarea rows="4" placeholder="Message" className="p-3 rounded bg-slate-900 border border-slate-700"></textarea>
            <button className="bg-cyan-500 hover:bg-cyan-600 text-black font-semibold py-3 rounded">Send Message</button>
          </form>
        </div>
      </section>

   {/* Footer */}
<footer className="bg-slate-950 border-t border-slate-800">
  <div className="max-w-7xl mx-auto px-6 py-12 grid md:grid-cols-3 gap-10">

    {/* Brand */}
    <div>
      <h2 className="text-2xl font-bold text-cyan-400 mb-3">Tuka Rokaya</h2>
      <p className="text-slate-400 leading-relaxed">
        MERN Stack Developer passionate about building modern, responsive and
        user-friendly web applications.
      </p>
    </div>

    {/* Contact */}
    <div>
      <h3 className="text-xl font-semibold mb-3">Contact</h3>
      <ul className="space-y-2 text-slate-400">
        <li>📍 Tinkune, Kathmandu, Nepal</li>
        <li>📞 <a href="tel:9743968015" className="hover:text-cyan-400">+977 9743968015</a></li>
        <li>✉️ tukarokaya@gmail.com</li>
      </ul>
    </div>

    {/* Social Links */}
    <div>
      <h3 className="text-xl font-semibold mb-3">Follow Me</h3>
      <div className="flex gap-4">
        <a
          href="https://github.com/xmaya4054-maker"
          target="_blank"
          className="bg-slate-800 hover:bg-cyan-500 hover:text-black p-3 rounded-full transition"
        >
          GitHub
        </a>
        <a
          href="https://www.linkedin.com/in/tuka-rokaya-9725763a9"
          target="_blank"
          className="bg-slate-800 hover:bg-cyan-500 hover:text-black p-3 rounded-full transition"
        >
          LinkedIn
        </a>
      </div>
    </div>

  </div>

  {/* Bottom */}
  <div className="border-t border-slate-800 py-4 text-center text-slate-500 text-sm">
    © {new Date().getFullYear()} Tuka Rokaya. All Rights Reserved.
  </div>
</footer>


    </div>
  );
}
