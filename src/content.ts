/**
 * All portfolio copy lives here so components only handle layout.
 *
 * Accuracy rule: every claim below comes from the résumé, from the public
 * product sites, or from skills, roles, and results Clarke has supplied directly.
 * Platform figures (customer counts and the like) are attributed to the
 * product, never to Clarke; `contribution` and `outcome` are Clarke's own work.
 * Anything not supplied is left `undefined` and omitted — never invented.
 */
import ChainImg from "@/assets/projects/chain.webp";
import OverjoyImg from "@/assets/projects/overjoy.webp";
import LaunchPalImg from "@/assets/projects/launchpal.webp";
import CradlImg from "@/assets/projects/cradl.webp";
import ElmahImg from "@/assets/projects/elmah.webp";
import TalliaImg from "@/assets/projects/tallia.webp";
import QuepidImg from "@/assets/projects/quepid.webp";
import PromptLayerImg from "@/assets/projects/promptlayer.webp";
import SqlWatchImg from "@/assets/projects/sqlwatch.webp";
import TopconImg from "@/assets/projects/topcon-healthcare.png";
import DamaeImg from "@/assets/projects/damae-medical.png";
import ThorlabsImg from "@/assets/projects/thorlabs.png";

export const profile = {
  firstName: "Clarke",
  lastName: "Wallcraft",
  initials: "CW",
  title: "Senior C++ Software Developer",
  specialization: "Optical imaging & OCT",
  statement:
    "C++ developer with nine years in optical instrumentation, including four and a half years in medical imaging. I build Windows applications that stream OCT data, reconstruct B-scans, and control imaging hardware.",
  summary:
    "C++ developer with nine years in optical instrumentation, including four and a half years in medical imaging. Builds Windows applications that stream OCT data, reconstruct B-scans, and control imaging hardware. Cut 95th-percentile display delay from 84 to 42 ms on deepLive and recorded all 28,800 frames in a one-hour bench test.",
  location: "Colorado Springs, Colorado, United States",
  email: "clarkewallcraft@gmail.com",
  phone: "+1 (786) 496-3307",
  phoneHref: "tel:+17864963307",
  availability: undefined as string | undefined,
};

/** External profiles. `undefined` = not supplied yet (flagged in dev). */
export const links = {
  resume: "/resume",
  github: undefined as string | undefined,
  linkedin: undefined as string | undefined,
};

export const heroStats = [
  { value: "84->42 ms", label: "95th-percentile display delay", source: "deepLive" },
  { value: "28,800", label: "Recorded frames in a one-hour run", source: "deepLive" },
  { value: "100", label: "Startup restarts verified", source: "deepLive" },
  { value: "9 years", label: "Optical instrumentation experience", source: "Career" },
];

export type Annotation = { x: number; y: number; note: string };

export type Project = {
  title: string;
  category: string;
  link: string;
  image: string;
  /** The problem the product solves, in one line. */
  problem: string;
  /** What the product does, in one sentence. */
  summary?: string;
  /** Your personal contribution (renders when supplied). */
  contribution?: string;
  /** A result you can share (renders when supplied). */
  outcome?: string;
  /** Numbered notes pinned on the screenshot (percent coordinates). */
  annotations?: Annotation[];
};

export const featuredProjects: Project[] = [
  {
    title: "Swept-source OCT prototype",
    category: "Topcon Healthcare · C++17 · Qt",
    link: "https://topconhealthcare.com/",
    image: TopconImg,
    problem: "Research operators needed one application for acquisition, reconstruction, storage, and replay.",
    contribution:
      "Migrated a LabVIEW prototype to C++17, integrated digitizer and camera SDKs, and added a Qt interface for anterior-segment and retinal scans.",
    outcome: "Documented acquisition interfaces and failure states for the first IEC 62304 architecture review.",
  },
  {
    title: "deepLive line-field OCT",
    category: "DAMAE Medical · C++17 · OpenGL",
    link: "https://www.damae-medical.com/",
    image: DamaeImg,
    problem: "A handheld OCT system needed reliable live imaging and frame-perfect recording.",
    contribution:
      "Owned the acquisition-to-viewer data path, frame-grabber DMA lifecycle, recording queue, Qt viewer, and live 2D/3D texture display.",
    outcome: "Cut 95th-percentile display delay from 84 to 42 ms and verified all 28,800 frames in a one-hour run.",
  },
  {
    title: "Optical bench automation",
    category: "Thorlabs · C++ · Qt · Python",
    link: "https://www.thorlabs.com/",
    image: ThorlabsImg,
    problem: "Optical test benches needed coordinated camera capture and motorized stage movement.",
    contribution:
      "Built Windows tools in C++ and Qt, checked stage position before exposure, and added a device simulator with Python recovery tests.",
    outcome: "Added disconnect, motion timeout, and interrupted-scan tests to the CMake workflow.",
  },
];

export const moreProjects: Project[] = [];

/* ------------------------------------------------------------------ */
/* Case study — built only from the DAMAE Medical résumé entry. */
/* ------------------------------------------------------------------ */

