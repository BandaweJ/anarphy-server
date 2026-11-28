import { ReportsService } from './reports.service';
import { FormTeacherCommentDto } from './dtos/form-teacher-comment.dto';
import { HeadCommentDto } from './dtos/head-comment.dto';
import { TeachersEntity } from 'src/profiles/entities/teachers.entity';

describe('ReportsService', () => {
  let service: ReportsService;

  beforeEach(() => {
    service = Object.create(ReportsService.prototype);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  it('preserves comments when normalizing nested report data', () => {
    const reportEntity = {
      report: {
        headComment: 'Head comment',
        classTrComment: 'Form teacher comment',
        report: {
          name: 'Student',
          headComment: '',
          classTrComment: '',
        },
      },
    };

    const normalized = Reflect.get(service, 'normalizeReportStructure').call(
      service,
      reportEntity,
    );

    expect(normalized.report).toEqual({
      name: 'Student',
      headComment: 'Head comment',
      classTrComment: 'Form teacher comment',
    });
  });

  it('saves a form teacher comment without requesting an undefined relation', async () => {
    const reportEntity = {
      id: 32,
      report: { classTrComment: '', headComment: '' },
    };
    const reportsRepository = {
      findOne: jest.fn().mockResolvedValue(reportEntity),
      save: jest.fn().mockResolvedValue(reportEntity),
    };
    Reflect.set(service, 'reportsRepository', reportsRepository);

    await service.saveFormTeacherComment(
      {
        comment: 'Well Done',
        report: { id: 32 },
      } as FormTeacherCommentDto,
      {} as TeachersEntity,
    );

    expect(reportsRepository.findOne).toHaveBeenCalledWith({
      where: { id: 32 },
    });
    expect(reportEntity.report.classTrComment).toBe('Well Done');
  });

  it('saves a head comment without requesting an undefined relation', async () => {
    const reportEntity = {
      id: 32,
      report: { classTrComment: '', headComment: '' },
    };
    const reportsRepository = {
      findOne: jest.fn().mockResolvedValue(reportEntity),
      save: jest.fn().mockResolvedValue(reportEntity),
    };
    Reflect.set(service, 'reportsRepository', reportsRepository);

    await service.saveHeadComment(
      {
        comment: 'Well Done',
        report: { id: 32 },
      } as HeadCommentDto,
      {} as TeachersEntity,
    );

    expect(reportsRepository.findOne).toHaveBeenCalledWith({
      where: { id: 32 },
    });
    expect(reportEntity.report.headComment).toBe('Well Done');
  });
});
