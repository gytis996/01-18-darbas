const exerciseWrapper = document.getElementById("exercise-wrapper");

const buildScreen = async () => {
  const response = await fetch(
    "https://695e18b52556fd22f6774ce4.mockapi.io/api/v1/exercises"
  );

  const games = await response.json();

  games.forEach((e) => {
    const card = document.createElement("a");
    card.classList.add("card");
    const link = `./exercise/index.html?id=${e.id}`;
    card.href = link;

    const title = document.createElement("h2");
    title.innerText = e.name;

    const description = document.createElement("p");
    description.innerText = e.description;

    const muscle = document.createElement("h4");
    muscle.textContent = `Muscle: ${e.muscle}`;

    const reps = document.createElement("h4");
    reps.innerText = `Reps: ${e.reps}`;

    const sets = document.createElement("h4");
    sets.innerText = `Sets: ${e.sets}`;

    const image = document.createElement("img");
    image.src = e.imgUrl;

    card.append(title, muscle, reps, sets, image);
    exerciseWrapper.append(card);
  });
};

buildScreen();
