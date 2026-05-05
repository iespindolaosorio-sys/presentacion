const app = document.querySelector("#app");
const { profile } = window;

function list(items) {
  return items.map((item) => `<li>${item}</li>`).join("");
}

function links(items) {
  return items
    .map((item) => `<a href="${item.url}" target="_blank" rel="noreferrer">${item.label}</a>`)
    .join("");
}

app.innerHTML = `
  <section class="shell">
    <article class="resume">
      <header class="resume-header">
        <div>
          <p class="eyebrow">Curriculum</p>
          <h1>${profile.name}</h1>
          <p class="role">${profile.role}</p>
        </div>
        <address>
          <span>${profile.location}</span>
          <a href="mailto:${profile.email}">${profile.email}</a>
          <a href="tel:${profile.phone.replaceAll(" ", "")}">${profile.phone}</a>
          <span class="links">${links(profile.links)}</span>
        </address>
      </header>

      <section>
        <h2>Perfil</h2>
        <p>${profile.summary}</p>
      </section>

      <section>
        <h2>Fortalezas</h2>
        <ul class="tags">${list(profile.strengths)}</ul>
      </section>

      <section>
        <h2>Experiencia</h2>
        ${profile.experience
          .map(
            (job) => `
              <div class="entry">
                <div>
                  <h3>${job.role}</h3>
                  <p>${job.company}</p>
                </div>
                <span>${job.period}</span>
              </div>
              <ul>${list(job.highlights)}</ul>
            `
          )
          .join("")}
      </section>

      <section class="columns">
        <div>
          <h2>Educacion</h2>
          ${profile.education
            .map(
              (item) => `
                <div class="entry compact">
                  <div>
                    <h3>${item.degree}</h3>
                    <p>${item.institution}</p>
                  </div>
                  <span>${item.period}</span>
                </div>
              `
            )
            .join("")}
        </div>
        <div>
          <h2>Habilidades</h2>
          <ul class="tags">${list(profile.skills)}</ul>
        </div>
      </section>
    </article>

    <aside class="presentation">
      <p class="eyebrow">Presentacion</p>
      <h2>${profile.presentation.headline}</h2>
      <p>${profile.presentation.pitch}</p>
      <ol>${list(profile.presentation.talkingPoints)}</ol>
    </aside>
  </section>
`;
