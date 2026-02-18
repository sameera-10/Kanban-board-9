document.addEventListener("DOMContentLoaded", () => {
  const addButtons = document.querySelectorAll(".add-card");
  const lists = document.querySelectorAll(".cards");

  // Load saved cards
  loadCards();

  // Add new card
  addButtons.forEach(btn => {
    btn.addEventListener("click", () => {
      const listId = btn.dataset.list;
      const cardText = prompt("Enter task:");
      if (cardText) {
        createCard(cardText, listId);
        saveCards();
      }
    });
  });

  // Create card function
  function createCard(text, listId) {
    const card = document.createElement("div");
    card.className = "card";
    card.draggable = true;

    const content = document.createElement("span");
    content.textContent = text;

    const actions = document.createElement("div");
    actions.className = "card-actions";

    const editBtn = document.createElement("button");
    editBtn.textContent = "Edit";
    editBtn.onclick = () => {
      const newText = prompt("Edit task:", content.textContent);
      if (newText) {
        content.textContent = newText;
        saveCards();
      }
    };

    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Delete";
    deleteBtn.onclick = () => {
      card.remove();
      saveCards();
    };

    actions.appendChild(editBtn);
    actions.appendChild(deleteBtn);

    card.appendChild(content);
    card.appendChild(actions);

    // Drag events
    card.addEventListener("dragstart", dragStart);
    card.addEventListener("dragend", dragEnd);

    document.getElementById(listId).appendChild(card);
  }

  // Drag functions
  function dragStart(e) {
    e.dataTransfer.setData("text/plain", e.target.querySelector("span").textContent);
    e.dataTransfer.setData("sourceId", e.target.parentElement.id);
    e.target.classList.add("dragging");
  }

  function dragEnd(e) {
    e.target.classList.remove("dragging");
    saveCards();
  }

  lists.forEach(list => {
    list.addEventListener("dragover", e => {
      e.preventDefault();
      const draggingCard = document.querySelector(".dragging");
      if (draggingCard) {
        list.appendChild(draggingCard);
      }
    });
  });

  // Save cards to localStorage
  function saveCards() {
    const data = {};
    lists.forEach(list => {
      const listId = list.id;
      const cards = [...list.querySelectorAll(".card span")].map(c => c.textContent);
      data[listId] = cards;
    });
    localStorage.setItem("kanbanData", JSON.stringify(data));
  }

  // Load cards from localStorage
  function loadCards() {
    const data = JSON.parse(localStorage.getItem("kanbanData")) || {};
    Object.keys(data).forEach(listId => {
      data[listId].forEach(text => createCard(text, listId));
    });
  }
});