import { TestBed } from '@angular/core/testing';

import { EcueService } from './ecue.service';

describe('EcueService', () => {
  let service: EcueService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(EcueService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
