var express = require('express');
var router = express.Router();
// Vključimo multer za file upload
var multer = require('multer');
var upload = multer({dest: 'public/images/'});

var userController = require('../controllers/userController.js');

function requiresLogin(req, res, next){
    if(req.session && req.session.userId){
        return next();
    } else{
        var err = new Error("You must be logged in to view this page");
        err.status = 401;
        return next(err);
    }
}

router.get('/', userController.list);
//router.get('/register', userController.showRegister);
//router.get('/login', userController.showLogin);
router.get('/profile', userController.profile);
router.get('/logout', userController.logout);
router.get('/:id', userController.show);

router.post('/', userController.create);
router.post('/login', userController.login);

router.put('/:id', requiresLogin, upload.single('avatarPath'), userController.update);

router.delete('/:id', userController.remove);

module.exports = router;
