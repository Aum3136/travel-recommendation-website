function searchDestination() {
  const query = document.getElementById("searchInput").value.toLowerCase();
  const results = document.getElementById("results");
  results.innerHTML = "";

  if (query.includes("beach")) {
    results.innerHTML = `
      <div class="col-md-6">
        <div class="card shadow">
          <img src="baga-sea-beach.jpg" class="card-img-top" alt="Goa Beach">
          <div class="card-body">
            <h5 class="card-title">Goa Beaches</h5>
            <p class="card-text">Famous for nightlife, parties, and golden sands.</p>
          </div>
        </div>
      </div>
      <div class="col-md-6">
        <div class="card shadow">
          <img src="images/beach2.jpg" class="card-img-top" alt="Kerala Beach">
          <div class="card-body">
            <h5 class="card-title">Kovalam Beach</h5>
            <p class="card-text">A serene beach in Kerala with stunning sunsets.</p>
          </div>
        </div>
      </div>`;
  } else if (query.includes("temple")) {
    results.innerHTML = `
      <div class="col-md-6">
        <div class="card shadow">
          <img src="images/temple1.jpg" class="card-img-top" alt="Tirupati Temple">
          <div class="card-body">
            <h5 class="card-title">Tirupati Balaji</h5>
            <p class="card-text">One of the richest and most visited temples in India.</p>
          </div>
        </div>
      </div>
      <div class="col-md-6">
        <div class="card shadow">
          <img src="images/temple2.jpg" class="card-img-top" alt="Kashi Temple">
          <div class="card-body">
            <h5 class="card-title">Kashi Vishwanath</h5>
            <p class="card-text">A sacred Hindu temple in Varanasi dedicated to Lord Shiva.</p>
          </div>
        </div>
      </div>`;
  } else if (query.includes("india")) {
    const localTime = new Date().toLocaleString("en-IN", { timeZone: "Asia/Kolkata" });
    results.innerHTML = `
      <p class="text-center"><b>Current Local Time in India:</b> ${localTime}</p>
      <div class="col-md-6">
        <div class="card shadow">
          <img src="images/india1.jpg" class="card-img-top" alt="Taj Mahal">
          <div class="card-body">
            <h5 class="card-title">Taj Mahal</h5>
            <p class="card-text">An iconic symbol of love and a UNESCO World Heritage site.</p>
          </div>
        </div>
      </div>
      <div class="col-md-6">
        <div class="card shadow">
          <img src="images/india2.jpg" class="card-img-top" alt="Gateway of India">
          <div class="card-body">
            <h5 class="card-title">Gateway of India</h5>
            <p class="card-text">A historic monument located in Mumbai, facing the Arabian Sea.</p>
          </div>
        </div>
      </div>`;
  } else {
    results.innerHTML = `<p class="text-danger text-center">❌ No results found. Try "beach", "temple", or "India".</p>`;
  }
}
