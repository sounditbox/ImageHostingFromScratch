window.addEventListener('DOMContentLoaded', () => {
       // Получаем элементы страницы
       const fileInput = document.getElementById('formFile');
       const imageLink = document.getElementById('imageLink');
       const copyButton = document.getElementById('copyButton');

       // Ограничения для файлов
       const FILE_EXTENSIONS = ['.jpg', '.jpeg', '.png', '.gif'];
       const FILE_SIZE_LIMIT = 5 * 1024 * 1024; // 5 Mb

       // Установка ограничений для input
       fileInput.accept = FILE_EXTENSIONS.join(', ');

       // Обработка события изменения файла
       fileInput.addEventListener('change', () => {
              // Получаем информацию о файле
              const file = fileInput.files[0];
              const fileName = file.name;
              const fileExtension = '.' + fileName.split('.').pop();

              // Валидация файла
              validate_file(file, fileName, fileExtension);

              // TODO: Отправка запроса на сервер и получение данных
              const newFileName = generate_new_file_name(fileName, fileExtension);
              imageLink.value = `https://imagehosting.com/${newFileName}`;
       });

       // Обработка события копирования ссылки
       copyButton.addEventListener('click', () => {
              imageLink.select();
              document.execCommand('copy');
       });

       // Валидация файла
       function validate_file(file, fileName, fileExtension){
              // Проверка формата файла
              if (!FILE_EXTENSIONS.includes(fileExtension)) {
                  alert('Неверный формат файла');
                  fileInput.value = null;
                  return;
              }
              // Проверка размера файла
              if (FILE_SIZE_LIMIT < file.size){
                  alert('Файл слишком большой');
                  fileInput.value = null;
                  return;
              }
       }

       // Генерация новой имени файла
       function generate_new_file_name(fileName, fileExtension){
              const randomString = Math.random().toString(36).substring(2, 8);
              const fileNameWithoutExtension = fileName.split('.').slice(0, -1).join('.');
              return `${fileNameWithoutExtension}-${randomString}.${fileExtension}`;
       }
});