/* ============================================================
   AI Research and Report Writing Assistant — Main Script
   ============================================================
   This file handles:
     1. Mobile navigation toggle
     2. Active nav-link highlighting
     3. Research form validation & sample report generation
     4. Contact form validation & submission feedback
   ============================================================ */

/* ─────────────────────────────────────────
   1. Mobile Navigation Toggle
   ───────────────────────────────────────── */
document.addEventListener("DOMContentLoaded", function () {

  const hamburger = document.getElementById("hamburger");
  const navLinks  = document.getElementById("nav-links");

  // Toggle the mobile menu open/closed when the hamburger icon is clicked
  if (hamburger && navLinks) {
    hamburger.addEventListener("click", function () {
      navLinks.classList.toggle("open");
      // Accessibility: update aria-expanded attribute
      const isOpen = navLinks.classList.contains("open");
      hamburger.setAttribute("aria-expanded", isOpen);
    });

    // Close the mobile menu if the user clicks a link
    navLinks.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        navLinks.classList.remove("open");
        hamburger.setAttribute("aria-expanded", "false");
      });
    });
  }

  /* ─────────────────────────────────────────
     2. Highlight Active Navigation Link
     ───────────────────────────────────────── */
  // Get the current page filename (e.g. "research.html")
  const currentPage = window.location.pathname.split("/").pop() || "index.html";

  document.querySelectorAll(".nav-links a").forEach(function (link) {
    const linkPage = link.getAttribute("href");
    if (linkPage === currentPage) {
      link.classList.add("active");
    }
  });

  /* ─────────────────────────────────────────
     3. Research Form — Validation & Report Generation
     ───────────────────────────────────────── */
  const researchForm   = document.getElementById("research-form");
  const reportOutput   = document.getElementById("report-output");
  const generateBtn    = document.getElementById("generate-btn");

  if (researchForm) {
    researchForm.addEventListener("submit", function (e) {
      e.preventDefault(); // Prevent actual page reload

      // Read form values
      const topic     = document.getElementById("topic").value.trim();
      const subject   = document.getElementById("subject").value.trim();
      const wordCount = document.getElementById("word-count").value.trim();
      const reportType = document.getElementById("report-type").value;

      // Simple validation: ensure all fields are filled
      let isValid = true;

      if (!topic) {
        showFieldError("topic-error", "Please enter a research topic.");
        isValid = false;
      } else {
        hideFieldError("topic-error");
      }

      if (!subject) {
        showFieldError("subject-error", "Please enter a subject.");
        isValid = false;
      } else {
        hideFieldError("subject-error");
      }

      if (!wordCount || isNaN(wordCount) || Number(wordCount) < 100) {
        showFieldError("wordcount-error", "Please enter a valid word count (minimum 100).");
        isValid = false;
      } else {
        hideFieldError("wordcount-error");
      }

      if (!reportType) {
        showFieldError("reporttype-error", "Please select a report type.");
        isValid = false;
      } else {
        hideFieldError("reporttype-error");
      }

      if (!isValid) return;

      // Show a "Generating…" state on the button
      generateBtn.disabled = true;
      generateBtn.innerHTML = '<span class="spinner"></span> Generating…';

      // Simulate a short AI processing delay (1.5 seconds) then show the report
      setTimeout(function () {
        displaySampleReport(topic, subject, wordCount, reportType);
        generateBtn.disabled = false;
        generateBtn.textContent = "Generate Report";

        // Smoothly scroll down to the report
        reportOutput.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 1500);
    });
  }

  /* ─────────────────────────────────────────
     4. Contact Form — Validation & Feedback
     ───────────────────────────────────────── */
  const contactForm = document.getElementById("contact-form");

  if (contactForm) {
    contactForm.addEventListener("submit", function (e) {
      e.preventDefault();

      const name    = document.getElementById("name").value.trim();
      const email   = document.getElementById("email").value.trim();
      const message = document.getElementById("message").value.trim();

      let isValid = true;

      // Validate Name
      if (!name) {
        showFieldError("name-error", "Please enter your name.");
        isValid = false;
      } else {
        hideFieldError("name-error");
      }

      // Validate Email using a basic regex pattern
      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!email) {
        showFieldError("email-error", "Please enter your email address.");
        isValid = false;
      } else if (!emailPattern.test(email)) {
        showFieldError("email-error", "Please enter a valid email address.");
        isValid = false;
      } else {
        hideFieldError("email-error");
      }

      // Validate Message
      if (!message) {
        showFieldError("message-error", "Please enter your message.");
        isValid = false;
      } else {
        hideFieldError("message-error");
      }

      if (!isValid) return;

      // Simulate form submission success
      const successAlert = document.getElementById("contact-success");
      const errorAlert   = document.getElementById("contact-error");

      if (successAlert) {
        successAlert.classList.add("visible");
        errorAlert && errorAlert.classList.remove("visible");
        contactForm.reset(); // Clear all fields after submission
      }
    });
  }
}); // end DOMContentLoaded


