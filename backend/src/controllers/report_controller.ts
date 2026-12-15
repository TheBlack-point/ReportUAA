import type { Request, Response } from 'express';
import fs from 'fs';
import { Report, Reporter, User, Location, Area, PhotoEvidence, Technician } from '../models/index.ts';
import type { CreateReportDto } from '../dto/CreateReportDto.ts';
import { validateCreateReportDto } from '../dto/CreateReportDto.ts';
import type { RegisterObservationDto } from '../dto/RegisterObservationDto.ts';
import { validateRegisterObservationDto } from '../dto/RegisterObservationDto.ts';
import type { ReassignAreaDto } from '../dto/ReassignAreaDto.ts';
import { validateReassignAreaDto } from '../dto/ReassignAreaDto.ts';
import { ClassificationService } from '../services/ClassificationService.ts';
import { PriorityService } from '../services/PriorityService.ts';
import { AssignmentService } from '../services/AssignmentService.ts';
import { RoutingService } from '../services/RoutingService.ts';
import { AreaReportsService } from '../services/AreaReportsService.ts';
import { ReportTrackingService } from '../services/ReportTrackingService.ts';
import { NotificationService } from '../services/NotificationService.ts';

// Deletes uploaded files when the request fails
const removeFiles = (files: Express.Multer.File[]) => {
  for (const file of files) {
    fs.unlink(file.path, () => {});
  }
};

export class ReportController {
  // Total Report Detail
  public async getReportById(req: Request, res: Response) {
    try {
      const id = Number(req.params['id']);
      const report = await Report.findByPk(id, {
        include: [User, Location, PhotoEvidence]
      });

      if (!report) {
        return res.status(404).json({ message: 'Reporte no encontrado' });
      }

      return res.status(200).json(report);
    } catch (error) {
      return res.status(500).json({ message: 'Error al obtener el reporte', error });
    }
  }

  // Check Report Status
  public async getReportStatus(req: Request, res: Response) {
    try {
      const id = Number(req.params['id']);
      const report = await Report.findByPk(id, {
        attributes: ['idReport', 'status']
      });

      if (!report) {
        return res.status(404).json({ message: 'Reporte no encontrado' });
      }

      return res.status(200).json({ status: report.status });
    } catch (error) {
      return res.status(500).json({ message: 'Error al obtener el estado', error });
    }
  }

  // Check generated user reports
  public async getReportsByUserId(req: Request, res: Response) {
    try {
      const userId = Number(req.params['id']);
      const reports = await Report.findAll({
        where: { fk_idUser: userId },
        include: [Location]
      });

      return res.status(200).json(reports);
    } catch (error) {
      return res.status(500).json({ message: 'Error al obtener los reportes del usuario', error });
    }
  }

  // Create new report
  public async createReport(req: Request, res: Response) {
    try {
      const errors = validateCreateReportDto(req.body);
      if (errors.length > 0) {
        return res.status(400).json({ message: 'Datos inválidos', errors });
      }

      const data: CreateReportDto = req.body;

      // the reporter comes from the session, not from the body
      const reporter = await Reporter.findOne({ where: { fk_idUser: res.locals.user?.idUser } });
      if (!reporter) {
        return res.status(404).json({ message: 'El usuario no existe' });
      }

      const location = await Location.findByPk(data.fk_idLocation);
      if (!location) {
        return res.status(404).json({ message: 'La ubicación no existe' });
      }

      //the system assigns the area automatically
      const department = ClassificationService.classify(data.issueType, data.description);
      const area = await Area.findOne({ where: { name: department } });
      if (!area) {
        return res.status(404).json({ message: 'El área no existe' });
      }

      //the system assigns the priority automatically
      const priority = PriorityService.calculatePriority(data.issueType, data.description);

      const report = await Report.create({
        elementCode: data.elementCode,
        description: data.description,
        issueType: data.issueType,
        priority,
        fk_idReporter: reporter.idReporter,
        fk_idLocation: data.fk_idLocation,
        fk_idArea: area.idArea,
        inspectionVisit: data.inspectionVisit,
        notes: data.notes,
      });

      return res.status(201).json(report);
    } catch (error) {
      console.error(error);
      return res.status(500).json({ message: 'No se pudo registrar el reporte' });
    }
  }

  // US-018: View Issue Information
  public async getReportDetails(req: Request, res: Response) {
    try {
      const id = Number(req.params['id']);
      if (Number.isNaN(id)) {
        return res.status(400).json({ message: 'ID de reporte inválido' });
      }

      const report = await Report.findByPk(id, {
        attributes: [
          'idReport',
          'dateCreated',
          'elementCode',
          'description',
          'issueType',
          'priority',
          'status',
          'inspectionVisit',
          'notes',
          'fk_idArea',
          'fk_idLocation',
          'fk_idTechnician',
        ],
        include: [
          Area,
          Location,
          { model: Technician, include: [User] },
          PhotoEvidence,
        ],
      });

      if (!report) {
        return res.status(404).json({ message: 'Reporte no encontrado' });
      }

      return res.status(200).json(report);
    } catch (error) {
      console.error(error);
      return res.status(500).json({ message: 'Error al obtener el detalle del reporte', error });
    }
  }

