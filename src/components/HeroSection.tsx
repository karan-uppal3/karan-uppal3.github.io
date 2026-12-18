import { Mail, Github, GraduationCap, Linkedin, FileText } from "lucide-react";
import profileImage from "@/assets/profile-placeholder.jpg";

const XIcon = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
  </svg>
);

const links = [
  { label: "Email", href: "mailto:karan.uppal3@gmail.com", icon: Mail },
  { label: "Scholar", href: "https://scholar.google.com/citations?hl=en&user=xJ-bYh8AAAAJ&view_op=list_works&sortby=pubdate", icon: GraduationCap },
  { label: "GitHub", href: "https://github.com/karan-uppal3", icon: Github },
  { label: "X", href: "https://x.com/karan_uppal3", icon: XIcon },
  { label: "LinkedIn", href: "https://linkedin.com/in/karan-uppal3", icon: Linkedin },
  { label: "CV", href: "/Resume_Karan.pdf", icon: FileText },
];

const HeroSection = () => {
  return (
    <section id="home" className="pt-28 pb-12">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-[300px,1fr] gap-12 items-start max-w-6xl mx-auto">
          {/* Profile Sidebar */}
          <div className="flex flex-col items-center text-center">
            <img
              src={profileImage}
              alt="Karan Uppal"
              className="w-48 h-48 md:w-[300px] md:h-[300px] rounded-full object-cover mb-6 shadow-lg"
            />
            <h1 className="text-4xl font-serif font-bold mb-2">Karan Uppal</h1>
            <p className="text-muted-foreground leading-snug">
              PhD Student
              <br />
              UCLA · CS
            </p>
          </div>

          {/* Main Content */}
          <div className="space-y-6">
            <div className="prose prose-lg max-w-none">
              <br></br>
              <p className="text-lg leading-relaxed">
                Hello! I am a 1st year PhD student at the{" "}
                <a href="https://samueli.ucla.edu/" className="text-primary hover:underline" target="_blank" rel="noopener noreferrer">
                  University of California, Los Angeles
                </a>, advised by{" "}<br></br>
                <a href="https://vnpeng.net/" className="text-primary hover:underline" target="_blank" rel="noopener noreferrer">
                  Prof. Nanyun Peng
                </a> and {" "}
                <a href="https://web.cs.ucla.edu/~kwchang/" className="text-primary hover:underline" target="_blank" rel="noopener noreferrer">
                  Prof. Kai-Wei Chang
                </a>.
              </p>
              <br></br>
              <p className="text-lg leading-relaxed">
                <strong>Previously,</strong> I worked as a Research Fellow at{" "}
                <a href="https://www.microsoft.com/en-us/research/lab/microsoft-research-india/" className="text-primary hover:underline" target="_blank" rel="noopener noreferrer">
                  Microsoft Research India
                </a>{" "}
                working with{" "}
                <a href="https://www.microsoft.com/en-us/research/people/nagarajn/" className="text-primary hover:underline" target="_blank" rel="noopener noreferrer">
                  Dr. Nagarajan Natarajan
                </a>,{" "}
                <a href="https://people.iith.ac.in/vineethnb/" className="text-primary hover:underline" target="_blank" rel="noopener noreferrer">
                  Prof. Vineeth N Balasubramanian
                </a>, and{" "}
                <a href="https://www.microsoft.com/en-us/research/people/manik/" className="text-primary hover:underline" target="_blank" rel="noopener noreferrer">
                  Prof. Manik Varma
                </a>, on improving representation learning for retrieval models as well as analyzing intertask relations of VLMs.
                Prior to joining MSR, I completed an Integrated M.Sc. in Mathematics and Computing at the{" "}
                <a href="http://www.iitkgp.ac.in/" className="text-primary hover:underline" target="_blank" rel="noopener noreferrer">
                  Indian Institute of Technology (IIT) Kharagpur
                </a>.
              </p>

            </div>

            <div className="flex flex-wrap gap-3">
              {links.map(({ label, href, icon: Icon }) => (
                <a
                  key={label}
                  href={href}
                  {...(href.startsWith("mailto:")
                    ? {}
                    : { target: "_blank", rel: "noopener noreferrer" })}
                  className="inline-flex items-center gap-2 rounded-lg border border-border px-4 py-2 text-sm font-medium text-foreground transition-colors hover:border-primary hover:text-primary"
                >
                  <Icon className="h-4 w-4" />
                  {label}
                </a>
              ))}
            </div>

            <div className="rounded-lg border-l-2 border-primary bg-primary/[0.08] px-4 py-3 text-base leading-relaxed text-muted-foreground">
              Feel free to contact me over{" "}
              <a href="mailto:karan.uppal3@gmail.com" className="text-primary hover:underline">
                email
              </a>{" "}
              to chat about research, collaboration or grad school
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
