// PART 1 - SUBJECT GENERATION
const subjects = {
    Science: [
        "Mathematics", "English Language", "Biology", "Physics", 
        "Chemistry", "Civic Education", "Economics", "Geography", "Agricultural Science"
    ],
    Arts: [
        "Mathematics", "English Language", "Literature in English", "Government", 
        "History", "Christian Religious Studies", "Civic Education", "Economics", "Yoruba"
    ],
    Commercial: [
        "Mathematics", "English Language", "Financial Accounting", "Commerce", 
        "Economics", "Book Keeping", "Marketing", "Civic Education", "Geography"
    ]
};

// Wait until the page loads
document.addEventListener("DOMContentLoaded", () => {
    const department = document.getElementById("department");
    const subjectTable = document.getElementById("subjectTable");

    // Generate subjects automatically
    department.addEventListener("change", () => {
        const selectedDepartment = department.value;
        subjectTable.innerHTML = "";

        if (!subjects[selectedDepartment]) return;

        subjects[selectedDepartment].forEach(subject => {
            const row = document.createElement("tr");
            row.innerHTML = `
                <td>${subject}</td>
                <td>
                    <input type="number" class="input-score ca-score" min="0" max="40" placeholder="0">
                </td>
                <td>
                    <input type="number" class="input-score exam-score" min="0" max="60" placeholder="0">
                </td>
                <td>
                    <input type="text" class="output-box total-score" readonly>
                </td>
                <td>
                    <input type="text" class="output-box grade" readonly>
                </td>
            `;
            subjectTable.appendChild(row);
        });
    });
});

// PART 2 - CALCULATE TOTAL AND GRADE
function getGrade(score) {
    if (score >= 70) return "A";
    else if (score >= 60) return "B";
    else if (score >= 50) return "C";
    else if (score >= 40) return "D";
    else return "F";
}

// Calculate Total and Grade Automatically
document.addEventListener("input", function(event) {
    if (
        event.target.classList.contains("ca-score") ||
        event.target.classList.contains("exam-score")
    ) {
        const row = event.target.closest("tr");
        const ca = row.querySelector(".ca-score");
        const exam = row.querySelector(".exam-score");
        const total = row.querySelector(".total-score");
        const grade = row.querySelector(".grade");

        let caScore = Number(ca.value) || 0;
        let examScore = Number(exam.value) || 0;

        // Prevent entering more than maximum score
        if (caScore > 40) {
            alert("CA Score cannot be greater than 40.");
            ca.value = 40;
            caScore = 40;
        }
        if (examScore > 60) {
            alert("Exam Score cannot be greater than 60.");
            exam.value = 60;
            examScore = 60;
        }

        const totalScore = caScore + examScore;
        total.value = totalScore;
        grade.value = getGrade(totalScore);
    }
});

// PART 3 - GENERATE REPORT SHEET
const form = document.querySelector("#gradingForm");

