const exerciseWrapper = document.getElementById("exercise-wrapper");
const deleteBtn = document.getElementById("delete-btn");

const url = new URL(window.location.href);
const id = url.searchParams.get("id");

const buildScreen = async () => {
  const response = await fetch(
    `https://695e18b52556fd22f6774ce4.mockapi.io/api/v1/exercises/${id}`
  );

  const exercise = await response.json();

  console.log(exercise);

  const card = document.createElement("div");
  card.classList.add("card");

  const title = document.createElement("h2");
  title.innerText = exercise.name;

  const description = document.createElement("h4");
  description.innerText = `${exercise.description}`;

  const muscle = document.createElement("p");
  muscle.textContent = `Muscle: ${exercise.muscle}`;

  const reps = document.createElement("p");
  reps.innerText = `Reps: ${exercise.reps}`;

  const sets = document.createElement("p");
  sets.innerText = `Sets: ${exercise.sets}`;

  const image = document.createElement("img");
  image.src = exercise.imgUrl;

  card.append(title, description, muscle, reps, sets, image);
  exerciseWrapper.append(card);
};

buildScreen();

deleteBtn.addEventListener("click", async () => {
  const response = await fetch(
    `https://695e18b52556fd22f6774ce4.mockapi.io/api/v1/exercises/${id}`,
    {
      method: "DELETE",
    }
  );

  const exercise = await response.json();

  setTimeout(() => {
    if (exercise) {
      window.location.replace("../index.html");
    }
  }, 2000);

  console.log(exercise);
});
