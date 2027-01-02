export interface PortfolioSection {
  id: string;
  title: string;
  items: string[];
}

export const sections: PortfolioSection[] = [
  {
    id: "about",
    title: "About",
    items: [
      "Hi, I'm Yashi! I'm a Computer Science major in Virginia Tech's Honors College with aspirations of becoming a Forward Deployed Engineer. I'm interested in the field because it brings together two of my biggest interests: software engineering and artificial intelligence.",
      "What I love most about computer science is being able to build things that make a difference in people's lives, whether that means solving an everyday inconvenience my friends and I face or tackling a problem that affects society on a much larger scale.",
      "Outside of the classroom, I serve as the Executive GA Training Chair for Model United Nations at Virginia Tech. I'm also involved in the Honors Residential Commons and the Association of Women in Computing.",
      "In my free time, you'll probably find me working on a personal project, going to a concert, trying out a new café, or taking way too many pictures. I also love shopping, experimenting with makeup, spending time with my friends and family, and catching a good sunset whenever I can!",
    ],
  },
  {
    id: "education",
    title: "Education",
    items: [
      "B.S. in Computer Science at Virginia Tech, Blacksburg, VA · Expected May 2029",
      "Honors: Honors College at Virginia Tech, Calhoun ’79 Honors Scholarship.",
      "My coursework includes software design, data structures, computer organization, calculus, linear algebra, and discrete mathematics.",
    ],
  },
  {
    id: "experience",
    title: "Experience",
    items: [
      "Executive GA Training Chair at Model United Nations at Virginia Tech · July 2026 – Present",
      "As a member of the travel team, I compete at conferences across the North American collegiate circuit, earning a Verbal Commendation at ARCHMUN ’25.",
      "I lead weekly general body meetings and facilitate three to four training sessions each month, helping new members develop their public speaking, debate, and negotiation skills through simulated General Assembly committees.",
      "I also conduct interviews and run mock conferences during recruitment, while working with the executive board to restructure both the travel team and the broader organization.",

      "DataPups Early ID Career Summit at Datadog · June 2026",
      "I was selected as one of 30 participants from a pool of over 1,000 applicants to explore software engineering and AI at Datadog.",
      "Through conversations with engineers and interns, I learned about Datadog’s engineering culture, incident response practices, and the integration of AI into everyday development workflows. A live demonstration of Bits AI gave me a closer look at how AI agents help engineers solve real-world problems.",
      "In a collaborative design workshop, I helped reimagine a social media app’s wireframe as a Pinterest-inspired fashion forum, combining my interests in technology, design, and fashion.",

      "Software Engineering Intern at HumanityAI · August 2024 – June 2025",
      "I integrated the ChatGPT API into a Python application built with Flask and managed a MongoDB database for client inquiries.",
      "I also designed and launched a responsive website using Express.js and HTML, increasing website traffic by 55% and helping onboard new clients.",
    ],
  },
  {
    id: "research",
    title: "Research",
    items: [
      "Student Researcher at Virginia Tech’s Department of Computer Science · January – June 2026",
      "Through the First-Year Fralin Undergraduate Research Program, I explored learning-augmented algorithms and how machine learning could make triangle counting more efficient in graphs with over 10,000 nodes.",
      "I trained multilayer perceptrons and Transformers to predict how many triangles each edge belongs to, using information about its surrounding graph structure. I also developed Python tools to preprocess data, train models, and evaluate their predictions.",

      "Preventing Remote Cyberattacks on Electric and Gas-Powered Vehicles · October 2024",
      "As an independent researcher at the New Jersey Cybersecurity and Communications Integration Cell, I explored the security of wireless authentication systems in modern vehicles.",
      "I co-authored a research paper examining whether rolling codes in key fobs could help prevent relay attacks on electric and gas-powered vehicles.",
    ],
  },
  {
    id: "projects",
    title: "Projects",
    items: [
      "Triangle Oracle",
      "As part of my undergraduate research at Virginia Tech, I built a machine learning pipeline to estimate how many triangles an edge participates in within a large graph.",
      "Using Python and PyTorch, I developed and compared a multilayer perceptron and an Edge Neighborhood Transformer Encoder to explore how different model architectures capture relationships between neighboring nodes.",
      "https://github.com/yashibajpai/triangle_oracle",

      "The Data Behind Beauty",
      "Combining my interest in makeup with my background in computer science, I explored what cosmetic product data could reveal about the beauty industry.",
      "I cleaned and analyzed a cosmetics dataset to explore pricing patterns across brands and product categories, then trained and compared machine learning models to predict product prices.",
      "I built an interactive website using Flask to present my findings, visualizations, and model performance in an accessible format.",
    ],
  },
  {
    id: "skills",
    title: "Skills",
    items: [
      "Languages · Python, Java, JavaScript, HTML, CSS, C++, SQL, MQL",
      "Data and machine learning · NumPy, pandas, TensorFlow, PyTorch",
      "Web development and databases · React, Node.js, Express.js, Flask, MongoDB, MySQL",
      "Tools · Git, Claude Code, GitHub Copilot, Kali Linux, Postman, Wireshark",
      "Data Analytics Certificate · County College of Morris, May 2025",
    ],
  },
  {
    id: "contact",
    title: "Contact",
    items: [
      "yashi.bajpai@gmail.com",
      "https://www.linkedin.com/in/yashi-bajpai/",
      "https://github.com/yashibajpai",
    ],
  },
];
