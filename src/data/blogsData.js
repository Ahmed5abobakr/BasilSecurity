import cctvImg from "../pages/low-voltage/cctv-system.webp";
import accessControlImg from "../pages/low-voltage/access-control-2.webp";
import fireAlarmImg from "../pages/low-voltage/fire-alarm.webp";
import smartHomeImg from "../pages/low-voltage/smart-home-1-1.webp";
import cyberSecurityImg from "../pages/low-voltage/cyber-security-1.webp";
import itSolutionsImg from "../pages/low-voltage/It-Solutions-1.jpg";




const blogsData = [
  {
    id: "cctv",
    title: "CCTV System",
    excerpt: "Advanced CCTV surveillance solutions.",
    image: cctvImg,
    path: "/low-voltage/cctv",
  },
  {
    id: "access-control",
    title: "Access Control Systems",
    image: accessControlImg,
    excerpt: "Control who enters your building.",
    content: "Everything about access control solutions...",
    path: "/low-voltage/access-control"
  },
  {
    id: "fire-alarm",
    title: "Fire Alarm Systems",
    image: fireAlarmImg,
    excerpt: "Protect your building from fire risks.",
    content: "How fire alarm systems protect buildings...",
    path: "/low-voltage/fire-alarm"
  },
  {
    id: "smart-home",
    title: "Smart Home Solutions",
    image: smartHomeImg,
    excerpt: "Modern smart home technologies.",
    content: "Smart home and automation technologies...",
    path: "/low-voltage/smart-home"
  },
  {
    id: "cyber-security",
    title: "Cyber security",
    image: cyberSecurityImg,
    excerpt: "Keep your systems running smoothly.",
    content: "Professional maintenance for security systems...",
    path: "/low-voltage/cyber-security"
  },
  {
    id: "It-Solutions",
    title: "Network and infrastructure",
    image: itSolutionsImg,
    excerpt: "We provide integrated services.",
    content: "Why structured cabling is important...",
    path: "/low-voltage/it-solution"
  }
];

export default blogsData;
