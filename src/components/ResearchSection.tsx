import React from "react";

import taskTransferImg from "@/assets/thumbs/task_transfer.jpg";
import swiftImg from "@/assets/thumbs/swift.jpg";
import moveImg from "@/assets/thumbs/move.jpg";


const publications = [
  {
    title: "MoVE: Mixture-of-Vocabulary-Experts for Improved Representation Learning",
    authors: [
      { name: "Karan Uppal", highlight: true },
      { name: "Nagarajan Natarajan", highlight: false },
      { name: "Manik Varma", highlight: false },
    ],
    venue: [
      { text: "ICLR 2027 ", highlight: false },
    ],
    description: "Enabling large vocabularies in encoder-only models, boosting performance and reducing latency",
    links: [
      { text: "Project Page", url: "/move/" },
      { text: "Code", url: "https://github.com/karan-uppal3/move" },
    ],
    thumbnail: moveImg,
    hoverMedia: moveImg,
  },
  {
    title: "Understanding Task Transfer in Vision-Language Models",
    authors: [
      { name: "Bhuvan Sachdeva*", highlight: false },
      { name: "Karan Uppal*", highlight: true },
      { name: "Abhinav Java*", highlight: false },
      { name: "Vineeth N Balasubramanian", highlight: false },
    ],
    venue: [
      { text: "CVPR 2026 ", highlight: false },
      { text: "(Oral)", highlight: true },
    ],
    description: "Analyzing how finetuning on one perception task affects performance in other tasks in VLMs",
    links: [
      { text: "Paper", url: "https://arxiv.org/abs/2511.18787" },
      { text: "Project Page", url: "https://aka.ms/task-transfer-vlms" },
      { text: "Talk@CVPR", url: "https://youtu.be/5NVe9TJLcFQ"}
    ],
    thumbnail: taskTransferImg,
    hoverMedia: taskTransferImg,
  },
  {
    title: "Swift Sampling: Selecting Temporal Surprises via Taylor Series",
    authors: [
      { name: "Dahye Kim", highlight: false },
      { name: "Bhuvan Sachdeva*", highlight: false },
      { name: "Karan Uppal*", highlight: true },
      { name: "Naman Gupta*", highlight: false },
      { name: "Vineeth N. Balasubramanian", highlight: false },
      { name: "Deepti Ghadiyaram", highlight: false },
    ],
    venue: [
      { text: "NeurIPS 2026 ", highlight: false },
    ],
    description: "Training-free frame selection algorithm that automatically identifies high-information moments in a video",
    links: [
      { text: "Paper", url: "https://arxiv.org/abs/2605.22678" },
      { text: "Project Page", url: "https://kim-dahye.github.io/swift-sampling/" },
      { text: "Code", url: "https://github.com/kim-dahye/SwiftSampling"}
    ],
    thumbnail: swiftImg,
    hoverMedia: swiftImg,
  },
];

const experience = [
  { years: "2026 – now", role: "PhD Student", org: "University of California Los Angeles" },
  { years: "2024 – 2026", role: "Research Fellow", org: "Microsoft Research India" },
  { years: "2019 – 2024", role: "Integrated M.Sc. Mathematics and Computing", org: "IIT Kharagpur" },
];

const ResearchSection = () => {
  return (
    <section id="research" className="pt-16 pb-20 scroll-mt-16">
      <div className="container mx-auto px-6">
        <div className="max-w-5xl mx-auto">


          <h2 className="text-3xl font-serif font-bold mb-2">Selected Publications</h2>
          <p className="text-sm text-muted-foreground mb-8">*denotes equal contribution</p>
          <div className="space-y-12">
            {publications.map((pub, index) => (
          <div
            key={index}
            className="flex flex-col md:flex-row items-center gap-6 md:gap-8"
          >
            {/* Publication image */}
            <div className="w-64 aspect-square shrink-0 relative overflow-hidden rounded-lg">
              <img
                src={pub.thumbnail}
                alt={pub.title}
                loading="lazy"
                className="w-full h-full object-cover"
              />
            </div>

            {/* Publication information */}
            <div className="flex-1 space-y-1">
              <span className="inline-block mb-1 rounded-md border border-primary/30 bg-primary/10 px-2.5 py-0.5 text-base font-medium text-primary">
                {pub.venue.map((part, i) => (
                  <span
                    key={i}
                    className={part.highlight ? "text-red-600 font-semibold" : ""}
                  >
                    {part.text}
                  </span>
                ))}
              </span>
              <h3 className="text-xl md:text-2xl font-semibold leading-snug">{pub.title}</h3>

              <p className="text-base text-muted-foreground">
                {pub.authors.map((author, i) => (
                  <span
                    key={i}
                    className={
                      author.highlight ? "font-semibold text-foreground" : ""
                    }
                  >
                    {author.name}
                    {i < pub.authors.length - 1 ? ", " : ""}
                  </span>
                ))}
              </p>

              {pub.description && (
                <p className="text-base text-muted-foreground">
                  {pub.description}
                </p>
              )}

              <div className="flex gap-4 text-base">
                {pub.links.map((link, linkIndex) => (
                  <a
                    key={linkIndex}
                    href={link.url}
                    className="text-primary hover:underline"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    [{link.text}]
                  </a>
                ))}
              </div>
            </div>
          </div>
        ))}        
          </div>

          <h2 className="text-3xl font-serif font-bold mt-20 mb-8">Affiliations</h2>
          <ul className="space-y-4 text-lg">
            {experience.map((item) => (
              <li key={item.years} className="flex flex-col sm:flex-row sm:gap-8">
                <span className="w-32 shrink-0 tabular-nums">{item.years}</span>
                <span>
                  {item.role}, {item.org}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
};

export default ResearchSection;