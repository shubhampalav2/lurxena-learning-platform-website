const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

const nameRegex = /^[a-zA-Z]+$/;

const numberRegex = /^(6|7|8|9)[0-9]{9}$/;

const passwordRegex = /^(?=.*[A-Z])(?=.*[a-z])(?=.*[!@#$%^&*(),.?":{}|<>_\-+=\[\]\\/~`]).{8,}$/;

const isValidEmail = (email) => {
    return emailRegex.test(email);
};

const isValidName = (name) => {
    return nameRegex.test(name);
}

const isValidNumber = (number) => {
    return numberRegex.test(number);
}

const isValidPassword = (password) => {
    return passwordRegex.test(password);
}
module.exports = { isValidEmail, isValidName, isValidNumber, isValidPassword };