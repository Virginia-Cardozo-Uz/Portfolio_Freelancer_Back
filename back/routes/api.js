

var express = require('express');
var router = express.Router();
var novedadesModel = require('./../models/novedadesModel');
var cloudinary = require('cloudinary').v2;
var nodemailer = require('nodemailer');


// RUTA DE NOVEDADES
router.get('/novedades', async function(req, res, next) {

    try {

        var novedades = await novedadesModel.getNovedades();

        novedades = novedades.map(novedad => {

            if (novedad.img_id) {

                const imagen = cloudinary.url(novedad.img_id, {
                    width: 960,
                    height: 200,
                    crop: 'fill',
                });

                return {
                    ...novedad,
                    imagen
                };

            } else {

                return {
                    ...novedad,
                    imagen: ''
                };

            }

        });

        res.json(novedades);

    } catch (error) {

        console.error('Error al obtener novedades:', error);
        res.status(500).json({
            error: true,
            message: 'No se pudieron obtener las novedades'
        });

    }

});


// RUTA DE CONTACTO
router.post('/contacto', async (req, res) => {

    try {

        const { nombre, email, telefono, mensaje } = req.body;

        const transport = nodemailer.createTransport({
            host: process.env.SMTP_HOST,
            port: Number(process.env.SMTP_PORT),
            secure: false,
            auth: {
                user: process.env.SMTP_USER,
                pass: process.env.SMTP_PASS
            },
            connectionTimeout: 10000,
            greetingTimeout: 10000,
            socketTimeout: 20000
        });

        const mail = {
            from: email,
            to: 'virgi17cardozo@gmail.com',
            subject: 'Contacto web',
            html: `
                <p><strong>Nombre:</strong> ${nombre}</p>
                <p><strong>Email:</strong> ${email}</p>
                <p><strong>Teléfono:</strong> ${telefono}</p>
                <p><strong>Mensaje:</strong> ${mensaje}</p>
            `
        };

        await transport.sendMail(mail);

        res.status(201).json({
            error: false,
            message: 'Mensaje enviado'
        });

    } catch (error) {

        console.error('Error al enviar el correo:', error);

        res.status(500).json({
            error: true,
            message: 'No se pudo enviar el mensaje. Intentá nuevamente.'
        });

    }

});


module.exports = router;







// var express = require('express');
// var router = express.Router();
// var novedadesModel = require('./../models/novedadesModel');
// var cloudinary = require('cloudinary').v2;
// var nodemailer = require('nodemailer');

// router.get('/novedades', async function (req, res, next) {

//     var novedades = await novedadesModel.getNovedades();

//     novedades = novedades.map(novedad =>{
//         if (novedad.img_id) {
//             const imagen = cloudinary.url(novedad.img_id, {
//                 width: 960,
//                 height: 200,
//                 crop: 'fill',
//             });
//             return {
//                 ...novedades,
//                 imagen
//             }
//         } else {
//             return {
//                 ...novedades,
//                 imagen: ''
//             }
//         }
//     });

//     res.json(novedades);
//      });

//     //  router.post('/contacto', async (req, res) =>{

//     //     const mail = {
//     //         to: 'virgi17cardozo@gmail.com',
//     //         subject: 'Contacto web',
//     //         html: `${req.body.nombre} se contactó a través de la web y quiere más información a este correo: ${req.body.email} <br> Además, hizo el siguiente comentario: ${req.body.mensaje} <br> Su tel es: ${req.body.telefono}`
//     //     }

//     //     const transport = nodemailer.createTransport({
//     //         host: process.env.SMTP_HOST,
//     //         port: process.env.SMTP_PORT,
//     //         auth: {
//     //             user: process.env.SMTP_USER,
//     //             pass: process.env.SMTP_PASS
//     //         }
//     //     });

//         router.post('/contacto', async (req, res) => {
//     try {
//         const { nombre, email, telefono, mensaje } = req.body;

//         const transport = nodemailer.createTransport({
//             host: process.env.SMTP_HOST,
//             port: Number(process.env.SMTP_PORT),
//             secure: false,
//             auth: {
//                 user: process.env.SMTP_USER,
//                 pass: process.env.SMTP_PASS
//             },
//             connectionTimeout: 10000,
//             greetingTimeout: 10000,
//             socketTimeout: 20000
//         });

//         const mail = {
//             from: email,
//             to: 'virgi17cardozo@gmail.com',
//             subject: 'Contacto web',
//             html: `
//                 <p><strong>Nombre:</strong> ${nombre}</p>
//                 <p><strong>Email:</strong> ${email}</p>
//                 <p><strong>Teléfono:</strong> ${telefono}</p>
//                 <p><strong>Mensaje:</strong> ${mensaje}</p>
//             `
//         };

//         await transport.sendMail(mail);

//         res.status(201).json({
//             error: false,
//             message: 'Mensaje enviado'
//         });

//     } catch (error) {
//         console.error('Error al enviar el correo:', error);

//         res.status(500).json({
//             error: true,
//             message: 'No se pudo enviar el mensaje. Intentá nuevamente.'
//         });
//     }
// });

//     //     await transport.sendMail(mail)

//     //     res.status(201).json({
//     //         error: false,
//     //         message: 'Mensaje enviado'
//     //     });
//     //  });





//      module.exports = router;
        