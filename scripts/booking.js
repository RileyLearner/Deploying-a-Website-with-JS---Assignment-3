/********* create variables *********/
// useful variables might be: the cost per day, the number of days selected, and elements on the screen that will be clicked or will need to be modified. 
// Do any of these variables need to be initialized when the page is loaded? 
// When do they need to be reset or updated?

var days_selected = 0;

const full_rate = 35; //$
const half_rate = 20; //$

var current_rate = full_rate;

/********* colour change days of week *********/
// when the day buttons are clicked, we will apply the "clicked" class to that element, and update any other relevant variables. 
// Then, we can recalculate the total cost.
// added challenge: don't update the dayCounter if the same day is clicked more than once. hint: .classList.contains() might be helpful here!

let mon_button = document.getElementById('monday');
let tues_button = document.getElementById('tuesday');
let wed_button = document.getElementById('wednesday');
let thurs_button = document.getElementById('thursday');
let fri_button = document.getElementById('friday');

let all_days = [mon_button, tues_button, wed_button, thurs_button, fri_button];

function addMon() {

    console.log("Adding Monday");
    addDay('monday');
}

function addTues() {

    console.log("Adding Tuesday");
    addDay('tuesday');
}

function addWed() {

    console.log("Adding Wednesday");
    addDay('wednesday');
}

function addThurs() {

    console.log("Adding Thursday");
    addDay('thursday');
}

function addFri() {

    console.log("Adding Friday");
    addDay('friday');
}

mon_button.addEventListener('click', addMon);
tues_button.addEventListener('click', addTues);
wed_button.addEventListener('click', addWed);
thurs_button.addEventListener('click', addThurs);
fri_button.addEventListener('click', addFri);

function addDay(day) {

    let clicked_button = document.getElementById(day);

    clicked_button.classList.add('clicked');
    recalculate();


}

/********* clear days *********/
// when the clear-button is clicked, the "clicked" class is removed from all days, any other relevant variables are reset, 
// and the calculated cost is set to 0.

let clear_button = document.getElementById('clear-button');

function clear_days() {

    for (let i=0; i < (all_days.length); i++) { //removes .clicked from each day
        console.log('reseting');
        all_days[i].classList.remove('clicked');
    }

    recalculate();
}

clear_button.addEventListener('click', clear_days);

/********* change rate *********/
// when the half-day button is clicked, set the daily rate to $20, add the "clicked" class to the "half" element, 
// remove it from the "full" element, and recalculate the total cost.

let half_button = document.getElementById('half');

function set_half () {

    console.log('Change booking to Half');
    half_button.classList.add('clicked');
    full_button.classList.remove('clicked');

    current_rate = half_rate;

    recalculate();
}

half_button.addEventListener('click', set_half);

// when the full-day button is clicked, the daily rate is set back to $35, the clicked class is added to "full" 
// and removed from "half", and the total cost is recalculated.

let full_button = document.getElementById('full');

function set_full() {

    console.log('Change booking to full');
    full_button.classList.add('clicked');
    half_button.classList.remove('clicked');

    current_rate = full_rate;

    recalculate();
}

full_button.addEventListener('click', set_full);

/********* calculate *********/
// when a calculation is needed, set the innerHTML of the calculated-cost element to the appropriate value

function recalculate() {

    console.log('Recalulating Price');

    days_selected = 0;

    for (let i = 0; i < 5; i++) {

        console.log('Checking if day is "Clicked"');

        if (all_days[i].classList.contains('clicked')) {
            console.log('Day is "Clicked"');
            days_selected++;
        }
    }

    
    let total_price = document.getElementById('calculated-cost');

    total_price = current_rate * days_selected;

    document.getElementById('calculated-cost').innerHTML = total_price;
}
