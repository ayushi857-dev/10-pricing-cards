    const toggle = document.getElementById("toggle");
    const slider = document.getElementById("slider");
    const amounts = document.querySelectorAll(".amt");

    function setCycle(cycle) {
      const yearly = cycle === "yearly";
      slider.classList.toggle("right", yearly);
      toggle.querySelectorAll("button").forEach(b => b.classList.toggle("on", b.dataset.cycle === cycle));
      amounts.forEach(a => {
        const next = yearly ? a.dataset.y : a.dataset.m;
        if (a.textContent !== next) {
          a.classList.add("bump");
          setTimeout(() => { a.textContent = next; a.classList.remove("bump"); }, 150);
        }
      });
    }

    toggle.addEventListener("click", e => {
      const b = e.target.closest("button[data-cycle]");
      if (b) setCycle(b.dataset.cycle);
    });

    // Tilt effect on hover
    document.querySelectorAll(".plan").forEach(card => {
      card.addEventListener("mousemove", e => {
        const r = card.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width - .5;
        const y = (e.clientY - r.top) / r.height - .5;
        card.style.transform = `perspective(900px) rotateX(${-y * 6}deg) rotateY(${x * 6}deg) translateY(-10px)`;
      });
      card.addEventListener("mouseleave", () => card.style.transform = "");
    });
  
