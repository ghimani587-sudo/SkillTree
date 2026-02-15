// Function to handle Mermaid rendering
mermaid.initialize({ startOnLoad: false, theme: 'forest' });

async function generateTree() {
    const career = document.getElementById('careerInput').value.toLowerCase().trim();
    const container = document.getElementById('tree-viewer');
    const target = document.getElementById('mermaid-output');

    if (!career) return alert("Please enter a profession!");

    let roadmap = "";

    // 100% Accurate Career Database
    const data = {
        "ias": `graph TD
            Start[UPSC Aspirant] --> Grad(Graduation)
            Grad --> Pre{Prelims Exam}
            Pre -->|Qualified| Mains{Mains Exam}
            Mains -->|Qualified| Int[Personality Interview]
            Int --> Training[LBSNAA Training]
            Training --> Goal((IAS Officer))
            style Pre fill:#ff9f43,color:#fff
            style Mains fill:#ff9f43,color:#fff
            style Goal fill:#28c76f,color:#fff`,

        "doctor": `graph TD
            Start[Class 12th PCB] --> NEET{NEET UG Exam}
            NEET -->|Rank| MBBS[MBBS - 5.5 Years]
            MBBS --> Intern[1 Year Internship]
            Intern --> PG{NEET PG / NEXT}
            PG --> Special[MD/MS Specialization]
            Special --> Goal((Specialist Doctor))
            style NEET fill:#ff9f43,color:#fff
            style PG fill:#ff9f43,color:#fff
            style Goal fill:#28c76f,color:#fff`,

        "engineer": `graph TD
            Start[Class 12th PCM] --> JEE{JEE Mains/Adv}
            JEE --> BTech[B.Tech Degree]
            BTech --> Core(Skill Specialization)
            Core --> GATE{GATE / Placements}
            GATE --> Job[Software/Core Engineer]
            Job --> Goal((Senior Engineer))
            style JEE fill:#ff9f43,color:#fff
            style GATE fill:#ff9f43,color:#fff`,

        "ca": `graph TD
            Start[Class 12th] --> Found{CA Foundation}
            Found --> Inter{CA Intermediate}
            Inter --> Art[Articleship - 3 Yrs]
            Art --> Final{CA Final Exam}
            Final --> Goal((Chartered Accountant))
            style Found fill:#ff9f43,color:#fff
            style Inter fill:#ff9f43,color:#fff
            style Final fill:#ff9f43,color:#fff`
    };

    // Logic to select data or show generic
    if (data[career]) {
        roadmap = data[career];
    } else {
        roadmap = `graph TD
            Start[${career.toUpperCase()}] --> Found(Foundation)
            Found --> Exam{Entrance/Eligibility}
            Exam --> Training[Professional Training]
            Training --> Goal((Success))
            style Exam fill:#ff9f43,color:#fff`;
    }

    // Rendering the Tree
    container.style.display = "block";
    target.removeAttribute('data-processed');
    target.innerHTML = roadmap;
    
    await mermaid.run({ nodes: [target] });
}