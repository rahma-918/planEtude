import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DescriptifValidationComponent } from './descriptif-validation.component';

describe('DescriptifValidationComponent', () => {
  let component: DescriptifValidationComponent;
  let fixture: ComponentFixture<DescriptifValidationComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [DescriptifValidationComponent]
    });
    fixture = TestBed.createComponent(DescriptifValidationComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