/* ─────────────────────────────────────────
   Helper: Show / Hide field error messages
   ───────────────────────────────────────── */

/**
 * Shows an inline error message below a form field.
 * @param {string} errorId  - The id of the error <span> element
 * @param {string} message  - The error text to display
 */
function showFieldError(errorId, message) {
  const el = document.getElementById(errorId);
  if (el) {
    el.textContent = message;
    el.classList.add("visible");
  }
}

/**
 * Hides an inline error message below a form field.
 * @param {string} errorId - The id of the error <span> element
 */
function hideFieldError(errorId) {
  const el = document.getElementById(errorId);
  if (el) {
    el.classList.remove("visible");
  }
}


/* ─────────────────────────────────────────
   Sample Report Generator
   Builds and injects a realistic sample
   report into the #report-output element.
   ───────────────────────────────────────── */

/**
 * Generates and displays a sample AI-written report.
 * @param {string} topic      - The research topic entered by the user
 * @param {string} subject    - The academic/professional subject
 * @param {string} wordCount  - Approximate target word count
 * @param {string} reportType - Type of report (e.g. "Academic", "Business")
 */
function displaySampleReport(topic, subject, wordCount, reportType) {
  const reportOutput = document.getElementById("report-output");

  // Helper to capitalise the first letter of a string
  const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1);

  // Build the HTML content for the sample report
  const html = `
    <h2>📄 ${cap(reportType)} Report: ${cap(topic)}</h2>
    <p><strong>Subject:</strong> ${cap(subject)} &nbsp;|&nbsp;
       <strong>Type:</strong> ${cap(reportType)} &nbsp;|&nbsp;
       <strong>Approx. Word Count:</strong> ${wordCount}</p>

    <hr style="margin: 1rem 0; border-color: #dce8fc;">

    <h3>Introduction</h3>
    <p>
      This ${reportType.toLowerCase()} report explores the topic of
      <strong>${topic}</strong> within the field of ${subject}.
      The objective is to provide a comprehensive overview of the subject matter,
      examine current research, and offer evidence-based conclusions.
      As the global landscape continues to evolve, understanding ${topic}
      becomes increasingly relevant for practitioners and academics alike.
    </p>

    <h3>Main Content</h3>
    <p>
      Research into <strong>${topic}</strong> has grown significantly over the
      past decade. Studies published in peer-reviewed journals highlight the
      multifaceted nature of this issue, drawing on methodologies ranging from
      qualitative interviews to large-scale quantitative data analysis.
    </p>
    <p>
      Key themes identified in the literature include:
    </p>
    <ul>
      <li>The historical context and evolution of ${topic}</li>
      <li>Primary factors influencing outcomes in ${subject}</li>
      <li>Comparative analysis across different regions and demographics</li>
      <li>Emerging technologies and their impact on the field</li>
      <li>Ethical considerations and policy implications</li>
    </ul>
    <p>
      Furthermore, interdisciplinary collaboration has proven essential in
      advancing knowledge on ${topic}. By integrating perspectives from
      ${subject} and related disciplines, researchers have developed more
      nuanced frameworks for analysis and application.
    </p>

    <h3>Conclusion</h3>
    <p>
      In conclusion, ${topic} represents a dynamic and critically important area
      within ${subject}. The evidence reviewed suggests that continued investment
      in research, education, and policy development is essential. Future studies
      should focus on longitudinal data collection and cross-disciplinary
      approaches to ensure a holistic understanding. This ${reportType.toLowerCase()}
      report has attempted to synthesise the available literature and offer a
      foundational understanding of the issues at hand.
    </p>

    <h3>References</h3>
    <ul>
      <li>Smith, J. A. (2022). <em>Advances in ${cap(topic)}: A Systematic Review.</em>
          Journal of ${cap(subject)}, 14(3), 45–67.</li>
      <li>Brown, L., &amp; Patel, R. (2021). <em>Understanding the Fundamentals of
          ${cap(topic)}.</em> Oxford University Press.</li>
      <li>World Health Organization. (2023). <em>Global Report on ${cap(topic)}.</em>
          WHO Publications.</li>
      <li>Chen, M., &amp; Garcia, T. (2020). <em>New Frontiers in ${cap(subject)}:
          Implications for ${cap(topic)}.</em> International Review, 7(1), 12–29.</li>
    </ul>

    <div style="margin-top:1.5rem; padding:0.9rem 1.1rem;
         background:#e8f0fe; border-radius:6px; font-size:0.9rem; color:#1a5276;">
      <strong>ℹ️ Note:</strong> This is a <em>sample</em> AI-generated report for
      demonstration purposes. The content is illustrative and not intended as
      authoritative research.
    </div>
  `;

  reportOutput.innerHTML = html;
  reportOutput.style.display = "block";
}
