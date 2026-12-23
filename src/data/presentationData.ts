// Edit all report content here. A null metric means "not yet verified".
// Reorder slides in "order", set visible: false, or omit a section to remove it.
// Photos: set image to a publicly accessible URL that does not require sign-in.
import type { PresentationData } from '../types'

const presentationData: PresentationData = {
  "order": [
    {
      "id": "cover",
      "visible": true
    },
    {
      "id": "opening",
      "visible": true
    },
    {
      "id": "overview",
      "visible": true
    },
    {
      "id": "numbers",
      "visible": true
    },
     {
      "id": "support",
      "visible": true
    },
    {
      "id": "projects",
      "visible": true
    },
   
    {
      "id": "systems",
      "visible": true
    },
   
    {
      "id": "roadmap",
      "visible": true
    },
   
    {
      "id": "closing",
      "visible": true
    }
  ],
  "missing": "[ADD VERIFIED METRIC]",
  "cover": {
    "department": "Computer Department",
    "title": "Bi-Yearly Accomplishment Report",
    "image": "https://i.ibb.co/27PR24Yh/dept-pic.jpg"
  },
  "opening": {
    "title": "Server / Network Team Report",
    "sub": "Bi-Yearly Accomplishment Report",
    "period": "July 1, 2026 - December 22, 2026"
  },
  "overview": {
    "title": "Our Team Members",
    "sub": "Computer Department Server Network Team Composition",
    "team": [
      
      {
        "name": "Benz Petallar",
        "image": "https://i.ibb.co/3yMfgWxn/benz.jpg"
      },
      {
        "name": "Marc Martin",
        "image": "https://i.ibb.co/ccqnKYC6/marc.jpg"
      },
      {
        "name": "Aser James Hubero",
        "image": "https://i.ibb.co/Csm0f8Pt/aser.jpg"
      },
      {
        "name": "Paolo Jhonzing Romero",
        "image": "https://i.ibb.co/r2QP4WCC/pao.jpg",
        "newMember": true
      },
      {
        "name": "Jorry Bontuyan Orola",
        "image": "https://i.ibb.co/7xy7NdNb/jorry.jpg",
        "newMember": true
      },
      {
        "name": "Ralph Emmerson Batoon",
        "image": "https://i.ibb.co/MyjCPC5v/bats.jpg",
        "tag": "MBEC BRO"
      },
      {
        "name": "Mark Nelson Koengchiat",
        "image": "https://i.ibb.co/S46mkRGK/shots.jpg",
        "tag": "MBEC BRO"
      }
    ]
  },
  "numbers": {
    "title": "By The Numbers",
    "items": [
      {
        "label": "Tickets Resolved",
        "value": 421
      },
      {
        "label": "Projects Completed",
        "value": 6
      },
      {
        "label": "Ongoing Projects",
        "value": 4
      },
      {
        "label": "Upcoming Projects",
        "value": 3
      }
    ]
  },

   "support": {
    "title": "Keeping Operations Running",
    "sub": "Closed Tickets according to Redmine AI",
    "categories": [
      {
        "name": "Theme",
        "v": 4
      },
      {
        "name": "Story",
        "v": 17
      },
      {
        "name": "Task",
        "v": 102
      },
      {
        "name": "Support",
        "v": 298
      }
    ],
    
    
  },
 
  "projects": {
    "title": "Project Highlights",
    "sub": "Turning Plans Into Progress",
    "items": [
      {
        "title": "Fiber Optics Training - Batch 1",
        "category": "Fiber Optics",
        
        "status": "DONE",
        "date": "June 22, 2026",
        "image": "https://i.ibb.co/JMZM9zd/DSC01730.jpg",

      },
      {
        "title": "Fiber Optics Training - Batch 2",
        "category": "Fiber Optics",
       
        "status": "DONE",
        "date": "December 2026",
        "image": "https://i.ibb.co/LDJJyChC/batch2.jpg",
        
      },
      {
        "title": "Visitor Center Completion",
        "category": "Facilities",
        "description": "Opening of the new Visitor Center",
        "status": "DONE",
        "date": "October 2, 2026",
        "image": "https://cms-imgp.jw-cdn.org/img/p/702026193/univ/art/702026193_univ_cnt_01_xl.jpg",
      }
    ]
  },
 
  "systems": {
    "title": "Ongoing Project",
    "sub": "Current Projects",
    "items": [
      ["Support for FAC Folder Structure"],
      ["MBEC"],
      ["Centralization Support"],
      ["Network Upgrade"]
    ]
  },
 
  "roadmap": {
    "title": "Upcoming Projects",
    "items": [
      {
        "title": "Remote Translation Office Visits (2027)"
      },
      {
        "title": "Setting Up Network Printers"
      },
      {
        "title": "Branch GPON Complete Implementation"
      }
    ]
  },
 
  "closing": {
    "title": "Thank You",
    "sub": "Computer Department",
    "translations": [
      {
        "language": "Cebuano",
        "phrase": "Daghang Salamat",
        "lang": "ceb"
      },
      {
        "language": "Iloko",
        "phrase": "Pagyamanan",
        "lang": "ilo"
      },
      {
        "language": "Tagalog",
        "phrase": "Salamat",
        "lang": "tl"
      },
      {
        "language": "English",
        "phrase": "Thank You",
        "lang": "en"
      },
      {
        "language": "Japanese",
        "phrase": "ありがとうございます",
        "lang": "ja"
      },
      {
        "language": "Chinese",
        "phrase": "谢谢",
        "lang": "zh"
      },
      {
        "language": "Korean",
        "phrase": "감사합니다",
        "lang": "ko"
      },
      {
        "language": "Spanish",
        "phrase": "Gracias",
        "lang": "es"
      },
      {
        "language": "French",
        "phrase": "Merci",
        "lang": "fr"
      },
      {
        "language": "German",
        "phrase": "Danke",
        "lang": "de"
      },
      {
        "language": "Portuguese",
        "phrase": "Obrigado / Obrigada",
        "lang": "pt"
      },
      {
        "language": "Indonesian",
        "phrase": "Terima kasih",
        "lang": "id"
      }
    ]
  }
}

export default presentationData
