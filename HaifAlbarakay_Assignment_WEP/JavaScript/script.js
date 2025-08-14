// Haif Mohammed Albarakaty // 2210433
// Switch between light and dark mode based on time
document.getElementById("fetchBtn").addEventListener("click", async () => {


  const year = document.getElementById("yearInput").value;
  const container = document.getElementById("launchesContainer");
  const errorMsg = document.getElementById("errorMsg");

  container.innerHTML = "";
  errorMsg.textContent = "";

  if (!year) {
    errorMsg.textContent = "Please enter a year first!";
    return;
  }

  try {
    const res = await fetch("https://api.spacexdata.com/v5/launches");
    const data = await res.json();

    const filtered = data.filter(launch => {
      const launchDate = new Date(launch.date_utc);
      return launchDate.getFullYear().toString() === year;
    });

    if (filtered.length === 0) {
      errorMsg.textContent = "There are no flights in this year.";
      return;
    }

    filtered.forEach(async launch => {
      const card = document.createElement("div");
      card.className = "card";
      card.setAttribute("data-aos", "fade-up");

      let rocketName = "Unknown";
      try {
        const rocketRes = await fetch(`https://api.spacexdata.com/v4/rockets/${launch.rocket}`);
        const rocketData = await rocketRes.json();
        rocketName = rocketData.name;
      } catch (rocketError) {
        console.warn("Could not fetch rocket name:", rocketError);
      }

      const reused = launch.cores?.[0]?.reused;

      card.innerHTML = `
        <h3>Launch Name: ${launch.name}</h3>
        <p><strong>Date:</strong> ${new Date(launch.date_utc).toLocaleDateString()}</p>
        <p><strong>Rocket Type:</strong> ${rocketName}</p> 
        <p><strong>Success:</strong>
<img src="${launch.success ? '../images/Yes.png' : '../images/No.png'}" class="icon" alt="${launch.success ? 'Yes' : 'No'}">
  ${launch.success ? 'Yes' : 'No'}
</p>

<p><strong>Reused Core:</strong>
<img src="${reused ? '../images/recycle.png' : '../images/recyclable.png'}" class="icon" alt="${reused ? 'Yes' : 'No'}">
  ${reused ? 'Yes' : 'No'}
</p>

        ${launch.links.webcast ? `<a href="${launch.links.webcast}" target="_blank">🎥 Video link</a>` : ""}
      `;

      container.appendChild(card);
    });

    // Scroll to results section smoothly
  setTimeout(() => {
  const firstCard = document.querySelector(".card");
  if (firstCard) {
   firstCard.scrollIntoView({ behavior: "smooth", block: "nearest" });

  }
}, 200);;

  } catch (err) {
    errorMsg.textContent = "An error occurred while fetching data.";
    console.error(err);
  }
});

document.getElementById("clearBtn").addEventListener("click", () => {
  document.getElementById("launchesContainer").innerHTML = "";
  document.getElementById("errorMsg").textContent = "";
  document.getElementById("yearInput").value = "";
});
