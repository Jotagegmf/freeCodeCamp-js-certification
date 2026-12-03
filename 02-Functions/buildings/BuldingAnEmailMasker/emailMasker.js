// let email = "teste@gmail.com";

// const maskEmail = (email) => {
//     let newEmail = email.split("");
//     for(let i = 1; i < email.length; i ++ ){
//         if(email[i + 1] === "@"){
//             return newEmail.join("")
//         }
//         newEmail[i] = "*"
//     }
//     return "email inválido"
// }

// console.log(maskEmail(email))
// console.log(maskEmail("apple.pie@example.com"))
// console.log(maskEmail("info@test.dev"))
// console.log(maskEmail("user@domain.org"))

const maskEmail = (email) => {
    let at = email.indexOf("@")
    let separate = email.slice(1,(at - 1))
    let newSeparate = separate.length
    let repeat = "*".repeat(newSeparate)
    console.log(email[at - 1] )
    console.log(email.slice(at))
    return email[0] + repeat + email[at - 1] + email.slice(at)
}
console.log(maskEmail("user@domain.org"))
console.log(maskEmail("freecodecamp@example.com"))