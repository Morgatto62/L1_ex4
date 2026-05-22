var express = require("express");
var router = express.Router();

router.get("/", function (req, res) {
    res.render("pages/index",
        { retorno: null, valor: { 
            nota1: "" ,
            nota2: ""
        } 
    });
});

router.post("/nota", function (req, res) {

    let nota1 = parseFloat(req.body.nota1);
    let nota2 = parseFloat(req.body.nota2);

    let media = 0;

    let conceito = "";


    media = (nota1 + nota2) / 2 


    if (media >= 9.0) {
        conceito = ("A");

    }else if (media > 7.5) {
        conceito = ("B");

    }else if (media > 6.0) {
        conceito = ("C");

    }else if (media > 4.0) {
        conceito = ("D");

    }else  {
        conceito = ("E")
    }
 
    


    res.render("pages/index", {
        retorno: {
            media: media,
            conceito: conceito,
        },
        valor: {
            nota1: nota1,
            nota2: nota2
        }
    });

});



module.exports = router;