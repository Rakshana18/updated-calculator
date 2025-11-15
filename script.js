// 
let input = document.getElementById('inputBox');
let buttons = document.querySelectorAll('button');

let string = "";
let arr = Array.from(buttons);

arr.forEach(button => {
    button.addEventListener('click', (e) => {
        const value = e.target.innerHTML;

        if (value == '=') {
            try {
                // prevent empty or invalid eval
                if (string.trim() === "" || /[+\-*/.]$/.test(string)) {
                    input.value = "Error";
                    string = "";
                } else {
                    string = eval(string).toString();
                    input.value = string;
                }
            } catch {
                input.value = "Error";
                string = "";  // Reset string after error
            }
        }
        else if (value == 'AC') {
            string = "";
            input.value = string;
        }
        else if (value == 'DEL') {
            string = string.substring(0, string.length - 1);
            input.value = string;
        }
        else {
            // prevent consecutive operators like ++ or +*
            if (/[+\-*/.]/.test(value) && /[+\-*/.]$/.test(string)) {
                // replace last operator with new one
                string = string.slice(0, -1) + value;
            } else {
                string += value;
            }
            input.value = string;
        }
    });
});
