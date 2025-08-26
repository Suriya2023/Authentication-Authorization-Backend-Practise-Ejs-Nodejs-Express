
function FromValidation() {
    const Data = [
        { name: "name" },
        { name: "email" },
        { name: "password" }
    ];

    for (let i of Data) {
        let field = document.getElementsByName(i.name)[0];
        let value = field.value.trim();

        if (value === "") {
            alert(`Please fill this ${i.name}`);
            field.focus();
            return false;
        }

        if (i.name === "name" && /\d/.test(value)) {
            alert("Numbers are not allowed in Name");
            field.focus();
            return false;
        }

        if (i.name === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
            alert("Invalid Email format");
            field.focus();
            return false;
        }
    }

    let a = document.getElementById('ps').value;
    let b = document.getElementById('cps').value;

    if (a !== b) {
        alert("Password Not Match !");
        return false;
    }

    alert("Form Submitted Successfully!");
    return true;
}
