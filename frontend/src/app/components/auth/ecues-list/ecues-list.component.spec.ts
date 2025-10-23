import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EcuesListComponent } from './ecues-list.component';

describe('EcuesListComponent', () => {
  let component: EcuesListComponent;
  let fixture: ComponentFixture<EcuesListComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [EcuesListComponent]
    });
    fixture = TestBed.createComponent(EcuesListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
