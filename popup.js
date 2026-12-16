<style>
  .ec-backdrop {
    position: fixed;
    inset: 0;
    background: rgba(10, 25, 47, 0.65);
    backdrop-filter: blur(3px);
    display: none;
    align-items: center;
    justify-content: center;
    padding: 16px;
    z-index: 9999;
    font-family: system-ui, -apple-system, sans-serif;
  }
  .ec-backdrop.is-open {
    display: flex;
  }
  .ec-modal {
    position: relative;
    width: 100%;
    max-width: 440px;
    background: #ffffff;
    color: #0a192f;
    border-radius: 16px;
    padding: 24px;
    box-shadow: 0 24px 60px rgba(10, 25, 47, 0.35);
    border-top: 5px solid #008999;
  }
  .ec-close {
    position: absolute;
    top: 14px;
    right: 14px;
    width: 32px;
    height: 32px;
    border-radius: 50%;
    border: none;
    background: #f1f5f9;
    color: #0a192f;
    font-size: 18px;
    line-height: 1;
    cursor: pointer;
  }
  .ec-badge {
    display: inline-block;
    background: #e6f6f8;
    color: #007380;
    font-size: 12px;
    font-weight: 700;
    padding: 5px 10px;
    border-radius: 999px;
    margin-bottom: 10px;
  }
  .ec-modal h3 {
    margin: 0 0 8px;
    font-size: 20px;
    line-height: 1.3;
    color: #0a192f;
  }
  .ec-modal p {
    margin: 0 0 16px;
    font-size: 13.5px;
    line-height: 1.5;
    color: #475569;
  }
  .ec-field {
    margin-bottom: 12px;
  }
  .ec-field label {
    display: block;
    font-size: 12.5px;
    font-weight: 600;
    margin-bottom: 4px;
    color: #0a192f;
  }
  .ec-field input,
  .ec-field select {
    width: 100%;
    box-sizing: border-box;
    padding: 10px 12px;
    border: 1px solid #cbd5e1;
    border-radius: 8px;
    font-size: 14px;
    color: #0a192f;
    background: #ffffff;
  }
  .ec-submit {
    width: 100%;
    margin-top: 6px;
    padding: 12px 16px;
    border: none;
    border-radius: 10px;
    background: #0a192f;
    color: #ffffff;
    font-size: 14.5px;
    font-weight: 600;
    cursor: pointer;
  }
  .ec-submit:hover {
    background: #008999;
  }
  .ec-footer-note {
    margin-top: 10px;
    text-align: center;
    font-size: 11.5px;
    color: #64748b;
  }
</style>

<div class="ec-backdrop" id="ecBackdrop" role="dialog" aria-modal="true" aria-labelledby="ecTitle">
  <div class="ec-modal">
    <button type="button" class="ec-close" id="ecCloseBtn" aria-label="Close">&times;</button>
    <span class="ec-badge">ISO 9001 Certified Lab &bull; Vadodara</span>
    <h3 id="ecTitle">Hands-On HPLC &amp; Microbiology Training Admissions Open</h3>
    <p>100% individual instrument handling on Agilent 1100 HPLC, UV-Vis &amp; Laminar Air Flow. Limited seats per batch.</p>
    <form id="ecInquiryForm">
      <div class="ec-field">
        <label for="ecName">Full Name *</label>
        <input type="text" id="ecName" required placeholder="Enter your name">
      </div>
      <div class="ec-field">
        <label for="ecCollege">Qualification / College</label>
        <input type="text" id="ecCollege" placeholder="e.g., B.Pharm, M.Pharm, B.Sc., M.Sc.">
      </div>
      <div class="ec-field">
        <label for="ecProgram">Program Interest</label>
        <select id="ecProgram">
          <option value="1-Week Practical Workshop">1-Week Practical Workshop</option>
          <option value="15-Day Intensive Training">15-Day Intensive Training</option>
          <option value="1-Month Industrial Internship">1-Month Industrial Internship</option>
          <option value="2-Month Industrial Internship">2-Month Industrial Internship</option>
          <option value="M.Pharm / M.Sc. Dissertation Project">M.Pharm / M.Sc. Dissertation Project</option>
          <option value="Analytical / Microbial Testing Service">Analytical / Microbial Testing Service</option>
        </select>
      </div>
      <div class="ec-field">
        <label for="ecPhone">WhatsApp / Mobile Number *</label>
        <input type="tel" id="ecPhone" required placeholder="e.g., 9876543210">
      </div>
      <button type="submit" class="ec-submit">Get Fee &amp; Batch Details on WhatsApp</button>
      <div class="ec-footer-note">EduChroma Analyticals &bull; Vaghodia Cross, Vadodara</div>
    </form>
  </div>
</div>

<script>
  (function () {
    const SESSION_KEY = "educhroma_home_popup_shown";
    const WHATSAPP_NUMBER = "918141108657";
    const backdrop = document.getElementById("ecBackdrop");
    const closeBtn = document.getElementById("ecCloseBtn");
    const form = document.getElementById("ecInquiryForm");

    function openModal() {
      backdrop.classList.add("is-open");
      sessionStorage.setItem(SESSION_KEY, "true");
    }

    function closeModal() {
      backdrop.classList.remove("is-open");
    }

    closeBtn.addEventListener("click", closeModal);

    backdrop.addEventListener("click", function (e) {
      if (e.target === backdrop) {
        closeModal();
      }
    });

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && backdrop.classList.contains("is-open")) {
        closeModal();
      }
    });

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      const name = document.getElementById("ecName").value.trim();
      const college = document.getElementById("ecCollege").value.trim() || "Not specified";
      const program = document.getElementById("ecProgram").value;
      const phone = document.getElementById("ecPhone").value.trim();

      const text =
        `Hello EduChroma Analyticals,\n` +
        `Name: ${name}\n` +
        `Qualification/College: ${college}\n` +
        `Interested In: ${program}\n` +
        `Phone/WhatsApp: ${phone}`;

      const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
      window.open(url, "_blank", "noopener,noreferrer");
      closeModal();
    });

    if (!sessionStorage.getItem(SESSION_KEY)) {
      setTimeout(openModal, 4000);
    }
  })();
</script>
