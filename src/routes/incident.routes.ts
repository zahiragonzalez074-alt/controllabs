import { Router } from 'express';
import { IncidentController } from '../controllers/incident.controller';
import {validateIncidentPayload, validateIncidentIdParameter, validateIncidentSearchQuery} from '../middlewares/validateIncident.middleware';

const router = Router();
//los parametros de consulta son opcionales
//siempre definir rutas con sustantivos en plural
//verifican que la ruta que se solicita existe para poder hacer la consulta
//cada ruta llama un metodo que debe estar definida en el contorlador
router.post('/', validateIncidentPayload, IncidentController.createIncident);
router.get('/', validateIncidentSearchQuery, IncidentController.getIncidents);
router.patch('/:id/status', validateIncidentIdParameter, IncidentController.updateIncidentStatus);

export default router;




