(function () {
  const SERVICE_CONFIG = {
    landing: {
      label: "Responsive Landing Page",
      basePrice: 35,
      baseDays: 2,
      deliverables: "Mobile-first HTML/CSS/JS build, SEO/OpenGraph tags, deploy guide"
    },
    automation: {
      label: "Python Data / Automation Script",
      basePrice: 30,
      baseDays: 2,
      deliverables: "Cross-platform Python 3 script, validation logs, README & sample test"
    },
    calculator: {
      label: "Interactive Web Calculator / Tool",
      basePrice: 45,
      baseDays: 2,
      deliverables: "Real-time JS calculation widget, custom styling, embed snippet"
    }
  };

  const TIER_CONFIG = {
    basic: { label: "Basic", multiplier: 1.0, extraDays: 0 },
    standard: { label: "Standard", multiplier: 2.2, extraDays: 1 },
    premium: { label: "Premium", multiplier: 3.8, extraDays: 3 }
  };

  const filterButtons = document.querySelectorAll(".filter-btn");
  const demoCards = document.querySelectorAll(".demo-card");

  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const selected = btn.getAttribute("data-filter");
      filterButtons.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");

      demoCards.forEach((card) => {
        const category = card.getAttribute("data-category");
        const visible = selected === "all" || category === selected;
        card.classList.toggle("is-hidden", !visible);
      });
    });
  });

  const serviceEl = document.getElementById("service-type");
  const tierEl = document.getElementById("complexity-tier");
  const rushEl = document.getElementById("addon-rush");
  const deployEl = document.getElementById("addon-deploy");
  const goalEl = document.getElementById("project-goal");
  const priceEl = document.getElementById("est-price");
  const daysEl = document.getElementById("est-days");
  const briefEl = document.getElementById("generated-brief");
  const copyBtn = document.getElementById("copy-brief-btn");
  const copyStatus = document.getElementById("copy-status");

  function updateEstimate() {
    const service = SERVICE_CONFIG[serviceEl.value];
    const tier = TIER_CONFIG[tierEl.value];
    const rushFee = rushEl.checked ? 25 : 0;

    const total = Math.round(service.basePrice * tier.multiplier) + rushFee;
    let days = service.baseDays + tier.extraDays;
    if (rushEl.checked) {
      days = Math.max(2, days - 1);
    }

    priceEl.textContent = `$${total} USD`;
    daysEl.textContent = `${days} Days`;

    const goalText = goalEl.value.trim() || "[Add your goal, reference URL, or sample file description]";
    const guideLine = deployEl.checked ? "Yes (GitHub Pages / CLI run guide)" : "Source files only";

    briefEl.value = [
      `Project Type: ${service.label} (${tier.label})`,
      `Estimated Budget: ~$${total} USD | Target Timeline: ${days} Days`,
      `Included Scope: ${service.deliverables}`,
      `Setup Guide: ${guideLine}`,
      `Priority Rush: ${rushEl.checked ? "Yes (48h priority)" : "Standard timeline"}`,
      `Goal / Notes: ${goalText}`
    ].join("\n");
  }

  document.querySelectorAll("[data-preset]").forEach((link) => {
    link.addEventListener("click", () => {
      const preset = link.getAttribute("data-preset");
      if (SERVICE_CONFIG[preset]) {
        serviceEl.value = preset;
        updateEstimate();
      }
    });
  });

  [serviceEl, tierEl, rushEl, deployEl].forEach((el) => {
    el.addEventListener("change", updateEstimate);
  });
  goalEl.addEventListener("input", updateEstimate);

  copyBtn.addEventListener("click", async () => {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(briefEl.value);
      } else {
        briefEl.select();
        document.execCommand("copy");
      }
      copyStatus.textContent = "Copied!";
    } catch (err) {
      briefEl.select();
      copyStatus.textContent = "Press Ctrl/Cmd+C to copy";
    }
    window.setTimeout(() => {
      copyStatus.textContent = "";
    }, 2500);
  });

  updateEstimate();
})();
