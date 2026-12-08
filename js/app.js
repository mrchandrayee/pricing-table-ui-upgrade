(() => {
  const billingSwitch = document.querySelector("#billingSwitch");
  const monthlyLabel = document.querySelector("#monthlyLabel");
  const yearlyLabel = document.querySelector("#yearlyLabel");
  const priceValues = [...document.querySelectorAll(".price-line strong")];
  const periods = [...document.querySelectorAll(".period")];
  const track = document.querySelector("#plansTrack");
  const dots = [...document.querySelectorAll(".dot")];
  const feedback = document.querySelector("#feedback");
  let yearly = false;

  function setBilling(nextYearly) {
    yearly = nextYearly;
    billingSwitch.setAttribute("aria-checked", String(yearly));
    monthlyLabel.classList.toggle("selected", !yearly);
    yearlyLabel.classList.toggle("selected", yearly);
    priceValues.forEach(price => {
      price.textContent = "$" + price.dataset[yearly ? "year" : "month"];
    });
    periods.forEach(period => {
      period.textContent = yearly ? "year" : "month";
    });
  }
  billingSwitch.addEventListener("click", () => setBilling(!yearly));

  function activateDot(index, scroll = true) {
    dots.forEach((dot, i) => dot.classList.toggle("active", i === index));
    if (scroll && window.matchMedia("(max-width: 540px)").matches) {
      const card = track.children[index];
      if (card) card.scrollIntoView({behavior:"smooth",block:"nearest",inline:"center"});
    }
  }
  dots.forEach((dot, index) => dot.addEventListener("click", () => activateDot(index)));

  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(entries => {
      const visible = entries.filter(entry => entry.isIntersecting)
        .sort((a,b) => b.intersectionRatio-a.intersectionRatio)[0];
      if (visible) activateDot([...track.children].indexOf(visible.target), false);
    }, {root:track,threshold:[0.45,0.65,0.85]});
    [...track.children].forEach(card => observer.observe(card));
  }

  document.querySelectorAll("[data-plan]").forEach(button => {
    button.addEventListener("click", () => {
      const plan = button.dataset.plan;
      const billing = yearly ? "yearly" : "monthly";
      feedback.textContent = `${plan} plan selected — ${billing} billing. Connect your checkout flow to complete payment.`;
    });
  });
  setBilling(false);
})();