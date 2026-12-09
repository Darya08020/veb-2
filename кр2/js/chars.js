// Запрашиваем и загружаем данные о товарах из файла shop.json.
fetch("./data/chars.json")
  .then(response => response.json())
  // Параметр data — массив объектов-товаров 
  .then(data => {
    // Находим фрагмент на странице shop.html, в который нужно добавить товары.
    document.querySelector("#node_for_insert").innerHTML = data
      .map(product => `
        <li>
          <img class="people" src="${product.img}" alt="${product.name}">
          <h6>${product.name}</h6>
          <p class="margin_01rem"> Возраст: ${product.age} <br>ДР: ${product.birthday} </p>
          <input type="hidden" name="vendor_code" value="${product.nation}">
          <p class="margin_01rem">Заказать <input type="number" name="amount" value="0" min="0"></p>
        </li>
      `)
    // Объединяем массив шаблонов и убираем запятые.
    .join("");
  })
  // Если загрузить файл или обработать данные не удалось, выводим ошибку в консоль.
  .catch(error => console.error("Не удалось загрузить каталог товаров:", error));