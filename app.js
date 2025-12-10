// Obtener elementos por ID
const angular = document.getElementById('angular');
const react = document.getElementById('react');
const spring = document.getElementById('spring');
const laravel = document.getElementById('laravel');

// Evento click para Angular
angular.addEventListener('click', function () {
    document.body.style.backgroundImage = "url('photos/angular.jpg')";
    document.body.style.backgroundSize = 'cover';
    document.body.style.backgroundPosition = 'center';
});

// Evento click para React
react.addEventListener('click', function () {
    document.body.style.backgroundImage = "url('photos/react.jpg')";
    document.body.style.backgroundSize = 'cover';
    document.body.style.backgroundPosition = 'center';
});

// Evento click para Spring
spring.addEventListener('click', function () {
    document.body.style.backgroundImage = "url('photos/spring.jpg')";
    document.body.style.backgroundSize = 'cover';
    document.body.style.backgroundPosition = 'center';
});

// Evento click para Laravel
laravel.addEventListener('click', function () {
    document.body.style.backgroundImage = "url('photos/laravel.jpg')";
    document.body.style.backgroundSize = 'cover';
    document.body.style.backgroundPosition = 'center';
});
