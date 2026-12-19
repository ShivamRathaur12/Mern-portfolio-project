const sgMail = require('@sendgrid/mail');

const sendEmailController = async (req, res) => {
    try {
        const { name, email, msg } = req.body;

        if (!name || !email || !msg) {
            return res.status(400).send({
                success: false,
                message: 'Please Provide All Fields'
            });
        }

        sgMail.setApiKey(process.env.API_SENDGRID);

        await sgMail.send({
            to: 'thakurboyshivam144@gmail.com',
            from: 'thakurboyshivam144@gmail.com',
            replyTo: email,
            subject: 'Regarding MERN Portfolio App',
            html: `
                <h3>Detail Information</h3>
                <p>Name: ${name}</p>
                <p>Email: ${email}</p>
                <p>Message: ${msg}</p>
            `
        });

        return res.status(200).send({
            success: true,
            message: 'Your message sent successfully'
        });

    } catch (error) {
        console.log(
            'SendGrid Error:',
            error.response?.body || error.message
        );

        return res.status(500).send({
            success: false,
            message: 'Email sending failed'
        });
    }
};

module.exports = { sendEmailController };
