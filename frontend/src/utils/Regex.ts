const RegexStore = {
    nameRegex: /^[a-zA-Z]+$/,
    numberRegex: /^(6|7|8|9)[0-9]{9}$/,
    emailRegex: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
    passwordRegex: /^(?=.*[A-Z])(?=.*[a-z])(?=.*[!@#$%^&*(),.?":{}|<>_\-+=\[\]\\/~`]).{8,}$/
}

export default RegexStore;