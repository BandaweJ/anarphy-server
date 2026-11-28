import { ReportsService } from './reports.service';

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
});