export type DiagramNode =
  | "report"
  | "extract"
  | "api"
  | "workers"
  | "review"
  | "quality"
  | "dash"
  | "infra";

export type CaseStep = {
  id: string;
  label: string;
  /** Diagram nodes highlighted while this step is being read. */
  focus: DiagramNode[];
  body?: string;
  list?: string[];
  decisions?: { title: string; tradeoff: string }[];
  stats?: { value: string; label: string }[];
  headline?: string;
};

export const caseStudy = {
  eyebrow: "Case study · deepLive · DAMAE Medical · 2022 – 2023",
  title: "Streaming line-field OCT without dropping frames",
  /** Phrase inside `title` drawn in the accent italic. */
  titleAccent: "without dropping frames",
  lede: "A C++17 acquisition and display pipeline for a handheld line-field OCT system. Ordered recording stayed complete while a stalled live viewer skipped safely.",
  stack: [
    "C++17",
    "Qt 5.15",
    "OpenGL",
    "DMA",
    "Frame grabber SDK",
    "CMake",
    "Visual Studio",
    "MATLAB",
    "LabVIEW",
  ],
  steps: [
    {
      id: "problem",
      label: "Problem",
      focus: ["report", "review"],
      body: "The acquisition board delivered frames continuously, while the Qt viewer and recorder consumed them at different speeds. A stalled preview could not be allowed to interrupt the complete ordered recording.",
    },
    {
      id: "constraints",
      label: "Constraints",
      focus: ["extract", "workers", "quality"],
      list: [
        "Frame handles had to stay valid only until every reader finished.",
        "Recording had to remain ordered and match board counters.",
        "Contrast conversion had to keep the live viewer responsive.",
      ],
    },
    {
      id: "decisions",
      label: "Key decisions",
      focus: ["extract", "api", "workers", "review", "infra"],
      decisions: [
        {
          title: "Preallocated DMA buffers",
          tradeoff:
            "Wrapped the frame grabber SDK in C++17 and preallocated 16 buffers. Frame handles moved between threads, and each buffer returned to the driver only after its final reader finished.",
        },
        {
          title: "Independent live and recording paths",
          tradeoff:
            "Separated the ordered recording queue from the live preview so the viewer could skip ahead without disturbing capture or storage.",
        },
        {
          title: "Contrast conversion in OpenGL",
          tradeoff:
            "Moved 16-bit grayscale conversion into a shader, eliminating a frame copy and reducing 95th-percentile display delay on the same replay.",
        },
        {
          title: "Hardware timing verification",
          tradeoff:
            "Compared acquisition logs with oscilloscope traces and corrected the C++ startup sequence before validating 100 restarts.",
        },
      ],
    },
    {
      id: "evaluation",
      label: "Evaluation",
      focus: ["extract", "quality", "review"],
      body: "Accuracy criteria were set with agronomists. Reviewers’ corrections became release tests for misread handwritten plot IDs and inconsistent yield units.",
      stats: [
        { value: "28,800", label: "frames recorded in a 60-minute run" },
        { value: "42 ms", label: "95th-percentile display delay" },
        { value: "100", label: "startup restarts verified" },
      ],
    },
    {
      id: "outcome",
      label: "Outcome",
      focus: ["dash", "workers", "infra"],
      headline: "42 ms",
      body: "95th-percentile display delay on the 10-minute replay, down from 84 ms. The separate recording path matched all 28,800 frames to board counters during a 60-minute run at 8 frames per second.",
    },
    {
      id: "lessons",
      label: "Lessons",
      focus: ["report", "extract", "api", "workers", "review", "quality", "dash", "infra"],
      list: [
        "Keep live preview and durable recording separate until frame ownership is explicit.",
        "Preallocate hardware buffers and return them only after every reader has finished.",
        "Measure display delay from frame completion rather than from a later UI update.",
        "Use board counters and hardware timing traces to verify acquisition and startup behavior.",
      ],
    },
  ] as CaseStep[],
};

/* ------------------------------------------------------------------ */
/* Experience                                                          */
/* ------------------------------------------------------------------ */