  //US-005: route report to responsible department
  public async routeReport(req: Request, res: Response){
    try{
      const id = Number(req.params['id']);
      const result = await RoutingService.routeReport(id);

      if(!result.ok){
        return res.status(404).json({ message: result.message });
      }

      return res.status(200).json(result);
    }catch (error){
      console.error(error);
      return res.status(500).json({ message: 'No se pudo canalizar el reporte' });
    }
  }

  // US-019: Register Service Observations
  public async registerObservation(req: Request, res: Response) {
    try {
      const id = Number(req.params['id']);
      if (Number.isNaN(id)) {
        return res.status(400).json({ message: 'ID de reporte inválido' });
      }

      const errors = validateRegisterObservationDto(req.body);
      if (errors.length > 0) {
        return res.status(400).json({ message: 'Datos inválidos', errors });
      }

      const { notes }: RegisterObservationDto = req.body;

      const report = await Report.findByPk(id);
      if (!report) {
        return res.status(404).json({ message: 'Reporte no encontrado' });
      }

      report.notes = notes.trim();
      await report.save();

      return res.status(200).json({
        message: 'Observaciones registradas correctamente',
        report,
      });
    } catch (error) {
      console.error(error);
      return res.status(500).json({ message: 'Error al registrar las observaciones', error });
    }
  }

  public async assignTechnician(req: Request, res: Response) {
    try {
      const reportId = Number(req.params.id);
      const technicianId = Number(req.body.technicianId);

      if(!reportId || !technicianId) {
        return res.status(400).json({message: 'Datos incompletos'});
      }

      const report = await AssignmentService.assignTechnician(reportId, technicianId);

      return res.status(200).json({message: 'Técnico asignado correctamente'});
    }catch(err) {
      if(err instanceof Error) {
        return res.status(400).json({message: err.message});
      }

      return res.status(500).json({message: 'Internal error server'});
    }
  }

  public async reassignTechnician(req: Request, res: Response) {
    try {
      const reportId = Number(req.params.id);
      const technicianId = Number(req.body.technicianId);

      if(!reportId || !technicianId) {
        return res.status(400).json({message: 'Datos incompletos'});
      }

      const report = await AssignmentService.reassignTechnician(reportId, technicianId);

      return res.status(200).json({message: 'Técnico reasignado correctamente'});
    }catch(err) {
      if(err instanceof Error) {
        return res.status(400).json({message: err.message});
      }
      
      return res.status(500).json({message: 'Internal error server'});
    }
  }

  // Get reports by area
  public async getReportsByArea(req: Request, res: Response) {
      try {
          const areaId = Number(req.params.areaId);

          if (!Number.isInteger(areaId) || areaId <= 0) {
              return res.status(400).json({
                  message: 'Invalid area ID'
              });
          }

          const authenticatedUser = res.locals.user;

          if (!authenticatedUser || authenticatedUser.role !== 'areaManager') {
            return res.status(403).json({message: 'Access denied'});
          }

          const area = await Area.findOne({
              where: {
                  fk_idResponsible: authenticatedUser.idUser
              }
          });

          if (!area || area.idArea !== areaId) {
              return res.status(403).json({message: 'Access denied'});
          }

          const reports = await AreaReportsService.getReportsByArea(areaId);

          return res.status(200).json(reports);

      } catch (err) {
          if (err instanceof Error && err.message === 'Área no encontrada') {
              return res.status(404).json({message: 'Area not found'});
          }

          return res.status(500).json({message: 'Internal server error'});
      }
  }

  // US-014: Reassign Report Department
  public async reassignArea(req: Request, res: Response) {
    try {
      const id = Number(req.params['id']);
      if (!Number.isInteger(id) || id <= 0) {
        return res.status(400).json({ message: 'ID de reporte inválido' });
      }

      const errors = validateReassignAreaDto(req.body);
      if (errors.length > 0) {
        return res.status(400).json({ message: 'Datos inválidos', errors });
      }

      const { areaId }: ReassignAreaDto = req.body;

      const report = await Report.findByPk(id);
      if (!report) {
        return res.status(404).json({ message: 'Reporte no encontrado' });
      }

      if (report.status === 'Resuelto') {
        return res.status(400).json({ message: 'No se puede reasignar un reporte resuelto' });
      }

      const newArea = await Area.findByPk(areaId);
      if (!newArea) {
        return res.status(404).json({ message: 'El área no existe' });
      }

      if (report.fk_idArea === newArea.idArea) {
        return res.status(400).json({ message: 'El reporte ya pertenece a esa área' });
      }

      const previousArea = await Area.findByPk(report.fk_idArea);

      // The previous technician belongs to the old area, so the new area must assign a new one
      await report.update({ fk_idArea: newArea.idArea, fk_idTechnician: null });

      return res.status(200).json({
        message: 'Reporte reasignado correctamente',
        idReport: report.idReport,
        previousArea: previousArea ? { idArea: previousArea.idArea, name: previousArea.name } : null,
        newArea: { idArea: newArea.idArea, name: newArea.name },
        fk_idTechnician: report.fk_idTechnician,
      });
    } catch (error) {
      console.error(error);
      return res.status(500).json({ message: 'No se pudo reasignar el área del reporte' });
    }
  }

