// JavaScript Document
document.querySelectorAll('.btn-ticket').forEach((button, index) => {
    button.addEventListener('click', () => {
 
        
        alert("Redirecting to Ticket Page for show #" + (index + 1));

        button.innerText = "LOADING...";
        setTimeout(() => {
            button.innerText = "TICKET";
        }, 2000);
    });
});

document.querySelectorAll('.btn-presale').forEach(button => {
    button.addEventListener('click', () => {
        alert("Pre-sale is currently exclusive to Fan Club members!");
    });
});