let searchBtn = document.querySelector('#search-btn');
let searchBar = document.querySelector('.search-bar-container');

let formBtn = document.querySelector('#login-btn');
let loginform = document.querySelector('.login-form-container');
let formClose = document.querySelector('#form-close');

let menu = document.querySelector('#menu-bar');
let navbar = document.querySelector('.navbar');

let videoBtn = document.querySelectorAll('.vid-btn');

window.onscroll = () => {
    searchBtn.classList.remove('fa-times');
    searchBar.classList.remove('active');
    menu.classList.remove('fa-times');
    navbar.classList.remove('active');
    loginform.classList.remove('active');
}

menu.addEventListener('click', () => {
    menu.classList.toggle('fa-times');
    navbar.classList.toggle('active');
});

searchBtn.addEventListener('click', () => {
    searchBtn.classList.toggle('fa-times');
    searchBar.classList.toggle('active');
});

formBtn.addEventListener('click', () => {
    loginform.classList.add('active');
    formClose.classList.add('fa-times');
    formClose.classList.add('active');
});

formClose.addEventListener('click', () => {
    loginform.classList.remove('active');
});

videoBtn.forEach(btn => {
    btn.addEventListener('click' , () => {
        document.querySelector('.controls .active').classList.remove('active');
        btn.classList.add('active');
        let src = btn.getAttribute('data-src');
        document.querySelector('#video-slider').src = src;
    }) 
});

function validation() {
    var email = document.forms["myform"]["email"].value;
    var emailregex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if( !emailregex.test(email)) {
        alert("essayez d'entrer une adresse email valide.");
        return false;
    }
}

function valide(){
    var where = document.forms["form"]["text"].value;
    var whereregex = /^[a-zA-Z]+$/;
    if( !whereregex.test(where)){
        alert("essayez encore");
        return false;
    }

    if (new Date(Arrivee) > new Date(Depart)) {
        alert("essayer.");
        return false;
    }
    return true
}

function valider() {
    var name = document.forms["frm"]["text"].value;
    var nameRegex = /^[a-zA-Z]+$/;
    if( !nameRegex.test(name)){
        alert("incorrect");
        return false;
    }

    var email = document.forms["frm"]["email"].value;
    var emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if( !emailRegex.test(email)) {
        alert("essayez d'entrer une adresse email valide.");
        return false;
    }

    var subj = document.forms["frm"]["subject"].value;
    var subjRegex = /^[a-zA-Z]+$/;
    if( !subjRegex.test(subj)){
        alert("incorrect")
        return false;
    }

    var msg = document.forms["frm"]["message"].value;
    var msgRegex = /^[a-zA-Z]+$/;
    if( !msgRegex.test(msg)){
        alert("incorrect")
        return false;
    }
}

window.addEventListener('scroll', reveal);
function reveal() {
    var reveals = document.querySelectorAll('.reveal');
    for (var i = 0 ; i < reveals.length; i++){
        var windowheight = window.innerHeight;
        var revealtop = reveals[i].getBoundingClientRect().top;
        var revealpoint = 150;
        if (revealtop < windowheight - revealpoint){
            reveals[i].classList.add('active');
        }else{
            reveals[i].classList.remove('active');
        }
    }
}

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        document.querySelector(this.getAttribute('href')).scrollIntoView({
            behavior: 'smooth'
        });
    });
});

window.onscroll = function() {
    let navbar = document.querySelector('header');
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
};

document.querySelectorAll('.packages img').forEach(image => {
    image.onclick = function() {
        let modal = document.createElement('div');
        modal.classList.add('modal');
        let img = document.createElement('img');
        img.src = this.src;
        img.onclick = function(event) {
            event.stopPropagation();
        };
        modal.appendChild(img);
        document.body.appendChild(modal);

        img.onclick = function() {
            modal.remove(modal);
        };
    };
});

document.addEventListener("Loaded", function() {
    const slider = document.querySelector('.slider');
    const boxes = document.querySelectorAll('.box');
    let index = 0;

    function showNextBox() {
        index = (index + 1) % boxes.length;
        slider.style.transform = `translateX(-${index * 100}%)`;
    }

    setInterval(showNextBox, 3000); 
});
  
document.addEventListener('DOMContentLoaded', () => {
    new Swiper('.brand-slider', {
        loop: true,
        slidesPerView: 5,
        spaceBetween: 10,
        breakpoints: {
            640: {
                slidesPerView: 2,
                spaceBetween: 20,
            },
            768: {
                slidesPerView: 4,
                spaceBetween: 40,
            },
            1024: {
                slidesPerView: 5,
                spaceBetween: 50,
            },
        },
        navigation: {
            nextEl: '.swiper-button-next',
            prevEl: '.swiper-button-prev',
        },
    });
});

document.addEventListener('DOMContentLoaded', () => {
    new Swiper('.review-slider', {
        loop: true,
        slidesPerView: 5,
        spaceBetween: 10,
        breakpoints: {
            640: {
                slidesPerView: 2,
                spaceBetween: 20,
            },
            768: {
                slidesPerView: 4,
                spaceBetween: 40,
            },
            1024: {
                slidesPerView: 5,
                spaceBetween: 50,
            },
        },
        navigation: {
            nextEl: '.swiper-button-next',
            prevEl: '.swiper-button-prev',
        },
    });
});