  //US-017: start report service
  public async startService(req: Request, res: Response){
    try{
      const id = Number(req.params['id']);
      const report = await Report.findByPk(id);

      if(!report){
        return res.status(404).json({ message: 'Reporte no encontrado' });
      }

      if(!report.fk_idTechnician){
        return res.status(400).json({ message: 'El reporte no tiene un técnico asignado' });
      }

      if(report.status !== 'Pendiente'){
        return res.status(400).json({ message: `El reporte ya está ${report.status}` });
      }

      report.status = 'En Proceso';
      await report.save();

      return res.status(200).json({ message: 'Servicio iniciado', idReport: report.idReport, status: report.status });
    }catch (error){
      console.error(error);
      return res.status(500).json({ message: 'No se pudo iniciar el servicio' });
    }
  }

  // Upload evidence photos (0-3 per report)
  public async uploadEvidence(req: Request, res: Response){
    const files = (req.files as Express.Multer.File[] | undefined) ?? [];

    try{
      const id = Number(req.params['id']);
      const report = await Report.findByPk(id);

      if(!report){
        removeFiles(files);
        return res.status(404).json({ message: 'Reporte no encontrado' });
      }

      // only the reporter who created it can add photos
      const reporter = await Reporter.findOne({ where: { fk_idUser: res.locals.user?.idUser } });
      if(!reporter || report.fk_idReporter !== reporter.idReporter){
        removeFiles(files);
        return res.status(403).json({ message: 'Acceso denegado' });
      }

      if(files.length === 0){
        return res.status(400).json({ message: 'Envía al menos una imagen' });
      }

      const current = await PhotoEvidence.count({ where: { fk_idReport: id } });
      if(current + files.length > 3){
        removeFiles(files);
        return res.status(400).json({ message: 'Máximo 3 imágenes por reporte' });
      }

      const photos = [];
      for(const file of files){
        photos.push(await PhotoEvidence.create({ filePath: `/uploads/${file.filename}`, fk_idReport: id }));
      }

      return res.status(201).json({ message: 'Evidencias guardadas', photos });
    }catch (error){
      console.error(error);
      removeFiles(files);
      return res.status(500).json({ message: 'No se pudieron guardar las evidencias' });
    }
  }

  // Mark report as resolved
  public async resolveReport(req: Request, res: Response){
    try{
      const id = Number(req.params['id']);
      const report = await Report.findByPk(id);

      if(!report){
        return res.status(404).json({ message: 'Reporte no encontrado' });
      }

      if(report.status !== 'En Proceso'){
        return res.status(400).json({ message: 'Solo se puede resolver un reporte En Proceso' });
      }

      report.status = 'Resuelto';
      await report.save();

      return res.status(200).json({ message: 'Reporte resuelto', idReport: report.idReport, status: report.status });
    }catch (error){
      console.error(error);
      return res.status(500).json({ message: 'No se pudo resolver el reporte' });
    }
  }

  // Total of reports (admin dashboard)
  public async countReports(_req: Request, res: Response){
    try{
      if(res.locals.user?.role !== 'admin'){
        return res.status(403).json({ message: 'Acceso denegado' });
      }

      const total = await Report.count();

      return res.status(200).json({ total });
    }catch (error){
      console.error(error);
      return res.status(500).json({ message: 'Error al contar los reportes' });
    }
  }

  // US-006: notify responsible area
  public async notifyArea(req: Request, res: Response) {
    try {
      const id = Number(req.params['id']);
      if (!Number.isInteger(id) || id <= 0) {
        return res.status(400).json({ message: 'ID de reporte inválido' });
      }

      const result = await NotificationService.notifyArea(id);
      if (!result.ok) {
        return res.status(result.status).json({ message: result.message });
      }

      return res.status(201).json({ message: result.message, notification: result.notification });
    } catch (error) {
      console.error(error);
      return res.status(500).json({ message: 'No se pudo notificar al área' });
    }
  }

  // US-008: View Report Progress and Observations
  public async getReportProgress(req: Request, res: Response) {
    try {
      const id = Number(req.params['id']);
      if (!Number.isInteger(id) || id <= 0) {
        return res.status(400).json({ message: 'ID de reporte inválido' });
      }

      const progress = await ReportTrackingService.getReportProgress(id);

      if (!progress) {
        return res.status(404).json({ message: 'Reporte no encontrado' });
      }

      return res.status(200).json(progress);
    } catch (error) {
      console.error(error);
      return res.status(500).json({ message: 'Error al consultar el progreso del reporte' });
    }
  }
}
