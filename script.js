const realmData = {
  clover: {
    title: "Clover",
    image: "assets/reinos/clover/brasao-clover.webp",
    text: "O reino dos trevos. Seu brasão verde e sua coroa representam a identidade visual de Clover. A história, os habitantes e as características deste reino serão definidos no desenvolvimento."
  },
  diamond: {
    title: "Diamond",
    image: "assets/reinos/diamond/brasao-diamond.webp",
    text: "O reino dos diamantes. Seu brasão prateado destaca formas geométricas e uma estética elegante. A história e as particularidades deste reino serão definidas no desenvolvimento."
  },
  heart: {
    title: "Heart",
    image: "assets/reinos/heart/brasao-heart.webp",
    text: "O reino dos corações. Seu brasão vermelho apresenta um coração estilizado como símbolo central. A história e as particularidades deste reino serão definidas no desenvolvimento."
  },
  spade: {
    title: "Spade",
    image: "assets/reinos/spade/brasao-spade.webp",
    text: "O reino das espadas. Seu brasão azul apresenta o símbolo de espadas com ornamentos elaborados. A história e as particularidades deste reino serão definidas no desenvolvimento."
  }
};

const dialog = document.getElementById("realmDialog");
const dialogImage = document.getElementById("dialogImage");
const dialogTitle = document.getElementById("dialogTitle");
const dialogText = document.getElementById("dialogText");

document.querySelectorAll("[data-realm]").forEach(card => {
  card.addEventListener("click", () => {
    const realm = realmData[card.dataset.realm];
    if (!realm) return;
    dialogImage.src = realm.image;
    dialogImage.alt = `Brasão de ${realm.title}`;
    dialogTitle.textContent = realm.title;
    dialogText.textContent = realm.text;
    dialog.showModal();
  });
});

document.getElementById("dialogClose").addEventListener("click", () => dialog.close());
dialog.addEventListener("click", event => {
  if (event.target === dialog) dialog.close();
});

const menuToggle = document.getElementById("menuToggle");
const mainNav = document.getElementById("mainNav");
menuToggle.addEventListener("click", () => {
  const opened = mainNav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(opened));
});
mainNav.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => {
    mainNav.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  });
});

const toast = document.getElementById("toast");
let toastTimer;
function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 2600);
}
document.getElementById("spellButton").addEventListener("click", () => {
  showToast("O grimório está sendo preparado para sua aventura!");
});
