const express=require('express');
const Router=express.Router();
const StudentController=require('../controller/StudentController');

Router.get('/api/list',StudentController.showList);
Router.get('/api/viewForm',StudentController.viewForm);
Router.post('/api/store',StudentController.storeData);
Router.get('/api/editView/:id',StudentController.editView);
Router.post('/api/updateStore/:id',StudentController.updateStore);

Router.get('/api/softDelete/:id',StudentController.softDelete);
Router.get('/api/hardDelete/:id',StudentController.hardDelete);

Router.get('/api/trash',StudentController.showTrash);
Router.get('/api/recoverIt/:id',StudentController.recover);

module.exports=Router;