const picker = document.getElementById('colorPicker');
const c1 = document.getElementById('colour1');
const c2 = document.getElementById('colour2');

picker.addEventListener('input', (event) => {
    let invHex = '#';
    const hex = event.target.value;
    document.body.style.backgroundColor = hex;
    c1.textContent = event.target.value;
    let i = hex[letter].toLowerCase();

    for (let letter = 1; letter < hex.length; letter++) {

        if (i === '0') {
            i = 'f';
        }
        else if (i === '1') {
            i = 'e';
        }
        else if (i === '2') {
            i = 'd';
        }
        else if (i === '3') {
            i = 'c';
        }
        else if (i === '4') {
            i = 'b';
        }
        else if (i === '5') {
            i = 'a';
        }
        else if (i === '6') {
            i = '9';
        }
        if (i === '7') {
            i = '8';
        }
        if (i === '8') {
            i = '7';
        }
        if (i === '9') {
            i = '6';
        }
        if (i === 'a') {
            i = '5';
        }
        if (i === 'b') {
            i = '4';
        }
        if (i === 'c') {
            i = '3';
        }
        if (i === 'd') {
            i = '2';
        }
        if (i === 'e') {
            i = '1';
        }
        if (i === 'f') {
            i = '0';
        }
        invHex += i;
    }

    box.style.backgroundColor = invHex;
    c1.textContent = invHex;
});
