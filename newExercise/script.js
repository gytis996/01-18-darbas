const submitBtn = document.getElementById("submit-btn");

const nameInput = document.getElementById("name");
const descriptionInput = document.getElementById("description");
const muscleInput = document.getElementById("muscle");
const repsInput = document.getElementById("reps");
const setsInput = document.getElementById("sets");
const imageUrlInput = document.getElementById("img-url");

submitBtn.addEventListener("click", async () => {
  const exercise = {
    name: nameInput.value,
    description: descriptionInput.value,
    muscle: muscleInput.value,
    reps: repsInput.value,
    sets: setsInput.value,
    imgUrl: imageUrlInput.value,
  };

  const response = await fetch(
    "https://695e18b52556fd22f6774ce4.mockapi.io/api/v1/exercises",
    {
      method: "POST",
      body: JSON.stringify(exercise),
      headers: { "Content-Type": "application/json" },
    }
  );

  const exerciseRes = await response.json();

  if (exerciseRes) {
    const messageCard = document.createElement("div");
    messageCard.classList.add("message-card");
    messageCard.innerText = "Exercise added successfully! Redirecting...";
    document.querySelector(".form").appendChild(messageCard);

    setTimeout(() => {
      window.location.href = "../index.html";
    }, 3000);
  }
});