export const experiences = [
  {
    company: "Topcon Healthcare",
    role: "Senior C++ Software Engineer, Ophthalmic Imaging",
    location: "Remote from Colorado Springs, Colorado, United States",
    period: "Jan 2024 – Oct 2026",
    start: "2024",
    oneLine: "Migrating a swept-source OCT research prototype to C++17, with Qt acquisition controls and hardware-integrated reconstruction.",
    metrics: ["C++17 migration", "IEC 62304 traceability", "Swept-source OCT"],
    tech: ["C++17", "Qt", "OpenGL", "CMake", "MATLAB", "LabVIEW", "FFT", "FPGA"],
    highlights: [
      "Led the migration of a swept-source OCT research prototype from LabVIEW to C++17. Mapped virtual instruments to acquisition, reconstruction, storage, and Qt viewer modules for the first IEC 62304 architecture review.",
      "Built one Qt interface for anterior-segment and retinal scans, including scan pattern selection, diopter correction, and pupil alignment.",
      "Integrated the digitizer, pupil camera, and motorized focus stage through vendor SDKs. Aligned galvo motion with B-scan and volume boundaries with the FPGA engineer.",
      "Ported MATLAB dispersion compensation and FFT routines to C++ for live B-scans. Traced a doubled edge in reverse sweeps to a shared calibration table and verified the fix with separate k-space maps.",
      "Designed a scan format pairing raw interferograms with reconstructed images, subject and scan IDs, timestamps, and device settings, including offline replay.",
      "Linked acquisition requirements to fault-injection tests and build records under IEC 62304.",
    ],
  },
  {
    company: "DAMAE Medical",
    role: "C++ Software Developer, deepLive",
    location: "Remote from Colorado Springs, Colorado, United States",
    period: "Jul 2022 – Dec 2023",
    start: "2022",
    oneLine: "Owned the acquisition-to-viewer data path for a handheld line-field confocal OCT system.",
    metrics: ["84 to 42 ms display delay", "28,800 frames recorded", "100 startup restarts"],
    tech: ["C++17", "Qt 5.15", "OpenGL", "DMA", "MATLAB", "Frame grabbers"],
    highlights: [
      "Wrapped the frame grabber SDK in C++17 and preallocated 16 DMA buffers, passing frame handles between threads with explicit reader lifetime.",
      "Separated ordered recording from live preview and matched all 28,800 frames to board counters in a 60-minute run.",
      "Profiled contrast adjustments in Visual Studio and moved 16-bit conversion into an OpenGL shader, reducing 95th-percentile display delay from 84 to 42 ms.",
      "Built a Qt 5.15 viewer with alternating textures for live 2D images and a volume texture for 3D stacks.",
      "Compared acquisition logs with oscilloscope traces and changed the C++ startup sequence, verified over 100 restarts.",
      "Wrote a C++ reference for four-phase signal extraction and checked it against MATLAB on 30 recordings.",
    ],
  },
  {
    company: "Thorlabs",
    role: "C++ Software Engineer, Optical Instrumentation",
    location: "Remote from Colorado Springs, Colorado, United States",
    period: "Jan 2018 – Jun 2022",
    start: "2018",
    oneLine: "Windows tools coordinating motorized stages and camera capture on optical test benches.",
    metrics: ["C++ / Qt tools", "Python regression tests", "CMake workflow"],
    tech: ["C++", "Qt", "Python", "CMake", "Camera capture", "Motion control"],
    highlights: [
      "Developed Windows tools in C++ and Qt to coordinate motorized translation stages and camera capture on optical test benches.",
      "Checked stage position before exposure to keep frames aligned with commanded positions.",
      "Built a device simulator and Python regression tests for disconnects, motion timeouts, and interrupted scans.",
      "Integrated the tests into the CMake build workflow so recovery logic could be checked without physical equipment.",
    ],
  },
];

export const education = {
  degree: "Bachelor of Science in Computer Science",
  school: "University of Colorado Boulder",
  location: undefined as string | undefined,
  year: "2017",
  period: "2017",
  note: undefined as string | undefined,
};

export const professionalDevelopment: { name: string; provider: string; period: string }[] = [];

export const skillCategories = [
  {
    category: "Desktop development",
    skills: ["C++17", "Qt 5.15", "OpenGL", "Windows", "CMake", "Visual Studio", "Multithreading"],
  },
  {
    category: "OCT signal processing",
    skills: ["Swept-source OCT", "Line-field confocal OCT", "k-space resampling", "FFT", "Dispersion compensation", "2D/3D visualization"],
  },
  {
    category: "Hardware integration",
    skills: ["C/C++ SDKs", "Digitizers", "Frame grabbers", "DMA", "Line-scan cameras", "Galvanometer scanners", "Motion control", "FPGA timing diagnostics"],
  },
  {
    category: "Verification",
    skills: ["LabVIEW", "MATLAB", "Python", "Scan replay", "Fault injection", "IEC 62304 traceability"],
  },
];

/** Titles and descriptions are unique per URL. Home copy matches index.html. */
export const pageMeta = {
  home: {
    title: "Clarke Wallcraft: Senior C++ Software Developer",
    description:
      "Clarke Wallcraft, senior C++ software developer in Colorado Springs specializing in OCT imaging, Qt applications, hardware integration, and signal processing.",
  },
  resume: {
    title: "Clarke Wallcraft: Résumé",
    description:
      "Résumé of Clarke Wallcraft, senior C++ software developer in Colorado Springs. OCT, optical instrumentation, C++17, Qt, hardware integration, and verification experience.",
  },
  notFound: {
    title: "Page not found: Clarke Wallcraft",
    description: "This address is not a page on Clarke Wallcraft's portfolio.",
  },
};

export const navItems = [
  { label: "Projects", id: "work" },
  { label: "Case study", id: "case-study" },
  { label: "Experience", id: "experience" },
  { label: "Contact", id: "contact" },
];
