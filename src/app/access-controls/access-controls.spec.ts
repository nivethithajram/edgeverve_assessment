import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AccessControls } from './access-controls';

describe('AccessControls', () => {
  let component: AccessControls;
  let fixture: ComponentFixture<AccessControls>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AccessControls]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AccessControls);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
