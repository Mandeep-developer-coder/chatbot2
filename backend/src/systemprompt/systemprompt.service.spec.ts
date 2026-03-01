import { Test, TestingModule } from '@nestjs/testing';
import { SystempromptService } from './systemprompt.service';

describe('SystempromptService', () => {
  let service: SystempromptService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [SystempromptService],
    }).compile();

    service = module.get<SystempromptService>(SystempromptService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
