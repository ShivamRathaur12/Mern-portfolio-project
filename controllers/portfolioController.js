const nodemailer = require('nodemailer')
const sendGridTransport = require('nodemailer-sendgrid-transport')

//transport
const transporter = nodemailer.createTransport(
    sendGridTransport({
        auth: {
            api_key: process.env.API_SENDGRID,
        },
    })
)

const sendEmailController = (req, res) => {
    try {
        const { name, email, msg } = req.body
        //validation
        if (!name || !email || !msg) {
            return res.send({
                success: false,
                message: 'Please Provide All Fields'
            })
        }
        //Email matter
        transporter.sendMail({
            to: 'thakurboyshivam144@gmail.com',
            from: 'thakurboyshivam144@gmail.com',
            subject: 'Regarding mern-portfolio App',
            html: `
            <h5>Detail Information</h5>
            <ul>
            <li><p>Name: ${name}</p></li>
            <li><p>Email: ${email}</p></li>
            <li><p>Message: ${msg}</p></li>
            </ul>`
        })
        return res.status(200).send({
            success: true,
            message: 'Your message send Successfully',
        })
    } catch (error) {
        console.log(error);
        return res.status(500).send({
            success: false,
            message: 'send Email API error',
            error
        });
    }
}

module.exports = { sendEmailController };