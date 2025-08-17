document.querySelector('.browse-btn').addEventListener('click', function(event) {
    event.preventDefault();
    const target = document.querySelector('#movies-section');
    window.scrollTo({
        top: target.offsetTop,
        behavior: 'smooth'
    });
});

document.querySelectorAll('.movie-details button').forEach(function(button) {
    button.addEventListener('click', function() {
        window.location.href = 'theatres.html'; 
    });
});
