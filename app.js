// Elementlarni olish
const input = document.querySelector('.input');
const addBtn = document.querySelector('.addBtn');
const list = document.querySelector('.list');

// Button bosilganda
addBtn.addEventListener('click', () => {
    const value = input.value;

    if (value === "") {
        alert("Iltimos, matn kiriting!");
        return;
    }

    // Yangi li yaratish
    const li = document.createElement('li');
    li.textContent = value;

    // O‘chirish tugmasi yaratish
    const deleteBtn = document.createElement('button');
    deleteBtn.textContent = "❌";
    deleteBtn.style.marginLeft = "10px";

    // Delete funksiyasi
    deleteBtn.addEventListener('click', () => {
        li.remove();
    });

    li.appendChild(deleteBtn);
    list.appendChild(li);

    // Inputni tozalash
    input.value = "";
});
