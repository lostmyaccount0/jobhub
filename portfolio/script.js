const menuIcon = document.querySelector('#menu-icon');
const navLinks = document.querySelector('.nav-links');
    
menuIcon.onclick = () => {
    navLinks.classList.toggle("active");
}

const contactButton = document.querySelector('#contact-button');
const contactDialog = document.querySelector('#contact-dialog');
const contactDialogClose = document.querySelector('#contact-dialog-close');

contactButton.addEventListener('click', () => {
    contactDialog.showModal();
});

contactDialogClose.addEventListener('click', () => {
    contactDialog.close();
});