const signBtn = document.querySelector('.ham-menu');
const downMenu = document.querySelector('.sign-container');
const closeBtn = document.querySelector('#closebtn');
const cursor = document.querySelector('.cursor');
const search = document.querySelector('.icon');
const searchBox = document.querySelector('.search-box');
const closeBox = document.querySelector('.close');




document.addEventListener('mousemove', (e) => {
    cursor.style.transform = `translate(${e.clientX}px, ${e.clientY}px) translate(-50%, -50%)`;
});

signBtn.addEventListener('click', () => {
    downMenu.style.display = 'block';
})
closeBtn.addEventListener('click', ()=> {
    downMenu.style.display = 'none';
})

search.addEventListener('click', () => {
    searchBox.style.display = "block"
})
closeBox.addEventListener('click', () => {
    searchBox.style.display = "none"
})


window.addEventListener('load', () => {
    const reveals = document.querySelectorAll('.reveal');

    reveals.forEach((item, index) => {
        setTimeout(() => {
            item.classList.add('active');
        }, index * 200);
    });
});
