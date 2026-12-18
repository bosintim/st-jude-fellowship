const filterButtons = document.querySelectorAll(".filter-btn");
const eventRows = document.querySelectorAll(".event-row");

filterButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    filterButtons.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");

    const filter = btn.dataset.filter;
    eventRows.forEach((row) => {
      const show = filter === "all" || row.dataset.category === filter;
      row.style.display = show ? "flex" : "none";
    });
  });
});