form.addEventListener("submit", function (e) {
    e.preventDefault();

    const school = document.querySelector("h1").textContent;
    const name = document.getElementById("name").value.trim();
    const admission = document.getElementById("admission").value.trim();
    const studentClass = document.getElementById("class").value;
    const department = document.getElementById("department").value;
    const term = document.getElementById("term").value;
    const session = document.getElementById("session").value.trim();

    if (!name || !admission || !studentClass || !department || !term || !session) {
        alert("Please complete all student information.");
        return;
    }

    const rows = document.querySelectorAll("#subjectTable tr");
    if (rows.length === 0) {
        alert("Please select a department and input grades first.");
        return;
    }

    let totalScore = 0;
    let htmlRows = "";

    rows.forEach(row => {
        // FIXED: Restored row.cells[0].textContent to ensure subject names load properly
        const subject = row.cells[0].textContent;
        const ca = Number(row.querySelector(".ca-score").value) || 0;
        const exam = Number(row.querySelector(".exam-score").value) || 0;
        const total = Number(row.querySelector(".total-score").value) || 0;
        const grade = row.querySelector(".grade").value || "F";

        totalScore += total;

        htmlRows += `
        <tr>
            <td>${subject}</td>
            <td>${ca}</td>
            <td>${exam}</td>
            <td>${total}</td>
            <td>${grade}</td>
        </tr>
        `;
    });

    const percentage = ((totalScore / (rows.length * 100)) * 100).toFixed(2);

    let remark = "";
    if (percentage >= 70) remark = "Excellent Performance! Keep it up.";
    else if (percentage >= 60) remark = "Very Good Performance.";
    else if (percentage >= 50) remark = "Good Performance.";
    else if (percentage >= 40) remark = "Fair Performance. You can do better.";
    else remark = "Poor Performance. Work harder.";
    
    const report = document.getElementById("reportSheet");

    // Creates an isolated area for the report sheet content
    report.innerHTML = `
        <div id="printableReportArea" style="padding:15px; background:#fff;">
            <h4 style="text-align:center; margin-top:10px;">STUDENT REPORT SHEET</h4>
            <h1 style="text-align:center; color:#5C4033; font-size:24px;">${school}</h1>
            <hr>
            <p><strong>Student Name:</strong> ${name}</p>
            <p><strong>Admission No:</strong> ${admission}</p>
            <p><strong>Class:</strong> ${studentClass}</p>
            <p><strong>Department:</strong> ${department}</p>
            <p><strong>Term:</strong> ${term}</p>
            <p><strong>Academic Session:</strong> ${session}</p>
            
            <table border="1" cellspacing="0" cellpadding="8" width="100%" style="margin-top:15px; border-collapse:collapse; text-align:center;">
                <tr style="background-color:#5C4033; color:white;">
                    <th>Subject</th>
                    <th>CA</th>
                    <th>Exam</th>
                    <th>Total</th>
                    <th>Grade</th>
                </tr>
                ${htmlRows}
            </table>
            <br>
            <p><strong>Percentage:</strong> ${percentage}%</p>
            <p><strong>Principal's Remark:</strong> ${remark}</p>
            <br><br>
            <p>___________________________<br>Principal's Signature</p>
        </div>
    `; 

    // Create a container for our mobile-friendly actions
    const buttonContainer = document.createElement("div");
    buttonContainer.style.marginTop = "20px";
    buttonContainer.style.display = "flex";
    buttonContainer.style.gap = "10px";

    // 1. NEW PHONE-FRIENDLY DOWNLOAD BUTTON
    const downloadButton = document.createElement("button");
    downloadButton.textContent = "Download Report";
    downloadButton.className = "submit-button";
    downloadButton.style.backgroundColor = "#2e7d32"; 
    downloadButton.style.color = "white";
    downloadButton.style.padding = "10px";
    downloadButton.style.border = "none";
    downloadButton.style.borderRadius = "4px";
    downloadButton.style.cursor = "pointer";
    
    downloadButton.onclick = function () {
        const reportContent = document.getElementById("printableReportArea").innerHTML;
        const completeHtml = `
            <!DOCTYPE html>
            <html>
            <head>
                <title>Report Sheet - ${name}</title>
                <style>
                    body { font-family: Arial, sans-serif; padding: 20px; color: #333; }
                    table { width: 100%; border-collapse: collapse; margin-top: 15px; text-align: center; }
                    th, td { border: 1px solid #ddd; padding: 8px; }
                    th { background-color: #5C4033; color: white; }
                </style>
            </head>
            <body>
                ${reportContent}
            </body>
            </html>
        `;
        
        const blob = new Blob([completeHtml], { type: "text/html" });
        const link = document.createElement("a");
        link.href = URL.createObjectURL(blob);
        link.download = `Report_${admission || 'Student'}.html`;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    };

    // 2. LAPTOP PRINT BUTTON (Kept for desktop compatibility)
    const printButton = document.createElement("button");
    printButton.textContent = "Print Result";
    printButton.className = "submit-button";
    printButton.style.padding = "10px";
    printButton.style.cursor = "pointer";
    
    printButton.onclick = function () {
        window.print();
    };

    // Append both buttons to the container
    buttonContainer.appendChild(downloadButton);
    buttonContainer.appendChild(printButton);
    
    // Put the buttons container at the bottom of the report
    report.appendChild(buttonContainer);

    // Show it and scroll smoothly
    report.style.display = "block";
    report.scrollIntoView({
        behavior: "smooth"
    });
});
