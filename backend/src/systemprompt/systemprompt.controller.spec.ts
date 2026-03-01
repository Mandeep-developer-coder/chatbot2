import { Test, TestingModule } from '@nestjs/testing';
import { SystempromptController } from './systemprompt.controller';

describe('SystempromptController', () => {
  let controller: SystempromptController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [SystempromptController],
    }).compile();

    controller = module.get<SystempromptController>(SystempromptController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
