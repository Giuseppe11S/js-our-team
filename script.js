const containerCards = document.querySelector(".container-card");

const teamMembers = [
  {
    name: "Marco Bianchi",
    role: "Designer",
    email: "marcobianchi@team.com",
    img: "img/male1.png"
  },
  {
    name: "Laura Rossi",
    role: "Front-end Developer",
    email: "laurarossi@team.com",
    img: "img/female1.png"
  },
  {
    name: "Giorgio Verdi",
    role: "Back-end Developer",
    email: "giorgioverdi@team.com",
    img: "img/male2.png"
  },
  {
    name: "Marta Ipsum",
    role: "SEO Specialist",
    email: "martarossi@team.com",
    img: "img/female2.png"
  },
  {
    name: "Roberto Lorem",
    role: "SEO Specialist",
    email: "robertolorem@team.com",
    img: "img/male3.png"
  },
  {
    name: "Daniela Amet",
    role: "Analyst",
    email: "danielaamet@team.com",
    img: "img/female3.png"
  }
];

// Dato un array di oggetti rappresentante un team di un’azienda, 
// creare una pagina dedicata  in cui mostrare una card per ciascun componente.

// Ciclo all'interno dell'array gli oggetti e li salvo in una nuova variabile

let card = ''; // Stringa vuota perchè userò un templeate literal

for(let i = 0; i < teamMembers.length; i++){

  const memberTeam = teamMembers[i];
  console.log(memberTeam);

  // creo una card per ogni oggetto che mi serve e la aggiungo alla mia variabile

  card += `<div class="card">
      <div class="card-detail">
         <img src="${memberTeam.img}" alt="${'Foto membro del team'}">
        <div class="cnt-info-member">
          <span class="name-member">${memberTeam.name}</span>
          <span class="job-member">${memberTeam.role}</span>
          <span class="email-member">${memberTeam.email}</span>
      </div>
     </div>
    </div>`


} 

// output delle cards 

containerCards.innerHTML = card;


