// JavaScript Document

function selectCategory(name, price) {
    const grid = document.querySelector('.venue-grid');
    const allMapBoxes = document.querySelectorAll('.seat-box');
    const allListItems = document.querySelectorAll('.cat-item');


    allMapBoxes.forEach(b => b.classList.remove('active-box'));
    allListItems.forEach(item => item.classList.remove('active-list'));


    const targetListItem = document.querySelector(`.cat-item[data-cat="${name}"]`);
    if (targetListItem) targetListItem.classList.add('active-list');


    const targetMapBoxes = document.querySelectorAll(`.seat-box[data-cat="${name}"]`);
    targetMapBoxes.forEach(box => box.classList.add('active-box'));
    
    grid.classList.add('selection-active');
    
  
    console.log(`Linked selection: ${name} at RM ${price}`);
}


document.querySelectorAll('.seat-box').forEach(box => {
    box.addEventListener('click', function(e) {
        e.stopPropagation(); 
        
        const cat = this.getAttribute('data-cat');
        const price = this.getAttribute('data-price');
        const boxLabel = this.getAttribute('data-box');

     
        selectCategory(cat, price);

        
        if (cat === "VVIP") {
            document.querySelectorAll('.seat-box[data-cat="VVIP"]').forEach(b => b.classList.remove('active-box'));
            this.classList.add('active-box');
            console.log(`Specific box linked: ${boxLabel}`);
        }
    });
});

function toggleVVIPSelector() {
    selectCategory('VVIP', 1200);
    document.getElementById('vvip-status').innerText = "Choose Box Number:";
}


function selectSpecificBox(boxLabel, event) {
    event.stopPropagation(); 
    
  
    const allMapBoxes = document.querySelectorAll('.seat-box');
    allMapBoxes.forEach(b => b.classList.remove('active-box'));
    
    const targetBox = document.querySelector(`.seat-box[data-box="${boxLabel}"]`);
    if (targetBox) {
        targetBox.classList.add('active-box');
        targetBox.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }

    document.getElementById('vvip-status').innerText = "Selected: " + boxLabel;

 
    document.querySelectorAll('#vvip-box-grid span').forEach(s => s.classList.remove('selected-num'));
    event.target.classList.add('selected-num');

    console.log("User specifically chose: " + boxLabel);
}


document.querySelectorAll('.seat-box').forEach(box => {
    box.addEventListener('click', function() {
        const cat = this.getAttribute('data-cat');
        const boxLabel = this.getAttribute('data-box');
        
        if (cat === "VVIP") {
           
            document.querySelector('.vvip-row').classList.add('active-list');
            document.getElementById('vvip-status').innerText = "Selected: " + boxLabel;
            
 
            document.querySelectorAll('#vvip-box-grid span').forEach(s => {
                if(s.innerText == boxLabel.replace("Box ", "")) s.classList.add('selected-num');
                else s.classList.remove('selected-num');
            });
        }
    });
});
let currentPrice = 0;
let currentSelection = "";
let selectedBank = "";


function selectCategory(name, price) {
    const grid = document.querySelector('.venue-grid');
    const allMapBoxes = document.querySelectorAll('.seat-box');
    const allListItems = document.querySelectorAll('.cat-item');


    allMapBoxes.forEach(b => b.classList.remove('active-box'));
    allListItems.forEach(item => item.classList.remove('active-list'));


    const targetListItem = document.querySelector(`.cat-item[data-cat="${name}"]`);
    if (targetListItem) targetListItem.classList.add('active-list');
    document.querySelectorAll(`.seat-box[data-cat="${name}"]`).forEach(box => box.classList.add('active-box'));
    grid.classList.add('selection-active');


    activateCheckout(name, price);
}


function selectSpecificBox(boxLabel, event) {
    event.stopPropagation(); 
    

    const allMapBoxes = document.querySelectorAll('.seat-box');
    allMapBoxes.forEach(b => b.classList.remove('active-box'));
    
    const targetBox = document.querySelector(`.seat-box[data-box="${boxLabel}"]`);
    if (targetBox) {
        targetBox.classList.add('active-box');
        targetBox.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }


    document.getElementById('vvip-status').innerText = "Selected: " + boxLabel;

  
    document.querySelectorAll('#vvip-box-grid span').forEach(s => s.classList.remove('selected-num'));
    

    event.currentTarget.classList.add('selected-num');


    activateCheckout(`VVIP (${boxLabel})`, 1200);

    console.log("User specifically chose: " + boxLabel);
}

function activateCheckout(name, price) {
    currentPrice = price;
    currentSelection = name;

    const bar = document.getElementById('checkout-bar');
    document.getElementById('summary-label').innerText = "Selected: " + name;
    document.getElementById('summary-price').innerText = "RM " + price;
    

    bar.classList.add('checkout-bar-visible');
}

function openPaxModal() {
    
    setTimeout(() => {
        document.getElementById('pax-cat-name').innerText = currentSelection;
        calculateTotal();
        document.getElementById('paxModal').style.display = 'flex';
    }, 150);
}

function calculateTotal() {
    const count = document.getElementById('pax-count').value;
    const total = count * currentPrice;
    document.getElementById('pax-total-price').innerText = "RM " + total.toLocaleString();
}

let selectedBankUrl = ""; 

function setBank(bankName) {

    const bankLinks = {
        'Maybank': 'https://www.maybank2u.com.my/',
        'CIMB': 'https://www.cimbclicks.com.my/clicks/#/'
    };


    selectedBank = bankName;
    selectedBankUrl = bankLinks[bankName];


    document.querySelectorAll('.bank-btn').forEach(btn => {
        btn.classList.remove('selected-bank');
    });
    
  
    event.currentTarget.classList.add('selected-bank');
}

function proceedToPayment() {
    if (!selectedBankUrl) {
        alert("Please select a bank to proceed with your payment.");
        return;
    }

    const finalTotal = document.getElementById('pax-total-price').innerText;
    const confirmPay = confirm(`You are being redirected to ${selectedBank}.\nTotal to pay: ${finalTotal}\n\nProceed?`);

    if (confirmPay) {

        window.location.href = selectedBankUrl;
    }
}

function closePaxModal() {
    document.getElementById('paxModal').style.display = 'none';
}