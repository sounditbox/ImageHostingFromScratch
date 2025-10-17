window.addEventListener('DOMContentLoaded', () => {
    const gallery = document.getElementById('gallery');
    const noImages = document.getElementById('noImages');
    const galleryTable = document.getElementById('galleryTable');


    // TODO: отправьте запрос на сервер и получите все данные
    const dummy_data = [
        {
            name: 'image.png',
            url: 'https://imagehosting.com/image.png'
        },
        {
            name: '42.jpg',
            url: 'https://imagehosting.com/42.jpg'
        },
        {
            name: 'image.png',
            url: 'https://imagehosting.com/image.png'
        }
    ];

    // Перебираем каждый элемент dummy_data и создаем строку для таблицы
    dummy_data.forEach(image => {
        const row = document.createElement('tr');

        const nameCell = document.createElement('td');
        // Создаем ячейку с текстом image.name
        nameCell.textContent = image.name;
        row.appendChild(nameCell);

        const urlCell = document.createElement('td');
        // Создаем ячейку со ссылкой image.url
        urlCell.textContent = image.url;
        row.appendChild(urlCell);

        const deleteCell = document.createElement('td');

        // Создаем ячейку с кнопкой удаления
        deleteCell.innerHTML = `<i class="btn btn-outline-danger fa-solid fa-trash-can"></i>`;
        row.appendChild(deleteCell);

        // Добавляем слушатель на ячейку удаления
        deleteCell.addEventListener('click', () => {
            // Удаляем строку из таблицы
            gallery.removeChild(row);
            // TODO: send a request to a server
            // Обновляем таблицу
            displayGallery();

        });

        // Добавляем созданную строку в таблицу
        gallery.appendChild(row);
    });
    // Обновляем таблицу
    displayGallery();


    // Функция для отображения таблицы
    function displayGallery(){
        // Если в таблице есть строки, то отображаем таблицу
        if (gallery.children.length !== 0){
            noImages.style.display = 'none';
            galleryTable.style.display = 'table';
        }
        // Если в таблице нет строк, то отображаем сообщение
        else{
            noImages.style.display = 'block';
            galleryTable.style.display = 'none';
        }
    }


});

// <i class="fa-solid fa-copy"></i>
// <i class="fa-solid fa-image"></i>