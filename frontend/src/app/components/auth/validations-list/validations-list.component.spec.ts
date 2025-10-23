import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ValidationsListComponent } from './validations-list.component';

describe('ValidationsListComponent', () => {
  let component: ValidationsListComponent;
  let fixture: ComponentFixture<ValidationsListComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [ValidationsListComponent]
    });
    fixture = TestBed.createComponent(ValidationsListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
