import { plainToInstance } from 'class-transformer';
import { validate } from 'class-validator';
import { FormTeacherCommentDto } from './form-teacher-comment.dto';
import { HeadCommentDto } from './head-comment.dto';

describe('Report comment DTOs', () => {
  const payload = {
    comment: 'A report comment',
    report: {
      id: 42,
      studentNumber: 'S001',
      report: { headComment: '', classTrComment: '' },
    },
  };

  it(
    'preserves the report ID when validating a head comment with whitelist enabled',
    async () => {
      const dto = plainToInstance(HeadCommentDto, payload);
      const errors = await validate(dto, { whitelist: true });

      expect(errors).toHaveLength(0);
      expect(dto.report.id).toBe(42);
    },
  );

  it(
    'preserves the report ID when validating a form teacher comment with whitelist enabled',
    async () => {
      const dto = plainToInstance(FormTeacherCommentDto, payload);
      const errors = await validate(dto, { whitelist: true });

      expect(errors).toHaveLength(0);
      expect(dto.report.id).toBe(42);
    },
  );

  it('rejects a report reference without an ID', async () => {
    const dto = plainToInstance(FormTeacherCommentDto, {
      ...payload,
      report: {},
    });

    await expect(validate(dto, { whitelist: true })).resolves.not.toHaveLength(
      0,
    );
  });
});
