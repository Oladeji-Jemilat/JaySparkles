const transporter = require ("../config/nodemailer")

const sendWelcomeMail = (name, email) => {
    transporter.sendMail({
        to: email,
        from: "Glams LTD",
        subject: `Welcome ${name}`,
        html: `<div style=" padding: 1rem;">
        <h2>Hello, ${name}</h2>

        <p>Welcome to glams app. A place of women authentic products. Start exploring our exclusive Deals</p>

        <a href="http://localhost:5173/products"
            style="background: black; width: fit-content; color: white; display: block; padding: .5rem 1rem; border-radius: 8px; border: none; text-decoration: none;">Start
            exploring</a>
    </div>`
        // text: "Welcome to Glams app"
    }, (err, info) => {
        if (err) {
            console.log(err)
        } else {
            // consoole.log(info.)
            console.log(`Email sent to ${email}`)
        }
    })
}

module.exports = sendWelcomeMail