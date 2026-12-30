/* =====================================================================
   SEMUA TEKS, LINK, DAN PENGALAMAN ADA DI FILE INI.
   Cukup ubah teks di antara tanda kutip "...". Jangan hapus tanda koma,
   kurung siku [ ], atau kurung kurawal { }.
   ===================================================================== */

window.SITE_CONTENT = {
  name: "Sandra Viona",

  /* Label menu. "id" harus sama dengan id section di index.html. */
  nav: [
    { id: "home", label: "Home" },
    { id: "about", label: "About" },
    { id: "experience", label: "Experience" },
    { id: "skills", label: "Skills" },
    { id: "education", label: "Education" },
    { id: "projects", label: "HR Learning & Projects" },
    { id: "certifications", label: "Certifications & Training" },
    { id: "insights", label: "Insights" },
    { id: "contact", label: "Contact" }
  ],

  home: {
    eyebrow: "Human Resources · Internship",
    valueProposition:
      "Management undergraduate focused on structured administration, clear communication, and reliable people coordination",
    primaryButton: "Contact Me",
    secondaryButton: "LinkedIn"
  },

  about: {
    label: "About",
    heading: "Organized, communicative, and ready to support people operations.",
    /* Tiap baris "..." menjadi satu paragraf. */
    paragraphs: [
      "I am an undergraduate Management student at Universitas Bina Sarana Informatika (2024 - Present), based in Bekasi, Indonesia, aiming to start my career in Human Resources through an internship or entry level role.",
      "Through student association leadership and campus event volunteering, I have built hands-on habits in document archiving, data verification, external coordination, and calm problem-solving on the ground."
    ],
    photo: {
      /* Tanda # pada nama file harus ditulis %23. */
      src: "assets/images/profil-sandra-%232.jpg",
      alt: "Formal portrait of Sandra Viona",
      placeholder: "Formal portrait placeholder"
    }
  },

  experience: {
    label: "Experience",
    heading: "Organizational & Volunteer Work",
    items: [
      {
        role: "Secretary",
        organization: "Management Student Association (Himpunan Mahasiswa Manajemen)",
        period: "Feb 2025 - Jan 2026",
        context: "Managed ongoing administrative records and internal documentation for the student association.",
        action: "Organized digital and physical archives for official letters and proposals, and documented meeting records.",
        outcome: "Maintained neat, accessible administrative records to support consistent organizational operations."
      },
      {
        role: "Public Relations",
        organization: "Company Visit to PT Sari Roti (Management Student Association)",
        period: "Sep 2026",
        context: "Coordinated external arrangements between the student association and the host company for an official visit.",
        action: "Handled permit correspondence, scheduling, and technical coordination with company representatives, and managed package distribution to members.",
        outcome: "Supported smooth communication and organized execution of the company visit from preparation through distribution."
      },
      {
        role: "Volunteer, New Student Flow & Coordination Division",
        organization: "SEMOT UBSI",
        period: "Sep 2026",
        context: "Assisted with large scale onboarding operations for incoming university students.",
        action: "Directed arrival flow, registration, and seating arrangements while addressing on site issues as they came up.",
        outcome: "Kept participant movement orderly and helped resolve field disruptions promptly during the event."
      },
      {
        role: "Volunteer, Registration & Administration Division",
        organization: "BSI Flash",
        period: "Nov 2025",
        context: "Supported tournament administration across volleyball, basketball, and futsal categories.",
        action: "Managed participant registration and verified required documents, payment proofs, and identity cards.",
        outcome: "Ensured registration entries were checked and properly documented ahead of the competition."
      }
    ]
  },

  skills: {
    label: "Skills",
    heading: "Practical Capabilities",
    groups: [
      {
        title: "Hard Skills",
        items: [
          "Document Management & Archiving",
          "Data Entry & Verification",
          "Microsoft Office",
          "Google Workspace",
          "Canva"
        ]
      },
      {
        title: "Soft Skills",
        items: [
          "External Communication & Coordination",
          "Time Management & Attention to Detail",
          "On Site Problem Solving"
        ]
      }
    ]
  },

  education: {
    label: "Education",
    items: [
      {
        title: "Bachelor of Management (S1 Manajemen)",
        organization: "Universitas Bina Sarana Informatika",
        period: "2024 - Present",
        location: "Bekasi, Indonesia"
      }
    ]
  },

  /* ---------------------------------------------------------------------
     TIGA SECTION BERIKUT MASIH KOSONG.
     Selama "items" kosong, halaman menampilkan teks "placeholder".
     Untuk mengisi, tambahkan data di dalam items: [ ], contohnya:

       items: [
         {
           title: "Judul sertifikat / proyek / tulisan",
           organization: "Penyelenggara",
           period: "Jan 2027",
           description: "Penjelasan singkat.",
           link: { label: "View certificate", url: "https://..." }
         }
       ]

     Hanya "title" yang wajib. Baris lain boleh dihapus.
     --------------------------------------------------------------------- */
  projects: {
    label: "HR Learning & Projects",
    placeholder: "-",
    items: []
  },

  certifications: {
    label: "Certifications & Training",
    placeholder: "-",
    items: []
  },

  insights: {
    label: "Insights",
    placeholder: "-",
    items: []
  },

  contact: {
    label: "Contact",
    heading: "Let’s connect.",
    intro:
      "Open to Human Resources internship and entry-level opportunities, as well as academic or professional discussions.",
    email: { label: "Email", address: "sandraworkspace16@gmail.com" },
    linkedin: {
      label: "LinkedIn",
      text: "linkedin.com/in/sandra-viona-789451397",
      url: "https://linkedin.com/in/sandra-viona-789451397"
    },
    location: { label: "Location", text: "Bekasi, Indonesia" },
    cv: {
      button: "Download CV",
      file: "assets/cv-sandra-viona.pdf",
      /* Muncul otomatis hanya selama file CV belum di-upload. */
      missingNote: "CV available on request by email."
    }
  },

  footer: {
    copyright: "© Sandra Viona",
    location: "Bekasi, Indonesia"
  },

  /* Teks kecil pada tombol dan untuk pembaca layar (screen reader). */
  ui: {
    skipLink: "Skip to content",
    menu: "Menu",
    close: "Close",
    openMenu: "Open navigation menu",
    closeMenu: "Close navigation menu",
    navLabel: "Main navigation",
    context: "Context",
    action: "Action",
    outcome: "Outcome",
    copyEmail: "Copy Email",
    copied: "Copied",
    copyFailed: "Press Ctrl+C to copy",
    newTab: "(opens in a new tab)"
  }
};
